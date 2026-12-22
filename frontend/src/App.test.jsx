import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

function Welcome() {
  return <h1>Welcome to React Testing</h1>;
}

describe("Welcome Component", () => {
  it("displays the welcome message", () => {
    render(<Welcome />);

    expect(
      screen.getByText("Welcome to React Testing")
    ).toBeInTheDocument();
  });
});