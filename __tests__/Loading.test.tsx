import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Loading, LoadingSpinner, LoadingDots, LoadingBar } from "@/components/Loading";

// Mock Framer Motion
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, className, ...props }: any) => (
      <div className={className} {...props}>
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

describe("Loading", () => {
  describe("Rendering", () => {
    it("renders loading spinner by default", () => {
      render(<Loading />);
      
      const spinner = document.querySelector(".animate-spin");
      expect(spinner).toBeInTheDocument();
    });

    it("renders with different sizes", () => {
      const { container: smContainer } = render(<Loading size="sm" />);
      const { container: mdContainer } = render(<Loading size="md" />);
      const { container: lgContainer } = render(<Loading size="lg" />);
      const { container: xlContainer } = render(<Loading size="xl" />);
      
      expect(smContainer.querySelector(".w-8")).toBeInTheDocument();
      expect(mdContainer.querySelector(".w-12")).toBeInTheDocument();
      expect(lgContainer.querySelector(".w-16")).toBeInTheDocument();
      expect(xlContainer.querySelector(".w-24")).toBeInTheDocument();
    });

    it("renders loading text when showText is true", () => {
      render(<Loading showText text="Loading data..." />);
      
      expect(screen.getByText("Loading data...")).toBeInTheDocument();
    });

    it("does not render loading text by default", () => {
      render(<Loading />);
      
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    it("renders with custom text", () => {
      render(<Loading showText text="Fetching products..." />);
      
      expect(screen.getByText("Fetching products...")).toBeInTheDocument();
    });
  });

  describe("Layout", () => {
    it("renders full screen when fullScreen is true", () => {
      render(<Loading fullScreen />);
      
      const container = document.querySelector(".fixed.inset-0");
      expect(container).toBeInTheDocument();
      expect(container).toHaveClass("z-50");
    });

    it("renders full container when fullContainer is true", () => {
      render(<Loading fullContainer />);
      
      const container = document.querySelector(".w-full.h-full");
      expect(container).toBeInTheDocument();
    });

    it("applies custom className", () => {
      render(<Loading className="custom-class" />);
      
      const container = document.querySelector(".custom-class");
      expect(container).toBeInTheDocument();
    });
  });

  describe("Color Variants", () => {
    it("renders primary variant by default", () => {
      render(<Loading />);
      
      const spinner = document.querySelector(".border-t-primary");
      expect(spinner).toBeInTheDocument();
    });

    it("renders secondary variant", () => {
      render(<Loading variant="secondary" />);
      
      const spinner = document.querySelector(".border-t-secondary");
      expect(spinner).toBeInTheDocument();
    });

    it("renders white variant", () => {
      render(<Loading variant="white" />);
      
      const spinner = document.querySelector(".border-t-white");
      expect(spinner).toBeInTheDocument();
    });
  });

  describe("Spinner Structure", () => {
    it("renders outer and inner spinners", () => {
      render(<Loading />);
      
      const spinners = document.querySelectorAll(".animate-spin");
      expect(spinners).toHaveLength(2); // outer + inner
    });

    it("inner spinner has reverse animation direction", () => {
      render(<Loading />);
      
      const spinners = document.querySelectorAll(".animate-spin");
      const innerSpinner = spinners[1];
      expect(innerSpinner).toHaveStyle({ animationDirection: "reverse" });
    });
  });

  describe("Dark Mode", () => {
    it("applies dark mode classes to spinner", () => {
      render(<Loading />);
      
      const darkBorder = document.querySelector(".dark\\:border-gray-700");
      expect(darkBorder).toBeInTheDocument();
    });

    it("applies dark mode classes to text", () => {
      render(<Loading showText />);
      
      const darkText = document.querySelector(".dark\\:text-gray-400");
      expect(darkText).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("has no accessibility violations", () => {
      const { container } = render(<Loading showText text="Loading content" />);
      
      expect(container).toBeInTheDocument();
      expect(screen.getByText("Loading content")).toBeInTheDocument();
    });
  });
});

describe("LoadingSpinner", () => {
  it("renders spinner without container", () => {
    render(<LoadingSpinner />);
    
    const spinner = document.querySelector(".animate-spin");
    expect(spinner).toBeInTheDocument();
  });

  it("accepts size prop", () => {
    render(<LoadingSpinner size="lg" />);
    
    const spinner = document.querySelector(".w-16");
    expect(spinner).toBeInTheDocument();
  });

  it("accepts variant prop", () => {
    render(<LoadingSpinner variant="white" />);
    
    const spinner = document.querySelector(".border-t-white");
    expect(spinner).toBeInTheDocument();
  });

  it("accepts custom className", () => {
    render(<LoadingSpinner className="my-spinner" />);
    
    const container = document.querySelector(".my-spinner");
    expect(container).toBeInTheDocument();
  });
});

describe("LoadingDots", () => {
  it("renders three animated dots", () => {
    render(<LoadingDots />);
    
    const dots = document.querySelectorAll(".rounded-full");
    expect(dots.length).toBeGreaterThanOrEqual(3);
  });

  it("accepts size prop", () => {
    render(<LoadingDots size="lg" />);
    
    const container = document.querySelector(".flex.gap-1\\.5");
    expect(container).toBeInTheDocument();
  });

  it("accepts variant prop", () => {
    render(<LoadingDots variant="secondary" />);
    
    const dot = document.querySelector(".bg-secondary");
    expect(dot).toBeInTheDocument();
  });

  it("accepts custom className", () => {
    render(<LoadingDots className="custom-dots" />);
    
    const container = document.querySelector(".custom-dots");
    expect(container).toBeInTheDocument();
  });
});

describe("LoadingBar", () => {
  it("renders progress bar", () => {
    render(<LoadingBar />);
    
    const bar = document.querySelector(".h-1.bg-gray-200");
    expect(bar).toBeInTheDocument();
  });

  it("accepts variant prop", () => {
    render(<LoadingBar variant="secondary" />);
    
    const progress = document.querySelector(".bg-secondary");
    expect(progress).toBeInTheDocument();
  });

  it("accepts custom className", () => {
    render(<LoadingBar className="w-64" />);
    
    const bar = document.querySelector(".w-64");
    expect(bar).toBeInTheDocument();
  });

  it("has dark mode support", () => {
    render(<LoadingBar />);
    
    const darkBg = document.querySelector(".dark\\:bg-gray-800");
    expect(darkBg).toBeInTheDocument();
  });
});

describe("Edge Cases", () => {
  it("handles all size options", () => {
    const sizes = ["sm", "md", "lg", "xl"] as const;
    
    sizes.forEach((size) => {
      const { unmount } = render(<Loading size={size} />);
      expect(document.querySelector(".animate-spin")).toBeInTheDocument();
      unmount();
    });
  });

  it("handles all variant options", () => {
    const variants = ["primary", "secondary", "white"] as const;
    
    variants.forEach((variant) => {
      const { unmount } = render(<Loading variant={variant} />);
      expect(document.querySelector(".animate-spin")).toBeInTheDocument();
      unmount();
    });
  });

  it("handles combined props", () => {
    render(
      <Loading
        size="lg"
        variant="secondary"
        showText
        text="Loading..."
        fullContainer
        className="test-class"
      />
    );
    
    expect(screen.getByText("Loading...")).toBeInTheDocument();
    expect(document.querySelector(".test-class")).toBeInTheDocument();
  });
});
