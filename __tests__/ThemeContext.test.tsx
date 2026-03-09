import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ThemeProvider, useTheme } from "@/contexts/ThemeContext";

// Test component to access theme context
function TestComponent() {
  const { theme, toggleTheme, setTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme-value">{theme}</span>
      <button onClick={toggleTheme} data-testid="toggle-button">
        Toggle
      </button>
      <button onClick={() => setTheme("dark")} data-testid="set-dark">
        Set Dark
      </button>
      <button onClick={() => setTheme("light")} data-testid="set-light">
        Set Light
      </button>
    </div>
  );
}

describe("ThemeProvider", () => {
  const localStorageMock = {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
    clear: vi.fn(),
  };

  beforeEach(() => {
    // Mock localStorage
    Object.defineProperty(window, "localStorage", {
      value: localStorageMock,
    });
    
    // Reset mocks
    localStorageMock.getItem.mockReset();
    localStorageMock.setItem.mockReset();
    
    // Clear document class
    document.documentElement.classList.remove("dark", "light");
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("should provide theme context to children", () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId("theme-value")).toBeInTheDocument();
  });

  it("should initialize with default theme when no saved theme", async () => {
    localStorageMock.getItem.mockReturnValue(null);
    
    render(
      <ThemeProvider defaultTheme="light">
        <TestComponent />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("theme-value").textContent).toBe("light");
    });
  });

  it("should load theme from localStorage", async () => {
    localStorageMock.getItem.mockReturnValue("dark");
    
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("theme-value").textContent).toBe("dark");
    });
  });

  it("should toggle theme from light to dark", async () => {
    localStorageMock.getItem.mockReturnValue("light");
    
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("theme-value").textContent).toBe("light");
    });

    const toggleButton = screen.getByTestId("toggle-button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByTestId("theme-value").textContent).toBe("dark");
    });
  });

  it("should toggle theme from dark to light", async () => {
    localStorageMock.getItem.mockReturnValue("dark");
    
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("theme-value").textContent).toBe("dark");
    });

    const toggleButton = screen.getByTestId("toggle-button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(screen.getByTestId("theme-value").textContent).toBe("light");
    });
  });

  it("should set theme explicitly", async () => {
    localStorageMock.getItem.mockReturnValue("light");
    
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("theme-value").textContent).toBe("light");
    });

    const setDarkButton = screen.getByTestId("set-dark");
    fireEvent.click(setDarkButton);

    await waitFor(() => {
      expect(screen.getByTestId("theme-value").textContent).toBe("dark");
    });
  });

  it("should add dark class to document when theme is dark", async () => {
    localStorageMock.getItem.mockReturnValue("dark");
    
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(document.documentElement.classList.contains("dark")).toBe(true);
    });
  });

  it("should remove dark class from document when theme is light", async () => {
    localStorageMock.getItem.mockReturnValue("light");
    document.documentElement.classList.add("dark");
    
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(document.documentElement.classList.contains("dark")).toBe(false);
    });
  });

  it("should save theme to localStorage", async () => {
    localStorageMock.getItem.mockReturnValue("light");
    
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("theme-value").textContent).toBe("light");
    });

    const toggleButton = screen.getByTestId("toggle-button");
    fireEvent.click(toggleButton);

    await waitFor(() => {
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        "brand-website-theme",
        "dark"
      );
    });
  });

  it("should throw error when useTheme is used outside ThemeProvider", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    
    expect(() => {
      render(<TestComponent />);
    }).toThrow("useTheme must be used within a ThemeProvider");
    
    consoleError.mockRestore();
  });
});
