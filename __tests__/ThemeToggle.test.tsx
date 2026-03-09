import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ThemeToggle from "@/components/ThemeToggle";
import { ThemeProvider } from "@/contexts/ThemeContext";

describe("ThemeToggle", () => {
  const localStorageMock = {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
    clear: vi.fn(),
  };

  beforeEach(() => {
    Object.defineProperty(window, "localStorage", {
      value: localStorageMock,
    });
    
    localStorageMock.getItem.mockReset();
    localStorageMock.setItem.mockReset();
    document.documentElement.classList.remove("dark", "light");
  });

  it("should render theme toggle button", async () => {
    localStorageMock.getItem.mockReturnValue("light");
    
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    await waitFor(() => {
      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
    });
  });

  it("should show moon icon in light mode", async () => {
    localStorageMock.getItem.mockReturnValue("light");
    
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    await waitFor(() => {
      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-label", "Switch to dark mode");
    });
  });

  it("should show sun icon in dark mode", async () => {
    localStorageMock.getItem.mockReturnValue("dark");
    
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    await waitFor(() => {
      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-label", "Switch to light mode");
    });
  });

  it("should toggle theme when clicked", async () => {
    localStorageMock.getItem.mockReturnValue("light");
    
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(screen.getByRole("button")).toHaveAttribute("aria-label", "Switch to dark mode");
    });

    const button = screen.getByRole("button");
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByRole("button")).toHaveAttribute("aria-label", "Switch to light mode");
    });
  });

  it("should have correct title attribute", async () => {
    localStorageMock.getItem.mockReturnValue("light");
    
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    await waitFor(() => {
      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("title", "Switch to dark mode");
    });
  });

  it("should update document class when toggled", async () => {
    localStorageMock.getItem.mockReturnValue("light");
    
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>
    );

    await waitFor(() => {
      expect(document.documentElement.classList.contains("dark")).toBe(false);
    });

    const button = screen.getByRole("button");
    fireEvent.click(button);

    await waitFor(() => {
      expect(document.documentElement.classList.contains("dark")).toBe(true);
    });
  });
});
