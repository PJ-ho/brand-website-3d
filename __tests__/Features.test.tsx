import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { Features } from "@/components/Features";

// Mock GSAP and ScrollTrigger
vi.mock("gsap", () => ({
  default: {
    registerPlugin: vi.fn(),
    to: vi.fn(() => ({
      kill: vi.fn(),
      pause: vi.fn(),
      resume: vi.fn(),
    })),
  },
}));

vi.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {
    getAll: vi.fn(() => []),
    refresh: vi.fn(),
  },
}));

// Mock framer-motion
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, className, ...props }: any) => (
      <div className={className} {...props}>
        {children}
      </div>
    ),
    span: ({ children, className, ...props }: any) => (
      <span className={className} {...props}>
        {children}
      </span>
    ),
    button: ({ children, className, ...props }: any) => (
      <button className={className} {...props}>
        {children}
      </button>
    ),
  },
}));

describe("Features", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  describe("Rendering", () => {
    it("renders section with correct structure", () => {
      render(<Features />);

      const section = document.querySelector("section");
      expect(section).toBeInTheDocument();
    });

    it("renders section title", () => {
      render(<Features />);

      const title = screen.getByRole("heading", {
        level: 2,
        name: /why choose us/i,
      });
      expect(title).toBeInTheDocument();
    });

    it("renders section subtitle", () => {
      render(<Features />);

      const subtitle = screen.getByText(
        /discover the features that make us stand out/i
      );
      expect(subtitle).toBeInTheDocument();
    });

    it("renders all 6 feature cards", () => {
      render(<Features />);

      const cards = document.querySelectorAll(".feature-card");
      expect(cards).toHaveLength(6);
    });

    it("renders feature titles", () => {
      render(<Features />);

      expect(screen.getByText("Lightning Fast")).toBeInTheDocument();
      expect(screen.getByText("Beautiful Design")).toBeInTheDocument();
      expect(screen.getByText("Secure & Reliable")).toBeInTheDocument();
      expect(screen.getByText("Scalable")).toBeInTheDocument();
      expect(screen.getByText("Responsive")).toBeInTheDocument();
      expect(screen.getByText("Customizable")).toBeInTheDocument();
    });

    it("renders feature descriptions", () => {
      render(<Features />);

      expect(
        screen.getByText(/optimized performance with cutting-edge/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/stunning visual experiences crafted/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/enterprise-grade security built/i)
      ).toBeInTheDocument();
    });

    it("renders feature icons", () => {
      render(<Features />);

      expect(screen.getByText("⚡")).toBeInTheDocument();
      expect(screen.getByText("🎨")).toBeInTheDocument();
      expect(screen.getByText("🔒")).toBeInTheDocument();
      expect(screen.getByText("🚀")).toBeInTheDocument();
      expect(screen.getByText("📱")).toBeInTheDocument();
      expect(screen.getByText("🛠️")).toBeInTheDocument();
    });
  });

  describe("Styling", () => {
    it("has gradient background", () => {
      render(<Features />);

      const section = document.querySelector("section");
      expect(section).toHaveClass(
        "bg-gradient-to-b",
        "from-black",
        "via-zinc-900",
        "to-black"
      );
    });

    it("has responsive padding", () => {
      render(<Features />);

      const section = document.querySelector("section");
      expect(section).toHaveClass("py-24", "sm:py-32");
    });

    it("title has responsive text sizing", () => {
      render(<Features />);

      const title = screen.getByRole("heading", { level: 2 });
      expect(title).toHaveClass("text-3xl", "sm:text-4xl", "md:text-5xl");
    });

    it("feature cards have hover effects", () => {
      render(<Features />);

      const cards = document.querySelectorAll(".feature-card");
      cards.forEach((card) => {
        expect(card).toHaveClass("transition-all", "duration-300");
      });
    });

    it("feature cards have correct grid layout", () => {
      render(<Features />);

      const grid = document.querySelector(".grid");
      expect(grid).toHaveClass("sm:grid-cols-2", "lg:grid-cols-3");
    });
  });

  describe("Animation", () => {
    it("title has initial opacity 0 for animation", () => {
      render(<Features />);

      const title = screen.getByRole("heading", { level: 2 });
      expect(title).toHaveClass("opacity-0");
    });

    it("subtitle has initial opacity 0 for animation", () => {
      render(<Features />);

      const subtitle = screen.getByText(
        /discover the features that make us stand out/i
      );
      expect(subtitle).toHaveClass("opacity-0");
    });

    it("feature cards have initial opacity 0 for animation", () => {
      render(<Features />);

      const cards = document.querySelectorAll(".feature-card");
      cards.forEach((card) => {
        expect(card).toHaveClass("opacity-0");
      });
    });

    it("calls GSAP animation setup on mount", async () => {
      const gsap = await import("gsap");

      render(<Features />);

      // GSAP to() should be called for animations
      expect(gsap.default.to).toHaveBeenCalled();
    });
  });

  describe("Responsiveness", () => {
    it("has responsive grid spacing", () => {
      render(<Features />);

      const grid = document.querySelector(".grid");
      expect(grid).toHaveClass("gap-8");
    });

    it("feature cards have responsive padding", () => {
      render(<Features />);

      const cards = document.querySelectorAll(".feature-card");
      cards.forEach((card) => {
        expect(card).toHaveClass("p-6", "sm:p-8");
      });
    });

    it("title text scales appropriately", () => {
      render(<Features />);

      const title = screen.getByRole("heading", { level: 2 });
      expect(title).toHaveClass("text-3xl", "sm:text-4xl", "md:text-5xl");
    });

    it("subtitle text scales appropriately", () => {
      render(<Features />);

      const subtitle = screen.getByText(
        /discover the features that make us stand out/i
      );
      expect(subtitle).toHaveClass("text-base", "sm:text-lg", "md:text-xl");
    });
  });

  describe("Accessibility", () => {
    it("uses semantic HTML with section", () => {
      render(<Features />);

      const section = document.querySelector("section");
      expect(section).toBeInTheDocument();
    });

    it("uses proper heading hierarchy", () => {
      render(<Features />);

      const h2 = screen.getByRole("heading", { level: 2 });
      const h3s = screen.getAllByRole("heading", { level: 3 });

      expect(h2).toBeInTheDocument();
      expect(h3s).toHaveLength(6);
    });

    it("feature card headings are properly associated", () => {
      render(<Features />);

      const titles = [
        "Lightning Fast",
        "Beautiful Design",
        "Secure & Reliable",
        "Scalable",
        "Responsive",
        "Customizable",
      ];

      titles.forEach((title) => {
        expect(screen.getByText(title).tagName).toBe("H3");
      });
    });
  });

  describe("Content", () => {
    it("displays all feature content correctly", () => {
      render(<Features />);

      // Check that all content is present
      expect(screen.getByText("Why Choose Us")).toBeInTheDocument();
      expect(
        screen.getByText(/discover the features that make us stand out/i)
      ).toBeInTheDocument();
      expect(screen.getByText(/optimized performance/i)).toBeInTheDocument();
      expect(screen.getByText(/stunning visual experiences/i)).toBeInTheDocument();
      expect(screen.getByText(/enterprise-grade security/i)).toBeInTheDocument();
      expect(screen.getByText(/grows with your business/i)).toBeInTheDocument();
      expect(screen.getByText(/perfect experience on every device/i)).toBeInTheDocument();
      expect(screen.getByText(/fully adaptable to your brand/i)).toBeInTheDocument();
    });
  });

  describe("Visual Effects", () => {
    it("has background decoration elements", () => {
      render(<Features />);

      const decoration = document.querySelector(".pointer-events-none");
      expect(decoration).toBeInTheDocument();
    });

    it("feature cards have hover indicator bar", () => {
      render(<Features />);

      const cards = document.querySelectorAll(".feature-card");
      cards.forEach((card) => {
        const indicator = card.querySelector(".bg-gradient-to-r");
        expect(indicator).toBeInTheDocument();
      });
    });

    it("hover indicator has initial width of 0", () => {
      render(<Features />);

      const indicators = document.querySelectorAll(".feature-card .h-1.w-0");
      expect(indicators.length).toBeGreaterThan(0);
    });
  });
});
