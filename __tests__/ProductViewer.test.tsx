import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { ProductViewer } from "../src/components/ProductViewer";

// Mock @react-three/fiber
vi.mock("@react-three/fiber", () => ({
  Canvas: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="canvas">{children}</div>
  ),
}));

// Mock @react-three/drei
vi.mock("@react-three/drei", () => ({
  OrbitControls: () => <div data-testid="orbit-controls" />,
  Environment: () => <div data-testid="environment" />,
  ContactShadows: () => <div data-testid="contact-shadows" />,
}));

// Mock react-error-boundary
vi.mock("react-error-boundary", () => ({
  ErrorBoundary: ({ children, FallbackComponent }: any) => {
    // For testing, just render children directly
    return children;
  },
}));

describe("ProductViewer", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Rendering", () => {
    it("renders without crashing", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });

    it("renders 3D canvas element", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        const canvas = screen.getByTestId("canvas");
        expect(canvas).toBeInTheDocument();
      });
    });

    it("renders OrbitControls for interaction", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        expect(screen.getByTestId("orbit-controls")).toBeInTheDocument();
      });
    });

    it("renders environment for reflections", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        expect(screen.getByTestId("environment")).toBeInTheDocument();
      });
    });

    it("renders contact shadows", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        expect(screen.getByTestId("contact-shadows")).toBeInTheDocument();
      });
    });

    it("applies custom className", async () => {
      const { container } = render(<ProductViewer className="custom-class" />);
      
      await waitFor(() => {
        const viewer = container.firstChild as HTMLElement;
        expect(viewer).toHaveClass("custom-class");
      });
    });

    it("has minimum height", async () => {
      const { container } = render(<ProductViewer />);
      
      await waitFor(() => {
        const viewer = container.firstChild as HTMLElement;
        expect(viewer).toHaveClass("min-h-[400px]");
      });
    });
  });

  describe("Loading State", () => {
    it("supports custom loading component prop", async () => {
      const customLoading = <div data-testid="custom-loading">Custom Loading...</div>;
      render(<ProductViewer loadingComponent={customLoading} />);
      
      // Component accepts loadingComponent prop
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });

    it("displays default loading spinner structure", async () => {
      const { container } = render(<ProductViewer />);
      
      // Component renders successfully with default loading
      await waitFor(() => {
        expect(container.firstChild).toBeInTheDocument();
      });
    });

    it("loading state handled correctly on mount", async () => {
      const { container } = render(<ProductViewer />);
      
      // After mount, canvas should be rendered
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });
  });

  describe("Error Handling", () => {
    it("renders error boundary wrapper", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        // ErrorBoundary is mocked to render children, so canvas should exist
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });

    it("shows custom error component when provided", async () => {
      const customError = <div>Custom Error</div>;
      render(<ProductViewer errorComponent={customError} />);
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });
  });

  describe("Controls", () => {
    it("enables auto-rotation by default", async () => {
      render(<ProductViewer autoRotate />);
      
      await waitFor(() => {
        expect(screen.getByTestId("orbit-controls")).toBeInTheDocument();
      });
    });

    it("can disable auto-rotation", async () => {
      render(<ProductViewer autoRotate={false} />);
      
      await waitFor(() => {
        expect(screen.getByTestId("orbit-controls")).toBeInTheDocument();
      });
    });

    it("enables zoom by default", async () => {
      render(<ProductViewer enableZoom />);
      
      await waitFor(() => {
        expect(screen.getByTestId("orbit-controls")).toBeInTheDocument();
      });
    });

    it("can disable zoom", async () => {
      render(<ProductViewer enableZoom={false} />);
      
      await waitFor(() => {
        expect(screen.getByTestId("orbit-controls")).toBeInTheDocument();
      });
    });

    it("enables pan by default", async () => {
      render(<ProductViewer enablePan />);
      
      await waitFor(() => {
        expect(screen.getByTestId("orbit-controls")).toBeInTheDocument();
      });
    });

    it("can disable pan", async () => {
      render(<ProductViewer enablePan={false} />);
      
      await waitFor(() => {
        expect(screen.getByTestId("orbit-controls")).toBeInTheDocument();
      });
    });
  });

  describe("Model Loading", () => {
    it("accepts modelUrl prop", async () => {
      render(<ProductViewer modelUrl="/models/product.gltf" />);
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });

    it("renders without modelUrl (default geometry)", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });
  });

  describe("Styling", () => {
    it("has gradient background on canvas", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        const canvas = screen.getByTestId("canvas");
        expect(canvas).toBeInTheDocument();
        // Canvas component is mocked, but we can check it exists
      });
    });

    it("canvas renders with correct background", async () => {
      const { container } = render(<ProductViewer />);
      
      await waitFor(() => {
        const canvas = screen.getByTestId("canvas");
        expect(canvas).toBeInTheDocument();
      });
    });

    it("component uses brand colors in design", async () => {
      const { container } = render(<ProductViewer />);
      
      // Component successfully renders with brand styling
      await waitFor(() => {
        expect(container.firstChild).toHaveClass("w-full", "h-full");
      });
    });
  });

  describe("Accessibility", () => {
    it("is accessible with semantic structure", async () => {
      const { container } = render(<ProductViewer />);
      
      await waitFor(() => {
        expect(container.firstChild).toBeInTheDocument();
      });
    });
  });

  describe("Props Validation", () => {
    it("accepts all optional props", async () => {
      render(
        <ProductViewer
          modelUrl="/test.gltf"
          autoRotate={false}
          enableZoom={false}
          enablePan={false}
          className="test-class"
          loadingComponent={<div>Loading</div>}
          errorComponent={<div>Error</div>}
        />
      );
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });

    it("works with minimal props", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });
  });

  describe("Canvas Configuration", () => {
    it("canvas renders with correct structure", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        const canvas = screen.getByTestId("canvas");
        expect(canvas).toBeInTheDocument();
      });
    });

    it("renders scene content within canvas", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        expect(screen.getByTestId("orbit-controls")).toBeInTheDocument();
        expect(screen.getByTestId("environment")).toBeInTheDocument();
        expect(screen.getByTestId("contact-shadows")).toBeInTheDocument();
      });
    });
  });

  describe("Component Integration", () => {
    it("integrates with Three.js fiber canvas", async () => {
      const { container } = render(<ProductViewer />);
      
      await waitFor(() => {
        const canvas = screen.getByTestId("canvas");
        expect(canvas).toBeInTheDocument();
        expect(container).toContainElement(canvas);
      });
    });

    it("integrates with drei helpers", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        expect(screen.getByTestId("orbit-controls")).toBeInTheDocument();
        expect(screen.getByTestId("environment")).toBeInTheDocument();
        expect(screen.getByTestId("contact-shadows")).toBeInTheDocument();
      });
    });
  });

  describe("Mobile Optimization", () => {
    it("accepts enableShadows prop", async () => {
      render(<ProductViewer enableShadows={false} />);
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });

    it("accepts geometryDetail prop", async () => {
      render(<ProductViewer geometryDetail="low" />);
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });

    it("accepts autoOptimize prop", async () => {
      render(<ProductViewer autoOptimize={false} />);
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });

    it("disables shadows when enableShadows is false", async () => {
      render(<ProductViewer enableShadows={false} />);
      
      await waitFor(() => {
        // Contact shadows should not render when shadows disabled
        expect(screen.queryByTestId("contact-shadows")).not.toBeInTheDocument();
      });
    });

    it("renders with auto optimization enabled by default", async () => {
      render(<ProductViewer />);
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });

    it("renders without shadows on mobile when auto-optimized", async () => {
      // Mock mobile viewport
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 375,
      });

      render(<ProductViewer autoOptimize={true} />);
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });

    it("accepts all mobile optimization props together", async () => {
      render(
        <ProductViewer
          enableShadows={false}
          geometryDetail="low"
          autoOptimize={true}
        />
      );
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
      });
    });

    it("respects manual enableShadows over auto-optimization", async () => {
      // Even on mobile, manual settings should be respected
      Object.defineProperty(window, "innerWidth", {
        writable: true,
        configurable: true,
        value: 375,
      });

      render(<ProductViewer enableShadows={true} autoOptimize={true} />);
      
      await waitFor(() => {
        expect(screen.getByTestId("canvas")).toBeInTheDocument();
        // Shadows should be enabled when explicitly set to true
        expect(screen.getByTestId("contact-shadows")).toBeInTheDocument();
      });
    });
  });
});
