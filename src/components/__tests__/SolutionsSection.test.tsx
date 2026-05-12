import { fireEvent, render, screen } from "@testing-library/react";
import { SolutionsSection } from "@/components/SolutionsSection";

describe("SolutionsSection", () => {
  it("renders the Jasper solutions heading", () => {
    render(<SolutionsSection />);

    expect(
      screen.getByRole("heading", {
        name: "Marketing runs on content. Jasper automates how it’s made.",
      }),
    ).toBeInTheDocument();
  });

  it("switches the active role content when a different pill is clicked", () => {
    render(<SolutionsSection />);

    expect(
      screen.getByRole("link", {
        name: "Solutions for Performance Marketers",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Social Media Campaign")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Content Marketers" }));

    expect(
      screen.getByRole("link", {
        name: "Solutions for Content Marketers",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("Blog Post")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Content Marketers" }),
    ).toHaveAttribute("aria-pressed", "true");
  });
});
