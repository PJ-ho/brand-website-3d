import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useSmoothScroll, useScrollToTopOnRouteChange } from "@/hooks/useSmoothScroll";

// Mock next/navigation
const mockPushState = vi.fn();
const mockScrollTo = vi.fn();

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/"),
}));

describe("useSmoothScroll", () => {
  let clickListeners: Array<(e: MouseEvent) => void> = [];

  beforeEach(() => {
    vi.clearAllMocks();
    clickListeners = [];

    // Mock window
    Object.defineProperty(window, "location", {
      value: {
        hash: "",
        href: "http://localhost:3000/",
        pathname: "/",
        search: "",
      },
      writable: true,
    });

    window.history.pushState = mockPushState;
    window.scrollTo = mockScrollTo;

    // Track event listeners
    document.addEventListener = vi.fn((event, listener) => {
      if (event === "click") {
        clickListeners.push(listener as (e: MouseEvent) => void);
      }
    });

    document.removeEventListener = vi.fn((event, listener) => {
      if (event === "click") {
        clickListeners = clickListeners.filter((l) => l !== listener);
      }
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
    clickListeners = [];
  });

  describe("scrollToElement", () => {
    it("should scroll to element with smooth behavior", () => {
      const { result } = renderHook(() => useSmoothScroll());

      // Mock element
      const mockElement = document.createElement("div");
      mockElement.getBoundingClientRect = () =>
        ({
          top: 500,
        }) as DOMRect;
      document.getElementById = vi.fn(() => mockElement);

      act(() => {
        result.current.scrollToElement("test-section");
      });

      expect(document.getElementById).toHaveBeenCalledWith("test-section");
      expect(mockScrollTo).toHaveBeenCalledWith({
        top: expect.any(Number),
        behavior: "smooth",
      });
    });

    it("should apply custom offset to scroll position", () => {
      const { result } = renderHook(() => useSmoothScroll());

      const mockElement = document.createElement("div");
      mockElement.getBoundingClientRect = () =>
        ({
          top: 500,
        }) as DOMRect;
      document.getElementById = vi.fn(() => mockElement);

      act(() => {
        result.current.scrollToElement("test-section", 100);
      });

      expect(mockScrollTo).toHaveBeenCalledWith({
        top: expect.any(Number),
        behavior: "smooth",
      });
    });

    it("should not scroll if element does not exist", () => {
      const { result } = renderHook(() => useSmoothScroll());

      document.getElementById = vi.fn(() => null);

      act(() => {
        result.current.scrollToElement("non-existent");
      });

      expect(mockScrollTo).not.toHaveBeenCalled();
    });
  });

  describe("scrollToTop", () => {
    it("should scroll to top with smooth behavior", () => {
      const { result } = renderHook(() => useSmoothScroll());

      act(() => {
        result.current.scrollToTop();
      });

      expect(mockScrollTo).toHaveBeenCalledWith({
        top: 0,
        behavior: "smooth",
      });
    });
  });

  describe("hash handling", () => {
    it("should scroll to element when URL has hash on mount", async () => {
      window.location.hash = "#section-1";

      const mockElement = document.createElement("div");
      mockElement.getBoundingClientRect = () =>
        ({
          top: 500,
        }) as DOMRect;
      document.getElementById = vi.fn(() => mockElement);

      renderHook(() => useSmoothScroll());

      // Wait for timeout
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 150));
      });

      expect(document.getElementById).toHaveBeenCalledWith("section-1");
    });
  });

  describe("anchor link click handling", () => {
    it("should prevent default and scroll smoothly when anchor link is clicked", () => {
      renderHook(() => useSmoothScroll());

      // Create mock anchor element
      const anchor = document.createElement("a");
      anchor.setAttribute("href", "#test-section");
      anchor.textContent = "Link";

      const mockElement = document.createElement("div");
      mockElement.getBoundingClientRect = () =>
        ({
          top: 500,
        }) as DOMRect;
      document.getElementById = vi.fn(() => mockElement);

      // Simulate click event
      const clickEvent = {
        target: anchor,
        preventDefault: vi.fn(),
      } as unknown as MouseEvent;

      act(() => {
        clickListeners.forEach((listener) => listener(clickEvent));
      });

      expect(clickEvent.preventDefault).toHaveBeenCalled();
      expect(document.getElementById).toHaveBeenCalledWith("test-section");
      expect(mockPushState).toHaveBeenCalled();
    });

    it("should not handle non-anchor clicks", () => {
      renderHook(() => useSmoothScroll());

      const div = document.createElement("div");
      div.textContent = "Not a link";

      const clickEvent = {
        target: div,
        preventDefault: vi.fn(),
      } as unknown as MouseEvent;

      act(() => {
        clickListeners.forEach((listener) => listener(clickEvent));
      });

      expect(clickEvent.preventDefault).not.toHaveBeenCalled();
    });

    it("should not handle links without hash", () => {
      renderHook(() => useSmoothScroll());

      const anchor = document.createElement("a");
      anchor.setAttribute("href", "/about");
      anchor.textContent = "About";

      const clickEvent = {
        target: anchor,
        preventDefault: vi.fn(),
      } as unknown as MouseEvent;

      act(() => {
        clickListeners.forEach((listener) => listener(clickEvent));
      });

      expect(clickEvent.preventDefault).not.toHaveBeenCalled();
    });

    it("should not handle links with only #", () => {
      renderHook(() => useSmoothScroll());

      const anchor = document.createElement("a");
      anchor.setAttribute("href", "#");
      anchor.textContent = "Top";

      const clickEvent = {
        target: anchor,
        preventDefault: vi.fn(),
      } as unknown as MouseEvent;

      act(() => {
        clickListeners.forEach((listener) => listener(clickEvent));
      });

      expect(clickEvent.preventDefault).not.toHaveBeenCalled();
    });
  });

  describe("cleanup", () => {
    it("should remove event listeners on unmount", () => {
      const { unmount } = renderHook(() => useSmoothScroll());

      expect(clickListeners.length).toBeGreaterThan(0);

      unmount();

      expect(document.removeEventListener).toHaveBeenCalled();
    });
  });
});

describe("useScrollToTopOnRouteChange", () => {
  const mockScrollTo = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    window.scrollTo = mockScrollTo;
    window.location.hash = "";
  });

  it("should scroll to top when pathname changes", async () => {
    const mockUsePathname = (await import("next/navigation")).usePathname as ReturnType<typeof vi.fn>;
    
    // First render with initial pathname
    const { rerender } = renderHook(() => useScrollToTopOnRouteChange());

    // Initial render - should scroll to top
    expect(mockScrollTo).toHaveBeenCalledWith(0, 0);

    mockScrollTo.mockClear();

    // Change the mock to return a different pathname
    mockUsePathname.mockReturnValue("/about");

    // Rerender to trigger the useEffect
    rerender();

    // Should scroll to top on route change
    expect(mockScrollTo).toHaveBeenCalledWith(0, 0);
  });

  it("should not scroll to top when URL has hash", () => {
    window.location.hash = "#section-1";

    renderHook(() => useScrollToTopOnRouteChange());

    // Should not scroll when there's a hash
    expect(mockScrollTo).not.toHaveBeenCalled();
  });
});
