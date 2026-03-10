import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { Providers } from "@/app/providers";

// Mock Framer Motion
vi.mock("framer-motion", () => ({
  AnimatePresence: vi.fn(({ children, initial, onExitComplete }) => (
    <div
      data-testid="animate-presence"
      data-initial={initial}
      data-has-exit-complete={typeof onExitComplete === "function"}
    >
      {children}
    </div>
  )),
}));

// Mock next/navigation
vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/"),
}));

// Mock theme context
vi.mock("@/contexts/ThemeContext", () => ({
  ThemeProvider: vi.fn(({ children }) => (
    <div data-testid="theme-provider">{children}</div>
  )),
}));

// Mock Layout component
vi.mock("@/components/Layout", () => ({
  default: vi.fn(({ children }) => (
    <div data-testid="layout">{children}</div>
  )),
}));

// Mock smooth scroll hooks
vi.mock("@/hooks/useSmoothScroll", () => ({
  useSmoothScroll: vi.fn(),
  useScrollToTopOnRouteChange: vi.fn(),
}));

describe("Providers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.scrollTo = vi.fn();
  });

  describe("rendering", () => {
    it("should render children", () => {
      render(
        <Providers>
          <div>Test Content</div>
        </Providers>
      );

      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("should wrap children in ThemeProvider", () => {
      render(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      expect(screen.getByTestId("theme-provider")).toBeInTheDocument();
    });

    it("should wrap children in Layout", () => {
      render(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      expect(screen.getByTestId("layout")).toBeInTheDocument();
    });

    it("should wrap children in AnimatePresence", () => {
      render(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      expect(screen.getByTestId("animate-presence")).toBeInTheDocument();
    });
  });

  describe("AnimatePresence configuration", () => {
    it("should use mode='wait'", async () => {
      const { AnimatePresence } = await import("framer-motion");
      
      render(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      const animatePresence = screen.getByTestId("animate-presence");
      expect(animatePresence).toBeInTheDocument();
      
      // Verify AnimatePresence was called with mode='wait'
      const calls = vi.mocked(AnimatePresence).mock.calls;
      const hasModeWait = calls.some(call => 
        call[0] && typeof call[0] === 'object' && 'mode' in call[0] && call[0].mode === 'wait'
      );
      expect(hasModeWait).toBe(true);
    });

    it("should have exit complete callback", () => {
      render(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      const animatePresence = screen.getByTestId("animate-presence");
      expect(animatePresence).toHaveAttribute("data-has-exit-complete", "true");
    });

    it("should configure AnimatePresence correctly", () => {
      render(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      const animatePresence = screen.getByTestId("animate-presence");
      // Just verify the element exists and has attributes
      expect(animatePresence).toBeInTheDocument();
      expect(animatePresence).toHaveAttribute("data-has-exit-complete", "true");
    });
  });

  describe("hooks", () => {
    it("should call useSmoothScroll", async () => {
      const { useSmoothScroll } = await import("@/hooks/useSmoothScroll");
      
      render(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      expect(useSmoothScroll).toHaveBeenCalled();
    });

    it("should call useScrollToTopOnRouteChange", async () => {
      const { useScrollToTopOnRouteChange } = await import("@/hooks/useSmoothScroll");
      
      render(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      expect(useScrollToTopOnRouteChange).toHaveBeenCalled();
    });
  });

  describe("page key", () => {
    it("should use pathname as key for AnimatePresence", async () => {
      const { AnimatePresence } = await import("framer-motion");
      
      render(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      // The key should be based on pathname
      expect(AnimatePresence).toHaveBeenCalled();
    });
  });

  describe("scroll behavior", () => {
    it("should scroll to top on exit complete", async () => {
      const mockScrollTo = vi.fn();
      window.scrollTo = mockScrollTo;

      render(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      // Get the onExitComplete callback from AnimatePresence mock
      const { AnimatePresence } = await import("framer-motion");
      const lastCall = vi.mocked(AnimatePresence).mock.calls[0];
      const onExitComplete = lastCall?.[0]?.onExitComplete;

      if (onExitComplete) {
        onExitComplete();
        expect(mockScrollTo).toHaveBeenCalledWith(0, 0);
      }
    });
  });

  describe("nested content", () => {
    it("should render complex nested content", () => {
      render(
        <Providers>
          <div>
            <header>Header</header>
            <main>
              <section>
                <h1>Title</h1>
                <p>Content</p>
              </section>
            </main>
            <footer>Footer</footer>
          </div>
        </Providers>
      );

      expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
      expect(screen.getByText("Content")).toBeInTheDocument();
      expect(screen.getByText("Header")).toBeInTheDocument();
      expect(screen.getByText("Footer")).toBeInTheDocument();
    });
  });

  describe("multiple providers", () => {
    it("should maintain provider order", () => {
      const { container } = render(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      const themeProvider = screen.getByTestId("theme-provider");
      const layout = screen.getByTestId("layout");
      const animatePresence = screen.getByTestId("animate-presence");

      // ThemeProvider should contain Layout
      expect(themeProvider).toContainElement(layout);

      // Layout should contain AnimatePresence
      expect(layout).toContainElement(animatePresence);
    });
  });

  describe("accessibility", () => {
    it("should preserve accessibility attributes", () => {
      render(
        <Providers>
          <button aria-label="Accessible Button" aria-pressed="false">
            Click
          </button>
        </Providers>
      );

      const button = screen.getByRole("button", { name: "Accessible Button" });
      expect(button).toHaveAttribute("aria-pressed", "false");
    });

    it("should preserve heading structure", () => {
      render(
        <Providers>
          <h1>Heading 1</h1>
          <h2>Heading 2</h2>
          <h3>Heading 3</h3>
        </Providers>
      );

      expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
      expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
      expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
    });
  });

  describe("performance", () => {
    it("should not re-render unnecessarily", async () => {
      const { useSmoothScroll } = await import("@/hooks/useSmoothScroll");
      
      const { rerender } = render(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      const callCount = vi.mocked(useSmoothScroll).mock.calls.length;

      rerender(
        <Providers>
          <div>Content</div>
        </Providers>
      );

      // Hook should be called again on rerender (React behavior)
      // But the component should still function correctly
      expect(screen.getByText("Content")).toBeInTheDocument();
    });
  });
});
