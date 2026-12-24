import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import mockMediaQuery from "@/test/mockMediaQuery.js";
import renderApp from "@/test/renderApp.jsx";

describe("on a computer", () => {
  const caption = () => document.querySelector(".tc-caption").textContent;
  const centerBook = () =>
    document.querySelector(".tc-slot.is-center .cover-title").textContent;

  function renderShelf() {
    mockMediaQuery(false);
    renderApp("/teams");
    return {
      user: userEvent.setup(),
      boardCount: document.querySelectorAll(".tc-slot").length,
      next: screen.getByRole("button", { name: "Next board" }),
      previous: screen.getByRole("button", { name: "Previous board" }),
    };
  }

  it("brings each board to the center in turn, then starts over", async () => {
    const { user, boardCount, next } = renderShelf();
    const first = caption();

    const seen = new Set();
    for (let i = 0; i < boardCount; i++) {
      expect(centerBook()).toBe(caption());
      seen.add(caption());
      await user.click(next);
    }

    expect(seen.size).toBe(boardCount);
    expect(caption()).toBe(first);
  });

  it("goes back to the board it came from", async () => {
    const { user, next, previous } = renderShelf();
    const first = caption();

    await user.click(next);
    await user.click(previous);

    expect(caption()).toBe(first);
  });

  it("closes an open book when the shelf moves", async () => {
    const { user, next, previous } = renderShelf();
    const cover = () =>
      document.querySelector(".tc-slot.is-center .flip-toggle");
    await user.click(cover());
    expect(cover()).toBeChecked();

    await user.click(next);
    await user.click(previous);

    expect(cover()).not.toBeChecked();
  });
});

describe("on a phone", () => {
  it("replaces the shelf with a list of the chosen board's members", async () => {
    const user = userEvent.setup();
    mockMediaQuery(true);
    renderApp("/teams");
    expect(document.querySelector(".tc")).not.toBeInTheDocument();

    const members = () =>
      [...document.querySelectorAll(".tm-name")].map((el) => el.textContent);
    const boards = within(
      screen.getByRole("group", { name: "Board" }),
    ).getAllByRole("button");
    expect(boards[0]).toHaveAttribute("aria-pressed", "true");
    const firstBoard = members();

    await user.click(boards[1]);

    expect(boards[0]).toHaveAttribute("aria-pressed", "false");
    expect(boards[1]).toHaveAttribute("aria-pressed", "true");
    expect(members()).not.toHaveLength(0);
    expect(members()).not.toEqual(firstBoard);
  });
});
