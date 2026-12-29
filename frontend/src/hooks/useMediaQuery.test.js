import { renderHook } from "@testing-library/react";
import { expect, it } from "vitest";
import mockMediaQuery from "@/test/mockMediaQuery.js";
import useMediaQuery from "./useMediaQuery.js";

it("follows the media query as the window is resized", () => {
  const setMatches = mockMediaQuery(false);
  const { result } = renderHook(() => useMediaQuery("(max-width: 639px)"));
  expect(result.current).toBe(false);

  setMatches(true);
  expect(result.current).toBe(true);

  setMatches(false);
  expect(result.current).toBe(false);
});
