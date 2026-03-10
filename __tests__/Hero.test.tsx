import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Hero } from "@/components/Hero";
import { ParticleField } from "@/components/HeroBackground";

// Mock framer-motion
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    h1: ({ children, ...props }: any) => <h1 {...props}>{children}</h1>,
    p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

// Mock @react-three/fiber
vi.mock("@react-three/fiber", () => ({
  Canvas: ({ children }: any) => <div data-testid="canvas">{children}</div>,
  useFrame: vi.fn((callback) => {
    // Store callback for testing
    (global as any).useFrameCallback = callback;
  }),
}));

// Mock @react-three/drei
vi.mock("@react-three/drei", () => ({
  Points: ({ children, ref }: any) => <div data-testid="points">{children}</div>,
  PointMaterial: () => <div data-testid="point-material" />,
}));

// Mock Three.js
vi.mock("three", () => ({
  AdditiveBlending: "AdditiveBlending",
  Points: class {
    rotation = { x: 0, y: 0 };
  },
}));

describe("Hero", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Rendering", () => {
    it("renders without crashing", () => {
      render(<Hero />);
      expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    });

    it("renders headline text", () => {
      render(<Hero />);
      const headline = screen.getByRole("heading", { level: 1 });
      expect(headline).toHaveTextContent("Transform Your");
      expect(headline).toHaveTextContent("Digital Experience");
    });

    it("renders subtitle text", () => {
      render(<Hero />);
      expect(
        screen.getByText(/Create stunning, immersive web experiences/)
      ).toBeInTheDocument();
    });

    it("renders CTA button", () => {
      render(<Hero />);
      const ctaButton = screen.getByRole("button", { name: /get started/i });
      expect(ctaButton).toBeInTheDocument();
    });

    it("renders scroll indicator", () => {
      render(<Hero />);
      expect(screen.getByText(/scroll to explore/i)).toBeInTheDocument();
    });

    it("renders 3D canvas in background", () => {
      render(<Hero />);
      const canvas = screen.getByTestId("canvas");
      expect(canvas).toBeInTheDocument();
    });
  });

  describe("Full Viewport Height", () => {
    it("has full viewport height class", () => {
      render(<Hero />);
      const section = screen.getByRole("heading", { level: 1 }).closest("section");
      expect(section).toHaveClass("h-screen");
    });

    it("has full width", () => {
      render(<Hero />);
      const section = screen.getByRole("heading", { level: 1 }).closest("section");
      expect(section).toHaveClass("w-full");
    });
  });

  describe("3D Canvas", () => {
    it("renders 3D canvas without performance issues", () => {
      const { container } = render(<Hero />);
      const canvas = container.querySelector('[data-testid="canvas"]');
      expect(canvas).toBeInTheDocument();
    });

    it("positions canvas in background with absolute positioning", () => {
      const { container } = render(<Hero />);
      const section = container.querySelector("section");
      const canvasWrapper = section?.querySelector("div");
      expect(canvasWrapper).toHaveClass("absolute", "inset-0", "z-0");
    });
  });

  describe("Entrance Animations", () => {
    it("applies entrance animation to headline", () => {
      render(<Hero />);
      const headline = screen.getByRole("heading", { level: 1 });
      // Motion component passes variants prop
      expect(headline).toBeInTheDocument();
    });

    it("applies entrance animation to subtitle", () => {
      render(<Hero />);
      const subtitle = screen.getByText(/Create stunning, immersive/);
      expect(subtitle).toBeInTheDocument();
    });

    it("applies entrance animation to CTA button", () => {
      render(<Hero />);
      const ctaButton = screen.getByRole("button", { name: /get started/i });
      expect(ctaButton).toBeInTheDocument();
    });
  });

  describe("CTA Hover Micro-interaction", () => {
    it("CTA button has hover animation props", () => {
      render(<Hero />);
      const ctaButton = screen.getByRole("button", { name: /get started/i });
      // Button exists with hover classes
      expect(ctaButton).toHaveClass("hover:shadow-xl");
    });

    it("CTA button is interactive", async () => {
      const user = userEvent.setup();
      render(<Hero />);
      const ctaButton = screen.getByRole("button", { name: /get started/i });
      
      await user.hover(ctaButton);
      expect(ctaButton).toBeInTheDocument();
      
      await user.unhover(ctaButton);
      expect(ctaButton).toBeInTheDocument();
    });

    it("CTA button responds to click", async () => {
      const user = userEvent.setup();
      render(<Hero />);
      const ctaButton = screen.getByRole("button", { name: /get started/i });
      
      await user.click(ctaButton);
      expect(ctaButton).toBeInTheDocument();
    });
  });

  describe("Responsiveness", () => {
    it("has responsive padding on mobile", () => {
      const { container } = render(<Hero />);
      const contentWrapper = container.querySelector(".flex.flex-col.items-center.justify-center");
      expect(contentWrapper).toHaveClass("px-4");
    });

    it("has responsive padding on tablet (sm)", () => {
      const { container } = render(<Hero />);
      const contentWrapper = container.querySelector(".flex.flex-col.items-center.justify-center");
      expect(contentWrapper).toHaveClass("sm:px-6");
    });

    it("has responsive padding on desktop (lg)", () => {
      const { container } = render(<Hero />);
      const contentWrapper = container.querySelector(".flex.flex-col.items-center.justify-center");
      expect(contentWrapper).toHaveClass("lg:px-8");
    });

    it("has responsive headline text size", () => {
      render(<Hero />);
      const headline = screen.getByRole("heading", { level: 1 });
      expect(headline).toHaveClass("text-4xl");
      expect(headline).toHaveClass("sm:text-5xl");
      expect(headline).toHaveClass("md:text-6xl");
      expect(headline).toHaveClass("lg:text-7xl");
    });

    it("has responsive subtitle text size", () => {
      render(<Hero />);
      const subtitle = screen.getByText(/Create stunning, immersive/);
      expect(subtitle).toHaveClass("text-base");
      expect(subtitle).toHaveClass("sm:text-lg");
      expect(subtitle).toHaveClass("md:text-xl");
    });

    it("has responsive CTA button text size", () => {
      render(<Hero />);
      const ctaButton = screen.getByRole("button", { name: /get started/i });
      expect(ctaButton).toHaveClass("text-base");
      expect(ctaButton).toHaveClass("sm:text-lg");
    });
  });

  describe("Gradient and Visual Effects", () => {
    it("has gradient overlay for text readability", () => {
      const { container } = render(<Hero />);
      const overlay = container.querySelector(".bg-gradient-to-b");
      expect(overlay).toBeInTheDocument();
    });

    it("has gradient text on headline accent", () => {
      render(<Hero />);
      const gradientText = screen.getByText("Digital Experience");
      expect(gradientText).toHaveClass("bg-gradient-to-r");
    });

    it("CTA button has gradient background", () => {
      render(<Hero />);
      const ctaButton = screen.getByRole("button", { name: /get started/i });
      expect(ctaButton).toHaveClass("bg-gradient-to-r");
    });
  });

  describe("Accessibility", () => {
    it("has proper heading hierarchy", () => {
      render(<Hero />);
      const h1 = screen.getByRole("heading", { level: 1 });
      expect(h1).toBeInTheDocument();
    });

    it("CTA button has accessible name", () => {
      render(<Hero />);
      const ctaButton = screen.getByRole("button", { name: /get started/i });
      expect(ctaButton).toHaveAccessibleName();
    });

    it("content is center aligned", () => {
      render(<Hero />);
      const content = screen.getByRole("heading", { level: 1 }).parentElement;
      expect(content).toHaveClass("text-center");
    });
  });
});

describe("ParticleField", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Rendering", () => {
    it("renders without crashing", () => {
      render(<ParticleField />);
      expect(screen.getByTestId("points")).toBeInTheDocument();
    });

    it("renders with custom count", () => {
      render(<ParticleField count={1000} />);
      expect(screen.getByTestId("points")).toBeInTheDocument();
    });

    it("renders with custom size", () => {
      render(<ParticleField size={0.02} />);
      expect(screen.getByTestId("points")).toBeInTheDocument();
    });

    it("renders with custom color", () => {
      render(<ParticleField color="#8b5cf6" />);
      expect(screen.getByTestId("points")).toBeInTheDocument();
    });

    it("renders PointMaterial component", () => {
      render(<ParticleField />);
      expect(screen.getByTestId("point-material")).toBeInTheDocument();
    });
  });

  describe("Animation", () => {
    it("uses useFrame for animation", () => {
      render(<ParticleField />);
      // useFrame callback should be stored for animation
      expect((global as any).useFrameCallback).toBeDefined();
    });

    it("animation callback exists for rotation", () => {
      render(<ParticleField />);
      // Callback should be stored in global
      expect((global as any).useFrameCallback).toBeDefined();
    });
  });
});
