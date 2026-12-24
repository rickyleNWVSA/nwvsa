import { act, renderHook } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import { beforeEach, expect, it } from "vitest";
import useScrollToTop from "./useScrollToTop.js";

let navigate;

beforeEach(() => {
  const { result } = renderHook(
    () => {
      useScrollToTop();
      return useNavigate();
    },
    { wrapper: MemoryRouter },
  );
  navigate = (to) => act(() => result.current(to));
  window.scrollTo.mockClear();
});

it("jumps to the top when the page changes", () => {
  navigate("/about");

  expect(window.scrollTo).toHaveBeenCalledExactlyOnceWith({
    top: 0,
    left: 0,
    behavior: "instant",
  });
});

it("leaves the scroll position alone for links to a section", () => {
  navigate("/about#goals");

  expect(window.scrollTo).not.toHaveBeenCalled();
});
