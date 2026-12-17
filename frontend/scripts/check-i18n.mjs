/*
 * check-i18n — reports where the Vietnamese text doesn't line up with the
 * English: missing or extra entries, lists of different lengths, and legal
 * documents whose headings, lists or numbering differ in structure.
 *
 * Run it with `npm run check:i18n` after changing any wording. It can't tell
 * whether a translation is accurate or up to date — only that it's there.
 */
import { createServer } from "vite";

const problems = [];

const kindOf = (value) => {
  if (Array.isArray(value)) return "list";
  if (value === null) return "empty";
  if (typeof value === "object") return value.$$typeof ? "text" : "group";
  return typeof value === "string" ? "text" : typeof value;
};

function compare(en, vi, path) {
  const kind = kindOf(en);
  // Empty in English on purpose (e.g. officialVersionNote): nothing to match.
  if (kind === "empty") return;

  if (kind !== kindOf(vi)) {
    problems.push(`${path}: should be ${kind}, but is ${kindOf(vi)}`);
  } else if (kind === "list") {
    if (en.length !== vi.length) {
      problems.push(
        `${path}: English has ${en.length} items, Vietnamese has ${vi.length}`,
      );
    }
    en.slice(0, vi.length).forEach((item, i) =>
      compare(item, vi[i], `${path}[${i}]`),
    );
  } else if (kind === "group") {
    for (const key of Object.keys(en)) {
      if (key in vi) compare(en[key], vi[key], `${path}.${key}`);
      else problems.push(`${path}.${key}: missing in Vietnamese`);
    }
    for (const key of Object.keys(vi)) {
      if (!(key in en)) problems.push(`${path}.${key}: not in English`);
    }
  } else if (kind === "text" && vi === "") {
    problems.push(`${path}: empty in Vietnamese`);
  } else if ((kind === "number" || kind === "boolean") && en !== vi) {
    // Heading levels and numbered/bulleted settings in the legal documents.
    problems.push(`${path}: English is ${en}, Vietnamese is ${vi}`);
  }
}

// Vite loads the files because they contain JSX, which Node can't read itself.
const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: "custom",
  logLevel: "error",
});

try {
  const load = (file) => server.ssrLoadModule(`/src/${file}`);

  const [en, vi] = await Promise.all([
    load("i18n/en/index.js"),
    load("i18n/vi/index.js"),
  ]);
  for (const page of Object.keys(en.default)) {
    compare(en.default[page], vi.default[page], page);
  }

  for (const [name, exportName] of [
    ["constitutionContent", "default"],
    ["policiesContent", "ZERO_TOLERANCE_BLOCKS"],
  ]) {
    const [enDoc, viDoc] = await Promise.all([
      load(`pages/${name}.js`),
      load(`pages/${name}.vi.js`),
    ]);
    const enBlocks = enDoc[exportName];
    const viBlocks = viDoc[exportName];
    compare(enBlocks, viBlocks, name);
    enBlocks.forEach((block, i) => {
      if (viBlocks[i] && viBlocks[i].type !== block.type) {
        problems.push(
          `${name}[${i}]: English is a ${block.type}, Vietnamese is a ${viBlocks[i].type}`,
        );
      }
    });
  }
} finally {
  await server.close();
}

if (problems.length > 0) {
  console.error(`English and Vietnamese don't line up:\n`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log("English and Vietnamese line up.");
