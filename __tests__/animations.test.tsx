/**
 * Tests for Framer Motion setup and animation variants
 */

import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AnimatedBox, AnimatedList, AnimatedCounter } from "@/components/AnimatedBox";
import {
  fadeVariants,
  fadeInTopVariants,
  fadeInBottomVariants,
  fadeInLeftVariants,
  fadeInRightVariants,
  slideVariants,
  slideTopVariants,
  slideBottomVariants,
  slideLeftVariants,
  slideRightVariants,
  scaleVariants,
  scaleUpVariants,
  scaleDownVariants,
  rotateScaleVariants,
  staggerContainer,
  defaultTransition,
  springTransition,
  bounceTransition,
  createFadeVariants,
  createScaleVariants,
  createSlideVariants,
} from "@/lib/animations";

// Mock Framer Motion
vi.mock("framer-motion", () => ({
  motion: {
    div: vi.fn(({ children, className, onClick, ...props }: any) => (
      <div className={className} onClick={onClick} data-testid="motion-div" {...props}>
        {children}
      </div>
    )),
    li: vi.fn(({ children, className, onClick, ...props }: any) => (
      <li className={className} onClick={onClick} {...props}>
        {children}
      </li>
    )),
  },
  AnimatePresence: vi.fn(({ children }: any) => <>{children}</>),
}));

describe("Animation Variants", () => {
  describe("Fade variants", () => {
    it("exports fadeVariants with initial, animate, and exit states", () => {
      expect(fadeVariants).toHaveProperty("initial");
      expect(fadeVariants).toHaveProperty("animate");
      expect(fadeVariants).toHaveProperty("exit");
      expect(fadeVariants.initial).toHaveProperty("opacity", 0);
      expect(fadeVariants.animate).toHaveProperty("opacity", 1);
    });

    it("exports fadeInTopVariants with correct y offset", () => {
      expect(fadeInTopVariants.initial).toHaveProperty("y", -20);
      expect(fadeInTopVariants.initial).toHaveProperty("opacity", 0);
      expect(fadeInTopVariants.animate).toHaveProperty("y", 0);
      expect(fadeInTopVariants.animate).toHaveProperty("opacity", 1);
    });

    it("exports fadeInBottomVariants with correct y offset", () => {
      expect(fadeInBottomVariants.initial).toHaveProperty("y", 20);
      expect(fadeInBottomVariants.animate).toHaveProperty("y", 0);
    });

    it("exports fadeInLeftVariants with correct x offset", () => {
      expect(fadeInLeftVariants.initial).toHaveProperty("x", -20);
      expect(fadeInLeftVariants.animate).toHaveProperty("x", 0);
    });

    it("exports fadeInRightVariants with correct x offset", () => {
      expect(fadeInRightVariants.initial).toHaveProperty("x", 20);
      expect(fadeInRightVariants.animate).toHaveProperty("x", 0);
    });
  });

  describe("Slide variants", () => {
    it("exports slideVariants with correct x translation", () => {
      expect(slideVariants.initial).toHaveProperty("x", "-100%");
      expect(slideVariants.animate).toHaveProperty("x", 0);
    });

    it("exports slideTopVariants with correct y translation", () => {
      expect(slideTopVariants.initial).toHaveProperty("y", "-100%");
      expect(slideTopVariants.animate).toHaveProperty("y", 0);
    });

    it("exports slideBottomVariants with correct y translation", () => {
      expect(slideBottomVariants.initial).toHaveProperty("y", "100%");
      expect(slideBottomVariants.animate).toHaveProperty("y", 0);
    });

    it("exports slideLeftVariants with correct x translation", () => {
      expect(slideLeftVariants.initial).toHaveProperty("x", "-100%");
      expect(slideLeftVariants.animate).toHaveProperty("x", 0);
    });

    it("exports slideRightVariants with correct x translation", () => {
      expect(slideRightVariants.initial).toHaveProperty("x", "100%");
      expect(slideRightVariants.animate).toHaveProperty("x", 0);
    });
  });

  describe("Scale variants", () => {
    it("exports scaleVariants with scale from 0 to 1", () => {
      expect(scaleVariants.initial).toHaveProperty("scale", 0);
      expect(scaleVariants.initial).toHaveProperty("opacity", 0);
      expect(scaleVariants.animate).toHaveProperty("scale", 1);
      expect(scaleVariants.animate).toHaveProperty("opacity", 1);
    });

    it("exports scaleUpVariants with scale from 0.8 to 1", () => {
      expect(scaleUpVariants.initial).toHaveProperty("scale", 0.8);
      expect(scaleUpVariants.animate).toHaveProperty("scale", 1);
    });

    it("exports scaleDownVariants with scale from 1.2 to 1", () => {
      expect(scaleDownVariants.initial).toHaveProperty("scale", 1.2);
      expect(scaleDownVariants.animate).toHaveProperty("scale", 1);
    });

    it("exports rotateScaleVariants with rotation and scale", () => {
      expect(rotateScaleVariants.initial).toHaveProperty("rotate", -180);
      expect(rotateScaleVariants.initial).toHaveProperty("scale", 0);
      expect(rotateScaleVariants.animate).toHaveProperty("rotate", 0);
      expect(rotateScaleVariants.animate).toHaveProperty("scale", 1);
    });
  });

  describe("Stagger and transitions", () => {
    it("exports staggerContainer for staggered animations", () => {
      expect(staggerContainer).toHaveProperty("initial");
      expect(staggerContainer).toHaveProperty("animate");
      expect(staggerContainer).toHaveProperty("exit");
      // staggerContainer has staggerChildren in its animate state
      const animateState = staggerContainer.animate as any;
      expect(animateState.transition).toHaveProperty("staggerChildren", 0.1);
    });

    it("exports defaultTransition with correct properties", () => {
      expect(defaultTransition).toHaveProperty("duration", 0.3);
      expect(defaultTransition).toHaveProperty("ease");
    });

    it("exports springTransition with spring config", () => {
      expect(springTransition).toHaveProperty("type", "spring");
      expect(springTransition).toHaveProperty("stiffness", 300);
      expect(springTransition).toHaveProperty("damping", 30);
    });

    it("exports bounceTransition with bounce config", () => {
      expect(bounceTransition).toHaveProperty("type", "spring");
      expect(bounceTransition).toHaveProperty("stiffness", 400);
      expect(bounceTransition).toHaveProperty("damping", 10);
    });
  });

  describe("Variant creator functions", () => {
    it("createFadeVariants creates custom fade variants for top direction", () => {
      const variants = createFadeVariants("top", 30);
      expect(variants.initial).toHaveProperty("y", -30);
      expect(variants.animate).toHaveProperty("y", 0);
    });

    it("createFadeVariants creates custom fade variants for bottom direction", () => {
      const variants = createFadeVariants("bottom", 40);
      expect(variants.initial).toHaveProperty("y", 40);
      expect(variants.animate).toHaveProperty("y", 0);
    });

    it("createFadeVariants creates custom fade variants for left direction", () => {
      const variants = createFadeVariants("left", 25);
      expect(variants.initial).toHaveProperty("x", -25);
      expect(variants.animate).toHaveProperty("x", 0);
    });

    it("createFadeVariants creates custom fade variants for right direction", () => {
      const variants = createFadeVariants("right", 35);
      expect(variants.initial).toHaveProperty("x", 35);
      expect(variants.animate).toHaveProperty("x", 0);
    });

    it("createScaleVariants creates custom scale variants", () => {
      const variants = createScaleVariants(0.5);
      expect(variants.initial).toHaveProperty("scale", 0.5);
      expect(variants.animate).toHaveProperty("scale", 1);
    });

    it("createSlideVariants creates custom slide variants for top", () => {
      const variants = createSlideVariants("top", "50%");
      expect(variants.initial).toHaveProperty("y", "-50%");
      expect(variants.animate).toHaveProperty("y", 0);
    });

    it("createSlideVariants creates custom slide variants for right", () => {
      const variants = createSlideVariants("right", "75%");
      expect(variants.initial).toHaveProperty("x", "75%");
      expect(variants.animate).toHaveProperty("x", 0);
    });
  });
});

describe("AnimatedBox Component", () => {
  it("renders with default fade variant", () => {
    render(<AnimatedBox>Test Content</AnimatedBox>);
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("renders with scale variant", () => {
    render(<AnimatedBox variant="scale">Scale Content</AnimatedBox>);
    expect(screen.getByText("Scale Content")).toBeInTheDocument();
  });

  it("renders with slide variant", () => {
    render(<AnimatedBox variant="slide">Slide Content</AnimatedBox>);
    expect(screen.getByText("Slide Content")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(<AnimatedBox className="custom-class">Custom Class</AnimatedBox>);
    const element = screen.getByText("Custom Class");
    expect(element).toHaveClass("custom-class");
  });

  it("calls onClick handler when clicked", () => {
    const handleClick = vi.fn();
    render(<AnimatedBox onClick={handleClick}>Clickable</AnimatedBox>);
    fireEvent.click(screen.getByText("Clickable"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders default children when none provided", () => {
    render(<AnimatedBox />);
    expect(screen.getByText("Animated Content")).toBeInTheDocument();
  });
});

describe("AnimatedList Component", () => {
  it("renders list items", () => {
    const items = ["Item 1", "Item 2", "Item 3"];
    render(<AnimatedList items={items} />);
    items.forEach((item) => {
      expect(screen.getByText(item)).toBeInTheDocument();
    });
  });

  it("removes item when clicked", () => {
    const items = ["Item 1", "Item 2", "Item 3"];
    render(<AnimatedList items={items} />);
    
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Item 1"));
    expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    const items = ["Item 1"];
    render(<AnimatedList items={items} className="custom-list" />);
    const list = screen.getByRole("list");
    expect(list).toHaveClass("custom-list");
  });
});

describe("AnimatedCounter Component", () => {
  it("renders the value", () => {
    render(<AnimatedCounter value={42} />);
    expect(screen.getByText("42")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(<AnimatedCounter value={10} className="custom-counter" />);
    const element = screen.getByText("10");
    expect(element).toHaveClass("custom-counter");
  });

  it("renders different values", () => {
    const { rerender } = render(<AnimatedCounter value={5} />);
    expect(screen.getByText("5")).toBeInTheDocument();
    
    rerender(<AnimatedCounter value={10} />);
    expect(screen.getByText("10")).toBeInTheDocument();
  });
});
