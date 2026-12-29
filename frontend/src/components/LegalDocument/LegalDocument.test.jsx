import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CONSTITUTION_BLOCKS from "@/pages/Constitution/constitutionContent.js";
import { ZERO_TOLERANCE_BLOCKS } from "@/pages/Policies/policiesContent.js";
import { renderDocBlock } from "./LegalDocument.jsx";

const renderBlock = (block) => render(renderDocBlock(block, "block"));

describe("renderDocBlock", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
  ])("renders a level %i heading as an h%i", (level, tag) => {
    renderBlock({ type: "heading", level, text: "Article I" });

    expect(
      screen.getByRole("heading", { level: tag, name: "Article I" }),
    ).toBeInTheDocument();
  });

  it("nests lists inside the item they belong to", () => {
    renderBlock({
      type: "list",
      ordered: true,
      items: [
        {
          text: "Duties",
          children: [
            {
              type: "list",
              ordered: false,
              items: [{ text: "Attend meetings", children: [] }],
            },
          ],
        },
      ],
    });

    const [outer, inner] = screen.getAllByRole("list");
    expect(outer.tagName).toBe("OL");
    expect(inner.tagName).toBe("UL");
    expect(inner.parentElement).toHaveTextContent(/^Duties/);
    expect(within(inner).getByText("Attend meetings")).toBeInTheDocument();
  });

  it("uses a table's first row as its header", () => {
    renderBlock({
      type: "table",
      rows: [
        ["Role", "Term"],
        ["President", "1 year"],
      ],
    });

    expect(
      screen.getAllByRole("columnheader").map((th) => th.textContent),
    ).toEqual(["Role", "Term"]);
    expect(screen.getAllByRole("cell").map((td) => td.textContent)).toEqual([
      "President",
      "1 year",
    ]);
  });
});

// renderDocBlock skips block types it doesn't recognize, so a typo in the
// content would silently drop part of a governing document from the site.
describe.each([
  ["Constitution", CONSTITUTION_BLOCKS],
  ["Policies", ZERO_TOLERANCE_BLOCKS],
])("%s content", (_, blocks) => {
  it("has no blocks that would be left off the page", () => {
    const skipped = blocks.filter(
      (block, i) =>
        block.type !== "divider" && renderDocBlock(block, i) === null,
    );

    expect(skipped).toEqual([]);
  });
});
