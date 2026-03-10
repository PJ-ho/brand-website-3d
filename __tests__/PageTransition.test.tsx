import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import PageTransition, {
  pageTransitionVariants,
  slideTransitionVariants,
  fadeTransitionVariants,
  PageTransitionWrapper,
} from "@/components/PageTransition";

// Mock Framer Motion
vi.mock("framer-motion", () => ({
  motion: {
    div: vi.fn(({ children, initial, animate, exit, variants, className, ...props }) => (
      <div
        data-testid="motion-div"
        data-initial={initial}
        data-animate={animate}
        data-exit={exit}
        data-variants={JSON.stringify(variants)}
        className={className}
        {...props}
      >
        {children}
      </div>
    )),
  },
}));

// Mock the hooks
vi.mock("@/hooks/useSmoothScroll", () => ({
  useSmoothScroll: vi.fn(),
  useScrollToTopOnRouteChange: vi.fn(),
}));

describe("PageTransition", () => {
  describe("variants", () => {
    it("should export pageTransitionVariants with correct structure", () => {
      expect(pageTransitionVariants).toHaveProperty("initial");
      expect(pageTransitionVariants).toHaveProperty("enter");
      expect(pageTransitionVariants).toHaveProperty("exit");
    });

    it("should export slideTransitionVariants with correct structure", () => {
      expect(slideTransitionVariants).toHaveProperty("initial");
      expect(slideTransitionVariants).toHaveProperty("enter");
      expect(slideTransitionVariants).toHaveProperty("exit");
    });

    it("should export fadeTransitionVariants with correct structure", () => {
      expect(fadeTransitionVariants).toHaveProperty("initial");
      expect(fadeTransitionVariants).toHaveProperty("enter");
      expect(fadeTransitionVariants).toHaveProperty("exit");
    });

    it("should have correct initial state for pageTransitionVariants", () => {
      expect(pageTransitionVariants.initial).toEqual({
        opacity: 0,
        y: 20,
      });
    });

    it("should have correct enter state for pageTransitionVariants", () => {
      expect(pageTransitionVariants.enter).toHaveProperty("opacity", 1);
      expect(pageTransitionVariants.enter).toHaveProperty("y", 0);
      expect(pageTransitionVariants.enter).toHaveProperty("transition");
    });

    it("should have correct exit state for pageTransitionVariants", () => {
      expect(pageTransitionVariants.exit).toHaveProperty("opacity", 0);
      expect(pageTransitionVariants.exit).toHaveProperty("y", -20);
      expect(pageTransitionVariants.exit).toHaveProperty("transition");
    });

    it("should have slide variants with x axis", () => {
      expect(slideTransitionVariants.initial).toHaveProperty("x");
      expect(slideTransitionVariants.enter).toHaveProperty("x", 0);
      expect(slideTransitionVariants.exit).toHaveProperty("x");
    });

    it("should have fade variants with opacity only", () => {
      expect(fadeTransitionVariants.initial).toEqual({ opacity: 0 });
      expect(fadeTransitionVariants.enter).toHaveProperty("opacity", 1);
      expect(fadeTransitionVariants.exit).toHaveProperty("opacity", 0);
    });
  });

  describe("component", () => {
    it("should render children", () => {
      render(
        <PageTransition>
          <div>Test Content</div>
        </PageTransition>
      );

      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("should render motion.div with correct initial state", () => {
      render(
        <PageTransition>
          <div>Content</div>
        </PageTransition>
      );

      const motionDiv = screen.getByTestId("motion-div");
      expect(motionDiv).toHaveAttribute("data-initial", "initial");
    });

    it("should render motion.div with correct animate state", () => {
      render(
        <PageTransition>
          <div>Content</div>
        </PageTransition>
      );

      const motionDiv = screen.getByTestId("motion-div");
      expect(motionDiv).toHaveAttribute("data-animate", "enter");
    });

    it("should render motion.div with correct exit state", () => {
      render(
        <PageTransition>
          <div>Content</div>
        </PageTransition>
      );

      const motionDiv = screen.getByTestId("motion-div");
      expect(motionDiv).toHaveAttribute("data-exit", "exit");
    });

    it("should use default variants when not specified", () => {
      render(
        <PageTransition>
          <div>Content</div>
        </PageTransition>
      );

      const motionDiv = screen.getByTestId("motion-div");
      const variants = JSON.parse(motionDiv.getAttribute("data-variants") || "{}");
      expect(variants).toEqual(pageTransitionVariants);
    });

    it("should accept custom variants", () => {
      const customVariants = {
        initial: { opacity: 0 },
        enter: { opacity: 1 },
        exit: { opacity: 0 },
      };

      render(
        <PageTransition variants={customVariants}>
          <div>Content</div>
        </PageTransition>
      );

      const motionDiv = screen.getByTestId("motion-div");
      const variants = JSON.parse(motionDiv.getAttribute("data-variants") || "{}");
      expect(variants).toEqual(customVariants);
    });

    it("should accept custom className", () => {
      render(
        <PageTransition className="custom-class">
          <div>Content</div>
        </PageTransition>
      );

      const motionDiv = screen.getByTestId("motion-div");
      expect(motionDiv).toHaveClass("custom-class");
    });

    it("should call useSmoothScroll hook", async () => {
      const { useSmoothScroll } = await import("@/hooks/useSmoothScroll");
      
      render(
        <PageTransition>
          <div>Content</div>
        </PageTransition>
      );

      expect(useSmoothScroll).toHaveBeenCalled();
    });

    it("should call useScrollToTopOnRouteChange hook", async () => {
      const { useScrollToTopOnRouteChange } = await import("@/hooks/useSmoothScroll");
      
      render(
        <PageTransition>
          <div>Content</div>
        </PageTransition>
      );

      expect(useScrollToTopOnRouteChange).toHaveBeenCalled();
    });
  });

  describe("PageTransitionWrapper", () => {
    it("should render children", () => {
      render(
        <PageTransitionWrapper>
          <div>Wrapper Content</div>
        </PageTransitionWrapper>
      );

      expect(screen.getByText("Wrapper Content")).toBeInTheDocument();
    });

    it("should render motion.div with correct states", () => {
      render(
        <PageTransitionWrapper>
          <div>Content</div>
        </PageTransitionWrapper>
      );

      const motionDiv = screen.getByTestId("motion-div");
      expect(motionDiv).toHaveAttribute("data-initial", "initial");
      expect(motionDiv).toHaveAttribute("data-animate", "enter");
      expect(motionDiv).toHaveAttribute("data-exit", "exit");
    });

    it("should accept custom variants", () => {
      const customVariants = {
        initial: { scale: 0 },
        enter: { scale: 1 },
        exit: { scale: 0 },
      };

      render(
        <PageTransitionWrapper variants={customVariants}>
          <div>Content</div>
        </PageTransitionWrapper>
      );

      const motionDiv = screen.getByTestId("motion-div");
      const variants = JSON.parse(motionDiv.getAttribute("data-variants") || "{}");
      expect(variants).toEqual(customVariants);
    });

    it("should accept custom className", () => {
      render(
        <PageTransitionWrapper className="wrapper-class">
          <div>Content</div>
        </PageTransitionWrapper>
      );

      const motionDiv = screen.getByTestId("motion-div");
      expect(motionDiv).toHaveClass("wrapper-class");
    });
  });

  describe("accessibility", () => {
    it("should preserve children accessibility", () => {
      render(
        <PageTransition>
          <button aria-label="Test Button">Button</button>
        </PageTransition>
      );

      expect(screen.getByRole("button", { name: "Test Button" })).toBeInTheDocument();
    });

    it("should preserve heading structure", () => {
      render(
        <PageTransition>
          <h1>Main Heading</h1>
          <h2>Sub Heading</h2>
        </PageTransition>
      );

      expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
      expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
    });
  });

  describe("multiple children", () => {
    it("should render multiple children", () => {
      render(
        <PageTransition>
          <div>First</div>
          <div>Second</div>
          <div>Third</div>
        </PageTransition>
      );

      expect(screen.getByText("First")).toBeInTheDocument();
      expect(screen.getByText("Second")).toBeInTheDocument();
      expect(screen.getByText("Third")).toBeInTheDocument();
    });
  });

  describe("nested content", () => {
    it("should render nested components", () => {
      render(
        <PageTransition>
          <div>
            <section>
              <article>
                <p>Nested Content</p>
              </article>
            </section>
          </div>
        </PageTransition>
      );

      expect(screen.getByText("Nested Content")).toBeInTheDocument();
    });
  });
});
