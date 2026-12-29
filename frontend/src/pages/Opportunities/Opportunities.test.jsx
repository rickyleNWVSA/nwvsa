import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it } from "vitest";
import renderApp from "@/test/renderApp.jsx";

let user;
let cards;

beforeEach(({ skip }) => {
  user = userEvent.setup();
  renderApp("/opportunities");
  cards = [...document.querySelectorAll(".role-card")];

  // Having no open positions is fine, but then there's nothing to click. This
  // looks for the "none open" messages because missing cards could be a bug.
  const groups = [...document.querySelectorAll(".role-group")];
  const noneOpen =
    groups.length > 0 &&
    groups.every((group) => group.querySelector(".role-group-empty"));
  skip(noneOpen, "no positions are open right now");
  expect(cards).not.toHaveLength(0);
});

const titleOf = (card) => within(card).getByRole("heading").textContent;

it("opens the details of whichever role is clicked", async () => {
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

  for (const card of cards) {
    await user.click(card);

    const dialog = screen.getByRole("dialog", { name: titleOf(card) });
    await user.click(
      within(dialog).getByRole("button", { name: "Close role details" }),
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  }
});

it("closes when the area outside the details is clicked, but not inside", async () => {
  await user.click(cards[0]);
  const dialog = screen.getByRole("dialog");

  await user.click(within(dialog).getByRole("heading", { level: 2 }));
  expect(dialog).toHaveAttribute("open");

  // Clicks on the backdrop reach the page as clicks on the dialog itself.
  await user.click(dialog);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
