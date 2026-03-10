import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Home from "@/app/page";

// Mock components
vi.mock("@/components/Hero", () => ({
  Hero: () => <section data-testid="hero-section">Hero Content</section>,
}));

vi.mock("@/components/Features", () => ({
  Features: () => <section data-testid="features-section">Features Content</section>,
}));

vi.mock("@/components/CTA", () => ({
  CTA: () => <section data-testid="cta-section">CTA Content</section>,
}));

describe("Homepage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  describe("Rendering", () => {
    it("renders without errors", () => {
      render(<Home />);

      const main = screen.getByRole("main");
      expect(main).toBeInTheDocument();
    });

    it("renders Hero section", () => {
      render(<Home />);

      const heroSection = screen.getByTestId("hero-section");
      expect(heroSection).toBeInTheDocument();
    });

    it("renders Features section", () => {
      render(<Home />);

      const featuresSection = screen.getByTestId("features-section");
      expect(featuresSection).toBeInTheDocument();
    });

    it("renders CTA section", () => {
      render(<Home />);

      const ctaSection = screen.getByTestId("cta-section");
      expect(ctaSection).toBeInTheDocument();
    });

    it("renders all sections in correct order", () => {
      render(<Home />);

      const sections = document.querySelectorAll("section");
      expect(sections).toHaveLength(3);
      expect(sections[0]).toHaveAttribute("data-testid", "hero-section");
      expect(sections[1]).toHaveAttribute("data-testid", "features-section");
      expect(sections[2]).toHaveAttribute("data-testid", "cta-section");
    });
  });

  describe("Layout", () => {
    it("has black background", () => {
      render(<Home />);

      const main = screen.getByRole("main");
      expect(main).toHaveClass("bg-black");
    });

    it("uses semantic main element", () => {
      render(<Home />);

      const main = screen.getByRole("main");
      expect(main.tagName).toBe("MAIN");
    });
  });

  describe("Section Integration", () => {
    it("displays Hero content", () => {
      render(<Home />);

      expect(screen.getByText("Hero Content")).toBeInTheDocument();
    });

    it("displays Features content", () => {
      render(<Home />);

      expect(screen.getByText("Features Content")).toBeInTheDocument();
    });

    it("displays CTA content", () => {
      render(<Home />);

      expect(screen.getByText("CTA Content")).toBeInTheDocument();
    });
  });

  describe("Structure", () => {
    it("maintains proper document structure", () => {
      const { container } = render(<Home />);

      expect(container.querySelector("main")).toBeInTheDocument();
      expect(container.querySelectorAll("section")).toHaveLength(3);
    });

    it("sections are direct children of main", () => {
      render(<Home />);

      const main = screen.getByRole("main");
      const sections = main.querySelectorAll(":scope > section");

      expect(sections).toHaveLength(3);
    });
  });
});
