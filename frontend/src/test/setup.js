import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

/*
 * Runs at the start of every test file. jsdom, the simulated browser the tests
 * run in, leaves out a few browser features the site uses, so they're filled
 * in here with the simplest version that works. Real behavior (layout,
 * animation, focus trapping) is covered by the Playwright tests in e2e/.
 */

window.scrollTo = vi.fn();

window.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

HTMLDialogElement.prototype.showModal ??= function () {
  this.open = true;
};
HTMLDialogElement.prototype.close ??= function () {
  if (!this.open) return;
  this.open = false;
  this.dispatchEvent(new Event("close"));
};

afterEach(cleanup);
