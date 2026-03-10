import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { CTA } from "@/components/CTA";

// Mock framer-motion
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, className, initial, whileInView, ...props }: any) => (
      <div className={className} data-testid="motion-div" {...props}>
        {children}
      </div>
    ),
    h2: ({ children, className, ...props }: any) => (
      <h2 className={className} {...props}>
        {children}
      </h2>
    ),
    p: ({ children, className, ...props }: any) => (
      <p className={className} {...props}>
        {children}
      </p>
    ),
    button: ({ children, className, whileHover, whileTap, ...props }: any) => (
      <button className={className} {...props}>
        {children}
      </button>
    ),
    span: ({ children, className, ...props }: any) => (
      <span className={className} {...props}>
        {children}
      </span>
    ),
  },
}));

describe("CTA", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  describe("Rendering", () => {
    it("renders section with correct structure", () => {
      render(<CTA />);

      const section = document.querySelector("section");
      expect(section).toBeInTheDocument();
    });

    it("renders main headline", () => {
      render(<CTA />);

      const headline = screen.getByRole("heading", {
        level: 2,
        name: /ready to get started/i,
      });
      expect(headline).toBeInTheDocument();
    });

    it("renders subtitle text", () => {
      render(<CTA />);

      const subtitle = screen.getByText(/join thousands of satisfied customers/i);
      expect(subtitle).toBeInTheDocument();
    });

    it("renders primary CTA button", () => {
      render(<CTA />);

      const primaryButton = screen.getByRole("button", {
        name: /start free trial/i,
      });
      expect(primaryButton).toBeInTheDocument();
    });

    it("renders secondary button", () => {
      render(<CTA />);

      const secondaryButton = screen.getByRole("button", {
        name: /learn more/i,
      });
      expect(secondaryButton).toBeInTheDocument();
    });

    it("renders trust indicators", () => {
      render(<CTA />);

      expect(screen.getByText(/no credit card required/i)).toBeInTheDocument();
      expect(screen.getByText(/14-day free trial/i)).toBeInTheDocument();
      expect(screen.getByText(/cancel anytime/i)).toBeInTheDocument();
    });
  });

  describe("Styling", () => {
    it("section has gradient background", () => {
      render(<CTA />);

      const section = document.querySelector("section");
      expect(section).toHaveClass(
        "bg-gradient-to-b",
        "from-black",
        "via-zinc-900",
        "to-black"
      );
    });

    it("has responsive vertical padding", () => {
      render(<CTA />);

      const section = document.querySelector("section");
      expect(section).toHaveClass("py-24", "sm:py-32");
    });

    it("headline has responsive text sizing", () => {
      render(<CTA />);

      const headline = screen.getByRole("heading", { level: 2 });
      expect(headline).toHaveClass("text-3xl", "sm:text-4xl", "md:text-5xl");
    });

    it("primary button has gradient background", () => {
      render(<CTA />);

      const primaryButton = screen.getByRole("button", {
        name: /start free trial/i,
      });
      expect(primaryButton).toHaveClass("bg-gradient-to-r", "from-primary", "to-secondary");
    });

    it("primary button has rounded-full shape", () => {
      render(<CTA />);

      const primaryButton = screen.getByRole("button", {
        name: /start free trial/i,
      });
      expect(primaryButton).toHaveClass("rounded-full");
    });

    it("secondary button has border styling", () => {
      render(<CTA />);

      const secondaryButton = screen.getByRole("button", {
        name: /learn more/i,
      });
      expect(secondaryButton).toHaveClass("border-2", "border-zinc-700");
    });
  });

  describe("Responsiveness", () => {
    it("buttons stack on mobile, side-by-side on desktop", () => {
      render(<CTA />);

      const buttonContainer = document.querySelector(".flex.flex-col.sm\\:flex-row");
      expect(buttonContainer).toBeInTheDocument();
    });

    it("button text scales responsively", () => {
      render(<CTA />);

      const primaryButton = screen.getByRole("button", {
        name: /start free trial/i,
      });
      expect(primaryButton).toHaveClass("text-base", "sm:text-lg");
    });

    it("subtitle text scales responsively", () => {
      render(<CTA />);

      const subtitle = screen.getByText(/join thousands of satisfied customers/i);
      expect(subtitle).toHaveClass("text-base", "sm:text-lg", "md:text-xl");
    });

    it("has responsive button gap", () => {
      render(<CTA />);

      const buttonContainer = document.querySelector(".gap-4.sm\\:gap-6");
      expect(buttonContainer).toBeInTheDocument();
    });

    it("trust indicators have responsive layout", () => {
      render(<CTA />);

      const trustContainer = document.querySelector(".flex-wrap");
      expect(trustContainer).toBeInTheDocument();
    });
  });

  describe("Visual Effects", () => {
    it("has background gradient orbs", () => {
      render(<CTA />);

      const orbs = document.querySelectorAll(".bg-primary\\/20, .bg-secondary\\/20");
      expect(orbs.length).toBeGreaterThan(0);
    });

    it("primary button has shadow effects", () => {
      render(<CTA />);

      const primaryButton = screen.getByRole("button", {
        name: /start free trial/i,
      });
      expect(primaryButton).toHaveClass("shadow-lg");
    });

    it("has animated particle elements", () => {
      render(<CTA />);

      const particles = document.querySelectorAll(".bg-primary");
      expect(particles.length).toBeGreaterThan(0);
    });

    it("checkmarks are present for trust indicators", () => {
      render(<CTA />);

      const checkmarks = screen.getAllByText("✓");
      expect(checkmarks).toHaveLength(3);
    });
  });

  describe("Content", () => {
    it("displays all text content correctly", () => {
      render(<CTA />);

      expect(screen.getByText("Ready to Get Started?")).toBeInTheDocument();
      expect(
        screen.getByText(/join thousands of satisfied customers/i)
      ).toBeInTheDocument();
      expect(screen.getByText("Start Free Trial")).toBeInTheDocument();
      expect(screen.getByText("Learn More")).toBeInTheDocument();
    });

    it("displays correct trust indicator messages", () => {
      render(<CTA />);

      expect(screen.getByText("No credit card required")).toBeInTheDocument();
      expect(screen.getByText("14-day free trial")).toBeInTheDocument();
      expect(screen.getByText("Cancel anytime")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("uses semantic HTML with section", () => {
      render(<CTA />);

      const section = document.querySelector("section");
      expect(section).toBeInTheDocument();
    });

    it("uses proper heading hierarchy", () => {
      render(<CTA />);

      const h2 = screen.getByRole("heading", { level: 2 });
      expect(h2).toBeInTheDocument();
    });

    it("buttons are accessible", () => {
      render(<CTA />);

      const buttons = screen.getAllByRole("button");
      expect(buttons).toHaveLength(2);
      buttons.forEach((button) => {
        expect(button).toBeInTheDocument();
      });
    });
  });

  describe("Button Interactions", () => {
    it("primary button has proper styling classes", () => {
      render(<CTA />);

      const primaryButton = screen.getByRole("button", {
        name: /start free trial/i,
      });
      expect(primaryButton).toHaveClass("font-semibold", "text-white");
    });

    it("secondary button has proper styling classes", () => {
      render(<CTA />);

      const secondaryButton = screen.getByRole("button", {
        name: /learn more/i,
      });
      expect(secondaryButton).toHaveClass("font-semibold", "text-white");
    });

    it("primary button has hover shadow effect", () => {
      render(<CTA />);

      const primaryButton = screen.getByRole("button", {
        name: /start free trial/i,
      });
      expect(primaryButton).toHaveClass("hover:shadow-xl");
    });
  });

  describe("Layout", () => {
    it("content is centered", () => {
      render(<CTA />);

      const container = document.querySelector(".text-center");
      expect(container).toBeInTheDocument();
    });

    it("has maximum width container", () => {
      render(<CTA />);

      const container = document.querySelector(".max-w-4xl");
      expect(container).toBeInTheDocument();
    });

    it("has proper horizontal padding", () => {
      render(<CTA />);

      const container = document.querySelector(".px-4.sm\\:px-6.lg\\:px-8");
      expect(container).toBeInTheDocument();
    });
  });
});
