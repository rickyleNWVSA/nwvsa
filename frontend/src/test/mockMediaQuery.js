import { act } from "@testing-library/react";
import { vi } from "vitest";

/*
 * mockMediaQuery — decides whether CSS media queries match during a test.
 * Call the returned function to change the answer, as if the window had been
 * resized. Resets by itself after each test.
 */
export default function mockMediaQuery(matches) {
  const mql = new EventTarget();
  mql.matches = matches;
  vi.stubGlobal("matchMedia", () => mql);

  return (next) =>
    act(() => {
      mql.matches = next;
      mql.dispatchEvent(new Event("change"));
    });
}
