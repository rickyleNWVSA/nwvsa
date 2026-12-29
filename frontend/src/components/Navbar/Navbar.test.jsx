import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { expect, it } from "vitest";
import Navbar from "./Navbar.jsx";

const menuPanel = () => document.querySelector(".nav-menu");
const hrefs = (root) =>
  [...root.querySelectorAll("a")].map((a) => a.getAttribute("href"));

function renderNavbar() {
  render(<Navbar />, { wrapper: MemoryRouter });
  return {
    user: userEvent.setup(),
    burger: screen.getByRole("button", { name: "Menu" }),
  };
}

it("opens and closes the phone menu", async () => {
  const { user, burger } = renderNavbar();
  expect(burger).toHaveAttribute("aria-expanded", "false");
  expect(menuPanel()).not.toBeInTheDocument();

  await user.click(burger);
  expect(burger).toHaveAttribute("aria-expanded", "true");
  expect(menuPanel()).toBeInTheDocument();

  await user.click(burger);
  expect(menuPanel()).not.toBeInTheDocument();
});

it("closes the phone menu when a link is chosen", async () => {
  const { user, burger } = renderNavbar();
  await user.click(burger);

  await user.click(menuPanel().querySelector("a"));

  expect(menuPanel()).not.toBeInTheDocument();
});

it("offers the same pages in the phone menu as in the desktop bar", async () => {
  const { user, burger } = renderNavbar();
  const desktop = hrefs(document.querySelector(".nav-links"));

  await user.click(burger);

  expect(hrefs(menuPanel())).toEqual(expect.arrayContaining(desktop));
});
