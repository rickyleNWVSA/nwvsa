import { render, screen } from "@testing-library/react";
import { beforeEach, expect, it } from "vitest";
import useScrollReveal from "./useScrollReveal.js";

let observers;

beforeEach(() => {
  observers = [];
  window.IntersectionObserver = class {
    watching = new Set();
    constructor(callback) {
      this.callback = callback;
      observers.push(this);
    }
    observe(el) {
      this.watching.add(el);
    }
    unobserve(el) {
      this.watching.delete(el);
    }
    disconnect() {
      this.watching.clear();
    }
  };
});

// Tells whichever observers are watching `el` that it did or didn't scroll
// into view.
function scrollPast(el, isIntersecting) {
  observers
    .filter((observer) => observer.watching.has(el))
    .forEach((observer) => observer.callback([{ target: el, isIntersecting }]));
}

function Page() {
  useScrollReveal();
  return <p className="reveal">Hello</p>;
}

it("reveals an element once it scrolls into view", () => {
  render(<Page />);
  const el = screen.getByText("Hello");

  scrollPast(el, false);
  expect(el).not.toHaveClass("visible");

  scrollPast(el, true);
  expect(el).toHaveClass("visible");
});

it("stops watching when the page is left", () => {
  const { unmount } = render(<Page />);
  expect(observers.some((observer) => observer.watching.size > 0)).toBe(true);

  unmount();

  expect(observers.every((observer) => observer.watching.size === 0)).toBe(
    true,
  );
});
