import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import Counter from "./Counter";

describe("Counter Component", () => {
  it("displays initial count", () => {
    render(<Counter />);

    expect(screen.getByText("Counter: 0")).toBeInTheDocument();
  });

  it("increases count using fireEvent", () => {
    render(<Counter />);

    fireEvent.click(screen.getByText("Increase"));

    expect(screen.getByText("Counter: 1")).toBeInTheDocument();
  });

  it("decreases count using fireEvent", () => {
    render(<Counter />);

    fireEvent.click(screen.getByText("Decrease"));

    expect(screen.getByText("Counter: -1")).toBeInTheDocument();
  });

  it("increases count using userEvent", async () => {
    const user = userEvent.setup();

    render(<Counter />);

    await user.click(screen.getByText("Increase"));

    expect(screen.getByText("Counter: 1")).toBeInTheDocument();
  });
});