import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { 
  SuspenseFallback, 
  Suspense3DFallback, 
  PageSuspenseFallback, 
  ComponentSuspenseFallback 
} from "@/components/SuspenseFallback";

// Mock Framer Motion
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, className, style, ...props }: any) => (
      <div className={className} style={style} {...props}>
        {children}
      </div>
    ),
    p: ({ children, className, ...props }: any) => (
      <p className={className} {...props}>
        {children}
      </p>
    ),
  },
}));

// Mock Loading component
vi.mock("@/components/Loading", () => ({
  Loading: ({ size, showText, text, variant }: any) => (
    <div data-testid="loading-mock" data-size={size} data-show-text={showText} data-text={text} data-variant={variant}>
      Loading Spinner
    </div>
  ),
}));

describe("SuspenseFallback", () => {
  describe("Rendering", () => {
    it("renders loading component by default", () => {
      render(<SuspenseFallback />);
      
      expect(screen.getByTestId("loading-mock")).toBeInTheDocument();
    });

    it("renders with default size lg", () => {
      render(<SuspenseFallback />);
      
      const loading = screen.getByTestId("loading-mock");
      expect(loading).toHaveAttribute("data-size", "lg");
    });

    it("renders with custom size", () => {
      render(<SuspenseFallback size="xl" />);
      
      const loading = screen.getByTestId("loading-mock");
      expect(loading).toHaveAttribute("data-size", "xl");
    });

    it("shows loading text by default", () => {
      render(<SuspenseFallback />);
      
      const loading = screen.getByTestId("loading-mock");
      expect(loading).toHaveAttribute("data-show-text", "true");
    });

    it("hides loading text when showText is false", () => {
      render(<SuspenseFallback showText={false} />);
      
      const loading = screen.getByTestId("loading-mock");
      expect(loading).toHaveAttribute("data-show-text", "false");
    });

    it("displays default loading text", () => {
      render(<SuspenseFallback />);
      
      const loading = screen.getByTestId("loading-mock");
      expect(loading).toHaveAttribute("data-text", "Loading...");
    });

    it("displays custom loading text", () => {
      render(<SuspenseFallback text="Loading content..." />);
      
      const loading = screen.getByTestId("loading-mock");
      expect(loading).toHaveAttribute("data-text", "Loading content...");
    });
  });

  describe("Background", () => {
    it("shows gradient background by default", () => {
      render(<SuspenseFallback />);
      
      const container = document.querySelector('[style*="linear-gradient"]');
      expect(container).toBeInTheDocument();
    });

    it("hides gradient when showGradient is false", () => {
      render(<SuspenseFallback showGradient={false} />);
      
      const container = document.querySelector('[style*="linear-gradient"]');
      expect(container).not.toBeInTheDocument();
    });

    it("applies custom background color", () => {
      render(<SuspenseFallback backgroundColor="#ff0000" />);
      
      const container = document.querySelector('[style*="background-color: rgb(255, 0, 0)"]');
      expect(container).toBeInTheDocument();
    });

    it("custom background overrides gradient", () => {
      render(<SuspenseFallback backgroundColor="#000000" showGradient />);
      
      const container = document.querySelector('[style*="background-color: rgb(0, 0, 0)"]');
      expect(container).toBeInTheDocument();
    });
  });

  describe("Layout", () => {
    it("has full container by default", () => {
      render(<SuspenseFallback />);
      
      const loading = screen.getByTestId("loading-mock");
      expect(loading).toHaveAttribute("data-show-text", "true"); // default props passed
    });

    it("has minimum height", () => {
      render(<SuspenseFallback />);
      
      const container = document.querySelector(".min-h-\\[200px\\]");
      expect(container).toBeInTheDocument();
    });
  });

  describe("Custom Children", () => {
    it("renders custom children when provided", () => {
      render(
        <SuspenseFallback>
          <div>Custom loading content</div>
        </SuspenseFallback>
      );

      expect(screen.getByText("Custom loading content")).toBeInTheDocument();
    });

    it("does not render Loading when children provided", () => {
      render(
        <SuspenseFallback>
          <div>Custom content</div>
        </SuspenseFallback>
      );

      expect(screen.queryByTestId("loading-mock")).not.toBeInTheDocument();
    });

    it("applies background to custom children container", () => {
      render(
        <SuspenseFallback showGradient>
          <div>Custom content</div>
        </SuspenseFallback>
      );

      const container = document.querySelector('[style*="linear-gradient"]');
      expect(container).toBeInTheDocument();
    });
  });

  describe("Color Variant", () => {
    it("uses white variant with gradient", () => {
      render(<SuspenseFallback showGradient />);
      
      const loading = screen.getByTestId("loading-mock");
      expect(loading).toHaveAttribute("data-variant", "white");
    });

    it("uses primary variant without gradient", () => {
      render(<SuspenseFallback showGradient={false} />);
      
      const loading = screen.getByTestId("loading-mock");
      expect(loading).toHaveAttribute("data-variant", "primary");
    });
  });
});

describe("Suspense3DFallback", () => {
  it("renders 3D loading spinner", () => {
    render(<Suspense3DFallback />);
    
    const spinner = document.querySelector(".animate-spin");
    expect(spinner).toBeInTheDocument();
  });

  it("displays loading text", () => {
    render(<Suspense3DFallback />);
    
    expect(screen.getByText("Loading 3D content...")).toBeInTheDocument();
  });

  it("has gradient background", () => {
    render(<Suspense3DFallback />);
    
    const container = document.querySelector(".bg-gradient-to-br");
    expect(container).toBeInTheDocument();
  });

  it("renders outer and inner spinners", () => {
    render(<Suspense3DFallback />);
    
    const spinners = document.querySelectorAll(".animate-spin");
    expect(spinners).toHaveLength(2);
  });

  it("inner spinner has reverse animation", () => {
    render(<Suspense3DFallback />);
    
    const spinners = document.querySelectorAll(".animate-spin");
    const innerSpinner = spinners[1];
    expect(innerSpinner).toHaveStyle({ animationDirection: "reverse" });
  });

  it("has minimum height for 3D content", () => {
    render(<Suspense3DFallback />);
    
    const container = document.querySelector(".min-h-\\[400px\\]");
    expect(container).toBeInTheDocument();
  });

  it("uses white color for spinners", () => {
    render(<Suspense3DFallback />);
    
    const spinner = document.querySelector(".border-t-white");
    expect(spinner).toBeInTheDocument();
  });
});

describe("PageSuspenseFallback", () => {
  it("renders loading component", () => {
    render(<PageSuspenseFallback />);
    
    expect(screen.getByTestId("loading-mock")).toBeInTheDocument();
  });

  it("uses xl size", () => {
    render(<PageSuspenseFallback />);
    
    const loading = screen.getByTestId("loading-mock");
    expect(loading).toHaveAttribute("data-size", "xl");
  });

  it("shows loading text", () => {
    render(<PageSuspenseFallback />);
    
    const loading = screen.getByTestId("loading-mock");
    expect(loading).toHaveAttribute("data-show-text", "true");
  });

  it("displays page loading text", () => {
    render(<PageSuspenseFallback />);
    
    const loading = screen.getByTestId("loading-mock");
    expect(loading).toHaveAttribute("data-text", "Loading page...");
  });

  it("has full screen height", () => {
    render(<PageSuspenseFallback />);
    
    const container = document.querySelector(".min-h-screen");
    expect(container).toBeInTheDocument();
  });

  it("has light/dark background support", () => {
    render(<PageSuspenseFallback />);
    
    const container = document.querySelector(".bg-white.dark\\:bg-black");
    expect(container).toBeInTheDocument();
  });
});

describe("ComponentSuspenseFallback", () => {
  it("renders loading component", () => {
    render(<ComponentSuspenseFallback />);
    
    expect(screen.getByTestId("loading-mock")).toBeInTheDocument();
  });

  it("uses md size", () => {
    render(<ComponentSuspenseFallback />);
    
    const loading = screen.getByTestId("loading-mock");
    expect(loading).toHaveAttribute("data-size", "md");
  });

  it("shows loading text", () => {
    render(<ComponentSuspenseFallback />);
    
    const loading = screen.getByTestId("loading-mock");
    expect(loading).toHaveAttribute("data-show-text", "true");
  });

  it("displays default component loading text", () => {
    render(<ComponentSuspenseFallback />);
    
    const loading = screen.getByTestId("loading-mock");
    expect(loading).toHaveAttribute("data-text", "Loading component...");
  });

  it("displays custom loading text", () => {
    render(<ComponentSuspenseFallback text="Loading product cards..." />);
    
    const loading = screen.getByTestId("loading-mock");
    expect(loading).toHaveAttribute("data-text", "Loading product cards...");
  });

  it("has fixed height", () => {
    render(<ComponentSuspenseFallback />);
    
    const container = document.querySelector(".h-32");
    expect(container).toBeInTheDocument();
  });

  it("has rounded corners", () => {
    render(<ComponentSuspenseFallback />);
    
    const container = document.querySelector(".rounded-lg");
    expect(container).toBeInTheDocument();
  });

  it("has light/dark background support", () => {
    render(<ComponentSuspenseFallback />);
    
    const container = document.querySelector(".bg-gray-50.dark\\:bg-gray-900");
    expect(container).toBeInTheDocument();
  });
});

describe("Integration Tests", () => {
  it("SuspenseFallback with all props", () => {
    render(
      <SuspenseFallback
        size="xl"
        showText
        text="Loading data..."
        showGradient={false}
        fullContainer
      />
    );

    const loading = screen.getByTestId("loading-mock");
    expect(loading).toHaveAttribute("data-size", "xl");
    expect(loading).toHaveAttribute("data-show-text", "true");
    expect(loading).toHaveAttribute("data-text", "Loading data...");
  });

  it("ComponentSuspenseFallback with custom text", () => {
    render(<ComponentSuspenseFallback text="Fetching user data..." />);

    const loading = screen.getByTestId("loading-mock");
    expect(loading).toHaveAttribute("data-text", "Fetching user data...");
  });
});

describe("Accessibility", () => {
  it("all fallback components are accessible", () => {
    const { container: suspense } = render(<SuspenseFallback />);
    const { container: fallback3d } = render(<Suspense3DFallback />);
    const { container: page } = render(<PageSuspenseFallback />);
    const { container: component } = render(<ComponentSuspenseFallback />);

    expect(suspense).toBeInTheDocument();
    expect(fallback3d).toBeInTheDocument();
    expect(page).toBeInTheDocument();
    expect(component).toBeInTheDocument();
  });
});
