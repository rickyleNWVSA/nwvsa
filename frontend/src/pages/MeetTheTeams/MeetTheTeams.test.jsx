import { cleanup, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import mockMediaQuery from "@/test/mockMediaQuery.js";
import renderApp from "@/test/renderApp.jsx";

// The footer's links to one board. Each is named after the board it's for.
const footerBoardLinks = () => [
  ...document.querySelectorAll('footer a[href^="/teams#"]'),
];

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

describe("footer links to a board", () => {
  const shownBoard = {
    computer: () => document.querySelector(".tc-caption").textContent,
    phone: () => screen.getByRole("button", { pressed: true }).textContent,
  };

  describe.each([
    ["computer", false],
    ["phone", true],
  ])("on a %s", (device, isPhone) => {
    it("show that board when clicked on the Teams page", async () => {
      const user = userEvent.setup();
      mockMediaQuery(isPhone);
      renderApp("/teams");
      expect(footerBoardLinks()).not.toHaveLength(0);

      // Last to first, because the first board is already showing.
      for (const link of footerBoardLinks().reverse()) {
        await user.click(link);
        expect(shownBoard[device]()).toBe(link.textContent);
      }
    });

    it("show that board when opened directly", () => {
      mockMediaQuery(isPhone);
      renderApp("/");
      const links = footerBoardLinks().map((link) => ({
        href: link.getAttribute("href"),
        board: link.textContent,
      }));
      cleanup();

      for (const { href, board } of links) {
        renderApp(href);
        expect(shownBoard[device]()).toBe(board);
        cleanup();
      }
    });
  });

  it("work again after moving to another board", async () => {
    const user = userEvent.setup();
    mockMediaQuery(false);
    renderApp("/teams");
    const link = footerBoardLinks().at(-1);

    await user.click(link);
    await user.click(screen.getByRole("button", { name: "Next board" }));
    expect(shownBoard.computer()).not.toBe(link.textContent);
    await user.click(link);

    expect(shownBoard.computer()).toBe(link.textContent);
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
