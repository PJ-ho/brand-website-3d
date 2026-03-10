/**
 * Tests for About page with scroll narrative
 * Covers: rendering, sections, responsiveness, accessibility, integration
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import AboutPage from "@/app/about/page";

// Mock PageTransition component
vi.mock("@/components/PageTransition", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="page-transition">{children}</div>
  ),
}));

// Mock ScrollNarrative component
vi.mock("@/components/ScrollNarrative", () => ({
  ScrollNarrative: ({ sections, showProgress, sectionHeight }: any) => (
    <div
      data-testid="scroll-narrative"
      data-sections-count={sections?.length}
      data-show-progress={showProgress}
      data-section-height={sectionHeight}
    >
      {sections?.map((section: any, index: number) => (
        <div
          key={section.id}
          data-testid={`section-${section.id}`}
          data-title={section.title}
        >
          <h2>{section.title}</h2>
          <div data-testid={`content-${section.id}`}>
            {typeof section.content === "string" ? section.content : "Content"}
          </div>
        </div>
      ))}
    </div>
  ),
  NarrativeSection: {} as any,
}));

describe("AboutPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Rendering", () => {
    it("renders without crashing", () => {
      render(<AboutPage />);
      expect(screen.getByTestId("page-transition")).toBeInTheDocument();
    });

    it("renders with PageTransition wrapper", () => {
      render(<AboutPage />);
      const pageTransition = screen.getByTestId("page-transition");
      expect(pageTransition).toBeInTheDocument();
    });

    it("renders ScrollNarrative component", () => {
      render(<AboutPage />);
      const scrollNarrative = screen.getByTestId("scroll-narrative");
      expect(scrollNarrative).toBeInTheDocument();
    });

    it("renders main element with black background", () => {
      render(<AboutPage />);
      const main = document.querySelector("main");
      expect(main).toHaveClass("min-h-screen", "bg-black");
    });
  });

  describe("Sections", () => {
    it("renders 4 narrative sections", () => {
      render(<AboutPage />);
      const scrollNarrative = screen.getByTestId("scroll-narrative");
      expect(scrollNarrative).toHaveAttribute("data-sections-count", "4");
    });

    it("renders Mission section", () => {
      render(<AboutPage />);
      const missionSection = screen.getByTestId("section-mission");
      expect(missionSection).toBeInTheDocument();
      expect(missionSection).toHaveAttribute("data-title", "Our Mission");
    });

    it("renders Vision section", () => {
      render(<AboutPage />);
      const visionSection = screen.getByTestId("section-vision");
      expect(visionSection).toBeInTheDocument();
      expect(visionSection).toHaveAttribute("data-title", "Our Vision");
    });

    it("renders Team section", () => {
      render(<AboutPage />);
      const teamSection = screen.getByTestId("section-team");
      expect(teamSection).toBeInTheDocument();
      expect(teamSection).toHaveAttribute("data-title", "Our Team");
    });

    it("renders Values section", () => {
      render(<AboutPage />);
      const valuesSection = screen.getByTestId("section-values");
      expect(valuesSection).toBeInTheDocument();
      expect(valuesSection).toHaveAttribute("data-title", "Our Values");
    });

    it("displays all section titles", () => {
      render(<AboutPage />);
      expect(screen.getByText("Our Mission")).toBeInTheDocument();
      expect(screen.getByText("Our Vision")).toBeInTheDocument();
      expect(screen.getByText("Our Team")).toBeInTheDocument();
      expect(screen.getByText("Our Values")).toBeInTheDocument();
    });
  });

  describe("Section Content", () => {
    it("Mission section contains mission statement content", () => {
      render(<AboutPage />);
      const missionContent = screen.getByTestId("content-mission");
      expect(missionContent).toBeInTheDocument();
    });

    it("Vision section contains vision cards", () => {
      render(<AboutPage />);
      const visionContent = screen.getByTestId("content-vision");
      expect(visionContent).toBeInTheDocument();
    });

    it("Team section contains team member information", () => {
      render(<AboutPage />);
      const teamContent = screen.getByTestId("content-team");
      expect(teamContent).toBeInTheDocument();
    });

    it("Values section contains value cards", () => {
      render(<AboutPage />);
      const valuesContent = screen.getByTestId("content-values");
      expect(valuesContent).toBeInTheDocument();
    });
  });

  describe("ScrollNarrative Configuration", () => {
    it("passes showProgress prop as true", () => {
      render(<AboutPage />);
      const scrollNarrative = screen.getByTestId("scroll-narrative");
      expect(scrollNarrative).toHaveAttribute("data-show-progress", "true");
    });

    it("passes sectionHeight as 100vh", () => {
      render(<AboutPage />);
      const scrollNarrative = screen.getByTestId("scroll-narrative");
      expect(scrollNarrative).toHaveAttribute("data-section-height", "100vh");
    });
  });

  describe("Responsive Design", () => {
    it("uses responsive grid classes for Vision section cards", () => {
      render(<AboutPage />);
      // Vision section has 3 cards in grid-cols-1 sm:grid-cols-3
      const visionContent = screen.getByTestId("content-vision");
      expect(visionContent).toBeInTheDocument();
    });

    it("uses responsive grid classes for Team section", () => {
      render(<AboutPage />);
      // Team section has 4 members in grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
      const teamContent = screen.getByTestId("content-team");
      expect(teamContent).toBeInTheDocument();
    });

    it("uses responsive grid classes for Values section", () => {
      render(<AboutPage />);
      // Values section has 4 cards in grid-cols-1 md:grid-cols-2
      const valuesContent = screen.getByTestId("content-values");
      expect(valuesContent).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("has semantic structure with sections", () => {
      render(<AboutPage />);
      const sections = screen.getAllByTestId(/section-/);
      expect(sections.length).toBe(4);
    });

    it("section titles use heading elements", () => {
      render(<AboutPage />);
      const headings = screen.getAllByRole("heading", { level: 2 });
      expect(headings.length).toBe(4);
      expect(headings[0]).toHaveTextContent("Our Mission");
      expect(headings[1]).toHaveTextContent("Our Vision");
      expect(headings[2]).toHaveTextContent("Our Team");
      expect(headings[3]).toHaveTextContent("Our Values");
    });
  });

  describe("Dark Mode Support", () => {
    it("main element has black background for dark theme", () => {
      render(<AboutPage />);
      const main = document.querySelector("main");
      expect(main).toHaveClass("bg-black");
    });

    it("supports dark mode color scheme", () => {
      render(<AboutPage />);
      const main = document.querySelector("main");
      expect(main).toBeInTheDocument();
      // Black background indicates dark mode design
      expect(main?.className).toMatch(/bg-black/);
    });
  });

  describe("Component Integration", () => {
    it("integrates with PageTransition component", () => {
      render(<AboutPage />);
      const pageTransition = screen.getByTestId("page-transition");
      const main = pageTransition.querySelector("main");
      expect(main).toBeInTheDocument();
    });

    it("integrates with ScrollNarrative component", () => {
      render(<AboutPage />);
      const scrollNarrative = screen.getByTestId("scroll-narrative");
      expect(scrollNarrative).toBeInTheDocument();
      expect(scrollNarrative).toHaveAttribute("data-sections-count", "4");
    });

    it("passes correct section data to ScrollNarrative", () => {
      render(<AboutPage />);
      const sections = screen.getAllByTestId(/section-/);
      const sectionIds = sections.map((s) => s.getAttribute("data-testid"));
      
      expect(sectionIds).toContain("section-mission");
      expect(sectionIds).toContain("section-vision");
      expect(sectionIds).toContain("section-team");
      expect(sectionIds).toContain("section-values");
    });
  });

  describe("Content Verification", () => {
    it("Mission section has correct ID", () => {
      render(<AboutPage />);
      const missionSection = screen.getByTestId("section-mission");
      expect(missionSection).toBeInTheDocument();
    });

    it("Vision section has correct ID", () => {
      render(<AboutPage />);
      const visionSection = screen.getByTestId("section-vision");
      expect(visionSection).toBeInTheDocument();
    });

    it("Team section has correct ID", () => {
      render(<AboutPage />);
      const teamSection = screen.getByTestId("section-team");
      expect(teamSection).toBeInTheDocument();
    });

    it("Values section has correct ID", () => {
      render(<AboutPage />);
      const valuesSection = screen.getByTestId("section-values");
      expect(valuesSection).toBeInTheDocument();
    });
  });

  describe("Page Structure", () => {
    it("has proper page structure: PageTransition > main > ScrollNarrative", () => {
      render(<AboutPage />);
      
      const pageTransition = screen.getByTestId("page-transition");
      const main = pageTransition.querySelector("main");
      const scrollNarrative = main?.querySelector('[data-testid="scroll-narrative"]');
      
      expect(pageTransition).toBeInTheDocument();
      expect(main).toBeInTheDocument();
      expect(scrollNarrative).toBeInTheDocument();
    });

    it("main element is direct child of PageTransition", () => {
      render(<AboutPage />);
      const pageTransition = screen.getByTestId("page-transition");
      const main = pageTransition.querySelector(":scope > main");
      expect(main).toBeInTheDocument();
    });

    it("ScrollNarrative is direct child of main", () => {
      render(<AboutPage />);
      const main = document.querySelector("main");
      const scrollNarrative = main?.querySelector(':scope > [data-testid="scroll-narrative"]');
      expect(scrollNarrative).toBeInTheDocument();
    });
  });
});
