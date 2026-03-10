import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ErrorBoundary, ErrorFallback, Error3DFallback } from "@/components/ErrorBoundary";

// Mock Framer Motion
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, className, onClick, ...props }: any) => (
      <div className={className} onClick={onClick} {...props}>
        {children}
      </div>
    ),
    button: ({ children, className, onClick, ...props }: any) => (
      <button className={className} onClick={onClick} {...props}>
        {children}
      </button>
    ),
  },
}));

// Component that throws error
function ThrowError({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error("Test error");
  }
  return <div>No error</div>;
}

describe("ErrorBoundary", () => {
  // Suppress console.error for cleaner test output
  const originalError = console.error;
  beforeAll(() => {
    console.error = vi.fn();
  });
  afterAll(() => {
    console.error = originalError;
  });

  describe("Normal Rendering", () => {
    it("renders children when no error", () => {
      render(
        <ErrorBoundary>
          <div>Test content</div>
        </ErrorBoundary>
      );

      expect(screen.getByText("Test content")).toBeInTheDocument();
    });

    it("renders multiple children", () => {
      render(
        <ErrorBoundary>
          <div>Child 1</div>
          <div>Child 2</div>
        </ErrorBoundary>
      );

      expect(screen.getByText("Child 1")).toBeInTheDocument();
      expect(screen.getByText("Child 2")).toBeInTheDocument();
    });
  });

  describe("Error Handling", () => {
    it("catches errors and displays fallback", () => {
      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText("Something went wrong")).toBeInTheDocument();
    });

    it("displays error message in fallback", () => {
      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText("Test error")).toBeInTheDocument();
    });

    it("displays custom error message when provided", () => {
      render(
        <ErrorBoundary customMessage="Custom error message">
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText("Custom error message")).toBeInTheDocument();
    });

    it("displays retry button by default", () => {
      render(
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText("Try Again")).toBeInTheDocument();
    });

    it("hides retry button when showRetry is false", () => {
      render(
        <ErrorBoundary showRetry={false}>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.queryByText("Try Again")).not.toBeInTheDocument();
    });

    it("displays custom retry text", () => {
      render(
        <ErrorBoundary retryText="Retry Now">
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText("Retry Now")).toBeInTheDocument();
    });
  });

  describe("Retry Functionality", () => {
    it("calls onRetry callback when retry clicked", () => {
      const onRetry = vi.fn();

      render(
        <ErrorBoundary onRetry={onRetry}>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      fireEvent.click(screen.getByText("Try Again"));

      expect(onRetry).toHaveBeenCalled();
    });
  });

  describe("Error Callbacks", () => {
    it("calls onError callback when error occurs", () => {
      const onError = vi.fn();

      render(
        <ErrorBoundary onError={onError}>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(onError).toHaveBeenCalled();
      expect(onError).toHaveBeenCalledWith(
        expect.any(Error),
        expect.objectContaining({ componentStack: expect.any(String) })
      );
    });
  });

  describe("Custom Fallback", () => {
    it("renders custom fallback when provided", () => {
      render(
        <ErrorBoundary fallback={<div>Custom fallback</div>}>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText("Custom fallback")).toBeInTheDocument();
    });
  });

  describe("3D Variant", () => {
    it("renders 3D fallback for 3d variant", () => {
      render(
        <ErrorBoundary variant="3d">
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText("3D Rendering Error")).toBeInTheDocument();
    });

    it("displays reload button in 3D fallback", () => {
      render(
        <ErrorBoundary variant="3d">
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByText("Reload 3D View")).toBeInTheDocument();
    });
  });
});

describe("ErrorFallback", () => {
  it("renders error icon", () => {
    render(
      <ErrorFallback
        error={new Error("Test error")}
        resetErrorBoundary={() => {}}
      />
    );

    const icon = document.querySelector("svg");
    expect(icon).toBeInTheDocument();
  });

  it("displays error message", () => {
    render(
      <ErrorFallback
        error={new Error("Test error message")}
        resetErrorBoundary={() => {}}
      />
    );

    expect(screen.getByText("Test error message")).toBeInTheDocument();
  });

  it("displays custom message when provided", () => {
    render(
      <ErrorFallback
        error={new Error("Original error")}
        resetErrorBoundary={() => {}}
        customMessage="Custom message"
      />
    );

    expect(screen.getByText("Custom message")).toBeInTheDocument();
  });

  it("displays retry button by default", () => {
    render(
      <ErrorFallback
        error={new Error("Test error")}
        resetErrorBoundary={() => {}}
      />
    );

    expect(screen.getByText("Try Again")).toBeInTheDocument();
  });

  it("hides retry button when showRetry is false", () => {
    render(
      <ErrorFallback
        error={new Error("Test error")}
        resetErrorBoundary={() => {}}
        showRetry={false}
      />
    );

    expect(screen.queryByText("Try Again")).not.toBeInTheDocument();
  });

  it("displays custom retry text", () => {
    render(
      <ErrorFallback
        error={new Error("Test error")}
        resetErrorBoundary={() => {}}
        retryText="Retry"
      />
    );

    expect(screen.getByText("Retry")).toBeInTheDocument();
  });

  it("calls resetErrorBoundary when retry clicked", () => {
    const resetErrorBoundary = vi.fn();

    render(
      <ErrorFallback
        error={new Error("Test error")}
        resetErrorBoundary={resetErrorBoundary}
      />
    );

    fireEvent.click(screen.getByText("Try Again"));

    expect(resetErrorBoundary).toHaveBeenCalled();
  });

  it("has dark mode support", () => {
    render(
      <ErrorFallback
        error={new Error("Test error")}
        resetErrorBoundary={() => {}}
      />
    );

    const darkText = document.querySelector(".dark\\:text-white");
    expect(darkText).toBeInTheDocument();
  });

  it("has accessible focus states", () => {
    render(
      <ErrorFallback
        error={new Error("Test error")}
        resetErrorBoundary={() => {}}
      />
    );

    const button = screen.getByText("Try Again");
    expect(button).toHaveClass("focus-visible:ring-2");
  });
});

describe("Error3DFallback", () => {
  it("renders 3D error icon", () => {
    render(
      <Error3DFallback
        error={new Error("3D error")}
        resetErrorBoundary={() => {}}
      />
    );

    const icon = document.querySelector("svg");
    expect(icon).toBeInTheDocument();
  });

  it("displays 3D error title", () => {
    render(
      <Error3DFallback
        error={new Error("3D error")}
        resetErrorBoundary={() => {}}
      />
    );

    expect(screen.getByText("3D Rendering Error")).toBeInTheDocument();
  });

  it("displays error message", () => {
    render(
      <Error3DFallback
        error={new Error("WebGL not supported")}
        resetErrorBoundary={() => {}}
      />
    );

    expect(screen.getByText("WebGL not supported")).toBeInTheDocument();
  });

  it("displays default message when error has no message", () => {
    render(
      <Error3DFallback
        error={new Error()}
        resetErrorBoundary={() => {}}
      />
    );

    expect(
      screen.getByText(/Failed to load 3D content/)
    ).toBeInTheDocument();
  });

  it("displays reload button", () => {
    render(
      <Error3DFallback
        error={new Error("3D error")}
        resetErrorBoundary={() => {}}
      />
    );

    expect(screen.getByText("Reload 3D View")).toBeInTheDocument();
  });

  it("calls resetErrorBoundary when reload clicked", () => {
    const resetErrorBoundary = vi.fn();

    render(
      <Error3DFallback
        error={new Error("3D error")}
        resetErrorBoundary={resetErrorBoundary}
      />
    );

    fireEvent.click(screen.getByText("Reload 3D View"));

    expect(resetErrorBoundary).toHaveBeenCalled();
  });

  it("has gradient background", () => {
    render(
      <Error3DFallback
        error={new Error("3D error")}
        resetErrorBoundary={() => {}}
      />
    );

    const container = document.querySelector(".bg-gradient-to-br");
    expect(container).toBeInTheDocument();
  });
});

describe("Edge Cases", () => {
  it("handles error without message", () => {
    render(
      <ErrorBoundary>
        <ThrowError shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("handles nested error boundaries", () => {
    render(
      <ErrorBoundary>
        <div>Outer content</div>
        <ErrorBoundary>
          <ThrowError shouldThrow={true} />
        </ErrorBoundary>
      </ErrorBoundary>
    );

    expect(screen.getByText("Outer content")).toBeInTheDocument();
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });
});
