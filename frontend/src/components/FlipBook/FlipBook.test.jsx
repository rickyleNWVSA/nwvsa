import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import FlipBook from "./FlipBook.jsx";

function renderBook(pageCount) {
  const pages = Array.from({ length: pageCount }, (_, i) => `Page ${i + 1}`);
  render(<FlipBook id="book" pages={pages} />);

  const [cover, ...leaves] = screen.getAllByRole("checkbox");
  const button = (name) => screen.getByRole("button", { name });
  return {
    user: userEvent.setup(),
    cover,
    leaves,
    next: button("Next page"),
    previous: button("Previous page"),
    close: button("Close book"),
    counter: () => document.querySelector(".page-counter").textContent,
  };
}

describe("FlipBook", () => {
  it("shows every page of a book with an even number of pages, then wraps", async () => {
    const { user, next, counter } = renderBook(4);

    const seen = [counter()];
    for (let i = 0; i < 3; i++) {
      await user.click(next);
      seen.push(counter());
    }

    expect(seen).toEqual(["1 / 4", "2–3 / 4", "4 / 4", "1 / 4"]);
  });

  it("shows every page of a book with an odd number of pages, then wraps", async () => {
    const { user, next, counter } = renderBook(5);

    const seen = [counter()];
    for (let i = 0; i < 3; i++) {
      await user.click(next);
      seen.push(counter());
    }

    expect(seen).toEqual(["1 / 5", "2–3 / 5", "4–5 / 5", "1 / 5"]);
  });

  it("goes backwards, wrapping from the first page to the last", async () => {
    const { user, previous, counter } = renderBook(5);

    await user.click(previous);
    expect(counter()).toBe("4–5 / 5");

    await user.click(previous);
    expect(counter()).toBe("2–3 / 5");
  });

  it("turns one leaf at a time when the page itself is clicked", async () => {
    const { user, leaves, counter } = renderBook(4);

    await user.click(leaves[0]);
    expect(leaves[0]).toBeChecked();
    expect(leaves[1]).not.toBeChecked();
    expect(counter()).toBe("2–3 / 4");

    await user.click(leaves[0]);
    expect(leaves[0]).not.toBeChecked();
    expect(counter()).toBe("1 / 4");
  });

  it("closes and goes back to the first page", async () => {
    const { user, cover, next, close, counter } = renderBook(4);
    await user.click(cover);
    await user.click(next);
    expect(cover).toBeChecked();

    await user.click(close);

    expect(cover).not.toBeChecked();
    expect(counter()).toBe("1 / 4");
  });

  it("has no page controls when there are no pages", () => {
    render(<FlipBook id="empty" />);

    expect(
      screen.queryByRole("button", { name: "Next page" }),
    ).not.toBeInTheDocument();
  });

  it("keeps two books on the same screen independent", async () => {
    const user = userEvent.setup();
    render(
      <>
        <FlipBook id="a" pages={["1", "2"]} />
        <FlipBook id="b" pages={["1", "2"]} />
      </>,
    );
    const [coverA, , coverB] = screen.getAllByRole("checkbox");

    await user.click(coverA);

    expect(coverA).toBeChecked();
    expect(coverB).not.toBeChecked();
  });
});
