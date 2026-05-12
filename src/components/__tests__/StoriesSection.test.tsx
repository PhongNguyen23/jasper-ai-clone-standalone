import { render, screen, within } from "@testing-library/react";
import { StoriesSection } from "@/components/StoriesSection";

describe("StoriesSection", () => {
  it("renders the Jasper customer stories mosaic with the live copy", () => {
    render(<StoriesSection />);

    expect(screen.getByText("Customer Stories")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Proven strategies, real results",
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Explore Customer Stories" }),
    ).toHaveAttribute("href", "/customer-stories");

    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(9);

    expect(screen.getByText("Peter So")).toBeInTheDocument();
    expect(screen.getByText("Elaina Shekhter")).toBeInTheDocument();
    expect(screen.getByText("Bryan Olshock")).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /Case Studies - Cushman & Wakefield/i }),
    ).toHaveAttribute("href", "/case-studies/cushman-wakefield");
    expect(
      screen.getByRole("link", { name: /Adidas uses AI/i }),
    ).toHaveAttribute(
      "href",
      "/webinars/revolutionizing-retail-how-adidas-utilizes-ai-for-success",
    );

    expect(
      within(cards[0]).getByText("hours saved annually"),
    ).toBeInTheDocument();
    expect(
      within(cards[8]).getByText(/fundamentally transform the way marketing teams operate/i),
    ).toBeInTheDocument();
  });
});
