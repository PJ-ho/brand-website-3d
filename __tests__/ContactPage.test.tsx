/**
 * Tests for Contact page and ContactForm component
 * 
 * Covers: rendering, validation, submission, loading states, error handling, accessibility
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm, ContactFormData } from "@/components/ContactForm";
import ContactPage from "@/app/contact/page";

// Mock Framer Motion
vi.mock("framer-motion", () => ({
  motion: {
    form: ({ children, onSubmit, className, ...props }: any) => (
      <form onSubmit={onSubmit} className={className} {...props}>
        {children}
      </form>
    ),
    div: ({ children, className, variants, ...props }: any) => (
      <div className={className} {...props}>
        {children}
      </div>
    ),
    button: ({ children, onClick, disabled, className, type, ...props }: any) => (
      <button onClick={onClick} disabled={disabled} className={className} type={type} {...props}>
        {children}
      </button>
    ),
    p: ({ children, className, ...props }: any) => (
      <p className={className} {...props}>
        {children}
      </p>
    ),
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

// Mock PageTransition component
vi.mock("@/components/PageTransition", () => ({
  default: ({ children }: any) => <div data-testid="page-transition">{children}</div>,
}));

describe("ContactForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Rendering", () => {
    it("renders form with all required fields", () => {
      render(<ContactForm />);

      expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /send message/i })).toBeInTheDocument();
    });

    it("renders required field indicators", () => {
      render(<ContactForm />);

      const requiredIndicators = screen.getAllByText("*");
      expect(requiredIndicators).toHaveLength(3); // name, email, message
    });

    it("renders input placeholders", () => {
      render(<ContactForm />);

      expect(screen.getByPlaceholderText(/your name/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/your@email.com/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/your message/i)).toBeInTheDocument();
    });

    it("applies custom className prop", () => {
      const { container } = render(<ContactForm className="custom-class" />);

      expect(container.querySelector("form")).toHaveClass("custom-class");
    });

    it("renders textarea with correct rows", () => {
      render(<ContactForm />);

      const textarea = screen.getByLabelText(/message/i);
      expect(textarea).toHaveAttribute("rows", "6");
    });
  });

  describe("Form Validation", () => {
    it("shows error when name is empty", async () => {
      render(<ContactForm />);

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/name is required/i)).toBeInTheDocument();
      });
    });

    it("shows error when name is too short", async () => {
      render(<ContactForm />);

      const nameInput = screen.getByLabelText(/name/i);
      await userEvent.type(nameInput, "A");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/name must be at least 2 characters/i)).toBeInTheDocument();
      });
    });

    it("shows error when email is empty", async () => {
      render(<ContactForm />);

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/email is required/i)).toBeInTheDocument();
      });
    });

    it("shows error for invalid email format", async () => {
      const { container } = render(<ContactForm />);

      // Fill in other required fields first
      const nameInput = screen.getByLabelText(/name/i);
      const emailInput = screen.getByLabelText(/email/i);
      const messageInput = screen.getByLabelText(/message/i);

      await userEvent.type(nameInput, "John Doe");
      await userEvent.type(emailInput, "notanemail");
      await userEvent.type(messageInput, "This is a valid message.");

      // Submit the form
      const form = container.querySelector("form");
      fireEvent.submit(form!);

      await waitFor(() => {
        expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
      });
    });

    it("shows error when message is empty", async () => {
      render(<ContactForm />);

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/message is required/i)).toBeInTheDocument();
      });
    });

    it("shows error when message is too short", async () => {
      render(<ContactForm />);

      const messageInput = screen.getByLabelText(/message/i);
      await userEvent.type(messageInput, "Short");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/message must be at least 10 characters/i)).toBeInTheDocument();
      });
    });

    it("shows multiple validation errors at once", async () => {
      render(<ContactForm />);

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/name is required/i)).toBeInTheDocument();
        expect(screen.getByText(/email is required/i)).toBeInTheDocument();
        expect(screen.getByText(/message is required/i)).toBeInTheDocument();
      });
    });

    it("clears error when user starts typing in field", async () => {
      render(<ContactForm />);

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/name is required/i)).toBeInTheDocument();
      });

      const nameInput = screen.getByLabelText(/name/i);
      await userEvent.type(nameInput, "John");

      await waitFor(() => {
        expect(screen.queryByText(/name is required/i)).not.toBeInTheDocument();
      });
    });

    it("applies error styling to invalid fields", async () => {
      render(<ContactForm />);

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        const nameInput = screen.getByLabelText(/name/i);
        expect(nameInput).toHaveClass("border-red-500");
      });
    });

    it("sets aria-invalid on fields with errors", async () => {
      render(<ContactForm />);

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        const nameInput = screen.getByLabelText(/name/i);
        expect(nameInput).toHaveAttribute("aria-invalid", "true");
      });
    });
  });

  describe("Form Submission", () => {
    it("calls onSubmit with form data when valid", async () => {
      const mockSubmit = vi.fn().mockResolvedValue(undefined);
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockSubmit).toHaveBeenCalledWith({
          name: "John Doe",
          email: "john@example.com",
          message: "This is a test message.",
        });
      });
    });

    it("shows loading state during submission", async () => {
      const mockSubmit = vi.fn().mockImplementation(
        () => new Promise((resolve) => setTimeout(resolve, 1000))
      );
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/sending/i)).toBeInTheDocument();
      });
    });

    it("disables inputs during submission", async () => {
      const mockSubmit = vi.fn().mockImplementation(
        () => new Promise((resolve) => setTimeout(resolve, 1000))
      );
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByLabelText(/name/i)).toBeDisabled();
        expect(screen.getByLabelText(/email/i)).toBeDisabled();
        expect(screen.getByLabelText(/message/i)).toBeDisabled();
      });
    });

    it("shows success message after successful submission", async () => {
      const mockSubmit = vi.fn().mockResolvedValue(undefined);
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/message sent successfully/i)).toBeInTheDocument();
      });
    });

    it("resets form after successful submission", async () => {
      const mockSubmit = vi.fn().mockResolvedValue(undefined);
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByLabelText(/name/i)).toHaveValue("");
        expect(screen.getByLabelText(/email/i)).toHaveValue("");
        expect(screen.getByLabelText(/message/i)).toHaveValue("");
      });
    });

    it("shows error message when submission fails", async () => {
      const mockSubmit = vi.fn().mockRejectedValue(new Error("Network error"));
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
      });
    });

    it("shows 'Send Another' button after success", async () => {
      const mockSubmit = vi.fn().mockResolvedValue(undefined);
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByRole("button", { name: /send another/i })).toBeInTheDocument();
      });
    });

    it("resets form when 'Send Another' is clicked", async () => {
      const mockSubmit = vi.fn().mockResolvedValue(undefined);
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByRole("button", { name: /send another/i })).toBeInTheDocument();
      });

      const resetButton = screen.getByRole("button", { name: /send another/i });
      fireEvent.click(resetButton);

      await waitFor(() => {
        expect(screen.queryByText(/message sent successfully/i)).not.toBeInTheDocument();
        expect(screen.getByRole("button", { name: /send message/i })).toBeInTheDocument();
      });
    });

    it("simulates API call when no onSubmit provided", async () => {
      render(<ContactForm />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(
        () => {
          expect(screen.getByText(/message sent successfully/i)).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });
  });

  describe("Loading State", () => {
    it("shows spinner icon during loading", async () => {
      const mockSubmit = vi.fn().mockImplementation(
        () => new Promise((resolve) => setTimeout(resolve, 1000))
      );
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        const spinner = document.querySelector(".animate-spin");
        expect(spinner).toBeInTheDocument();
      });
    });

    it("disables submit button during loading", async () => {
      const mockSubmit = vi.fn().mockImplementation(
        () => new Promise((resolve) => setTimeout(resolve, 1000))
      );
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(submitButton).toBeDisabled();
      });
    });

    it("applies disabled styling to button during loading", async () => {
      const mockSubmit = vi.fn().mockImplementation(
        () => new Promise((resolve) => setTimeout(resolve, 1000))
      );
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(submitButton).toHaveClass("disabled:opacity-50");
      });
    });
  });

  describe("Accessibility", () => {
    it("associates error messages with fields using aria-describedby", async () => {
      render(<ContactForm />);

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        const nameInput = screen.getByLabelText(/name/i);
        expect(nameInput).toHaveAttribute("aria-describedby", "name-error");
      });
    });

    it("renders error messages with role='alert'", async () => {
      render(<ContactForm />);

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        const errorMessage = screen.getByText(/name is required/i);
        const container = errorMessage.closest('[role="alert"]');
        expect(container).toBeInTheDocument();
      });
    });

    it("renders success message with role='status'", async () => {
      const mockSubmit = vi.fn().mockResolvedValue(undefined);
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        const successContainer = screen.getByText(/message sent successfully/i).closest('[role="status"]');
        expect(successContainer).toBeInTheDocument();
      });
    });

    it("renders error alert with role='alert'", async () => {
      const mockSubmit = vi.fn().mockRejectedValue(new Error("Network error"));
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        const errorContainer = screen.getByText(/something went wrong/i).closest('[role="alert"]');
        expect(errorContainer).toBeInTheDocument();
      });
    });

    it("labels all form fields correctly", () => {
      render(<ContactForm />);

      expect(screen.getByLabelText(/name \*/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/email \*/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/message \*/i)).toBeInTheDocument();
    });
  });

  describe("Input Handling", () => {
    it("updates name field value on change", async () => {
      render(<ContactForm />);

      const nameInput = screen.getByLabelText(/name/i);
      await userEvent.type(nameInput, "John Doe");

      expect(nameInput).toHaveValue("John Doe");
    });

    it("updates email field value on change", async () => {
      render(<ContactForm />);

      const emailInput = screen.getByLabelText(/email/i);
      await userEvent.type(emailInput, "john@example.com");

      expect(emailInput).toHaveValue("john@example.com");
    });

    it("updates message field value on change", async () => {
      render(<ContactForm />);

      const messageInput = screen.getByLabelText(/message/i);
      await userEvent.type(messageInput, "Test message content");

      expect(messageInput).toHaveValue("Test message content");
    });

    it("accepts valid email formats", async () => {
      const mockSubmit = vi.fn().mockResolvedValue(undefined);
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "user+test@example.co.uk");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a valid message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockSubmit).toHaveBeenCalled();
      });
    });
  });

  describe("Styling", () => {
    it("applies dark mode classes to form fields", () => {
      render(<ContactForm />);

      const nameInput = screen.getByLabelText(/name/i);
      expect(nameInput).toHaveClass("dark:bg-gray-800");
      expect(nameInput).toHaveClass("dark:text-gray-100");
    });

    it("applies focus ring styling", () => {
      render(<ContactForm />);

      const nameInput = screen.getByLabelText(/name/i);
      expect(nameInput).toHaveClass("focus:ring-2");
      expect(nameInput).toHaveClass("focus:ring-primary");
    });

    it("applies responsive button layout", async () => {
      const mockSubmit = vi.fn().mockResolvedValue(undefined);
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        const sendAnotherButton = screen.getByRole("button", { name: /send another/i });
        expect(sendAnotherButton).toBeInTheDocument();
      });
    });

    it("shows success message with green styling", async () => {
      const mockSubmit = vi.fn().mockResolvedValue(undefined);
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        const successMessage = screen.getByText(/message sent successfully/i);
        const container = successMessage.closest(".bg-green-50");
        expect(container).toBeInTheDocument();
      });
    });

    it("shows error message with red styling", async () => {
      const mockSubmit = vi.fn().mockRejectedValue(new Error("Network error"));
      render(<ContactForm onSubmit={mockSubmit} />);

      await userEvent.type(screen.getByLabelText(/name/i), "John Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "john@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "This is a test message.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        const errorMessage = screen.getByText(/something went wrong/i);
        const container = errorMessage.closest(".bg-red-50");
        expect(container).toBeInTheDocument();
      });
    });
  });
});

describe("ContactPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Rendering", () => {
    it("renders PageTransition component", () => {
      render(<ContactPage />);

      expect(screen.getByTestId("page-transition")).toBeInTheDocument();
    });

    it("renders page title", () => {
      render(<ContactPage />);

      expect(screen.getByRole("heading", { name: /get in touch/i })).toBeInTheDocument();
    });

    it("renders page description", () => {
      render(<ContactPage />);

      expect(
        screen.getByText(/have a question or want to work together/i)
      ).toBeInTheDocument();
    });

    it("renders ContactForm component", () => {
      render(<ContactPage />);

      expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
    });

    it("renders contact information cards", () => {
      render(<ContactPage />);

      expect(screen.getByText(/hello@brand.com/i)).toBeInTheDocument();
      expect(screen.getByText(/\+1 \(555\) 123-4567/i)).toBeInTheDocument();
      expect(screen.getByText(/san francisco, ca/i)).toBeInTheDocument();
    });

    it("renders contact card titles", () => {
      render(<ContactPage />);

      const emailHeadings = screen.getAllByRole("heading", { level: 3 }).filter(h => h.textContent === "Email");
      const phoneHeadings = screen.getAllByRole("heading", { level: 3 }).filter(h => h.textContent === "Phone");
      const locationHeadings = screen.getAllByRole("heading", { level: 3 }).filter(h => h.textContent === "Location");

      expect(emailHeadings.length).toBeGreaterThan(0);
      expect(phoneHeadings.length).toBeGreaterThan(0);
      expect(locationHeadings.length).toBeGreaterThan(0);
    });

    it("renders contact card icons", () => {
      const { container } = render(<ContactPage />);

      const icons = container.querySelectorAll("svg");
      expect(icons.length).toBeGreaterThan(0);
    });

    it("renders additional info text", () => {
      render(<ContactPage />);

      expect(
        screen.getByText(/we typically respond within 24-48 hours/i)
      ).toBeInTheDocument();
    });
  });

  describe("Layout Structure", () => {
    it("has main element with proper styling", () => {
      const { container } = render(<ContactPage />);

      const main = container.querySelector("main");
      expect(main).toHaveClass("min-h-screen");
      expect(main).toHaveClass("bg-gray-50");
    });

    it("has max-width container", () => {
      const { container } = render(<ContactPage />);

      const maxWidthContainer = container.querySelector(".max-w-7xl");
      expect(maxWidthContainer).toBeInTheDocument();
    });

    it("has centered form container", () => {
      const { container } = render(<ContactPage />);

      const formContainer = container.querySelector(".max-w-3xl");
      expect(formContainer).toBeInTheDocument();
    });
  });

  describe("Contact Cards", () => {
    it("renders email card with primary color icon", () => {
      const { container } = render(<ContactPage />);

      const iconContainer = container.querySelector(".bg-primary\\/10");
      expect(iconContainer).toBeInTheDocument();
    });

    it("renders phone card with secondary color icon", () => {
      const { container } = render(<ContactPage />);

      const phoneCard = screen.getByText("Phone").closest("div");
      const iconContainer = phoneCard?.querySelector(".bg-secondary\\/10");
      expect(iconContainer).toBeInTheDocument();
    });

    it("renders location card with accent color icon", () => {
      const { container } = render(<ContactPage />);

      const locationCard = screen.getByText("Location").closest("div");
      const iconContainer = locationCard?.querySelector(".bg-accent\\/10");
      expect(iconContainer).toBeInTheDocument();
    });

    it("renders contact cards in responsive grid", () => {
      const { container } = render(<ContactPage />);

      const gridContainer = container.querySelector(".grid-cols-1.md\\:grid-cols-3");
      expect(gridContainer).toBeInTheDocument();
      expect(gridContainer).toHaveClass("grid");
    });
  });

  describe("Dark Mode", () => {
    it("applies dark mode classes to main", () => {
      const { container } = render(<ContactPage />);

      const main = container.querySelector("main");
      expect(main).toHaveClass("dark:bg-black");
    });

    it("applies dark mode classes to title", () => {
      render(<ContactPage />);

      const title = screen.getByRole("heading", { name: /get in touch/i });
      expect(title).toHaveClass("dark:text-white");
    });

    it("applies dark mode classes to contact cards", () => {
      const { container } = render(<ContactPage />);

      const cards = container.querySelectorAll(".dark\\:bg-gray-900");
      expect(cards.length).toBeGreaterThan(0);
    });

    it("applies dark mode classes to form container", () => {
      const { container } = render(<ContactPage />);

      const formContainer = container.querySelector(".dark\\:bg-gray-900");
      expect(formContainer).toBeInTheDocument();
    });
  });

  describe("Responsive Design", () => {
    it("has responsive text sizing for title", () => {
      render(<ContactPage />);

      const title = screen.getByRole("heading", { name: /get in touch/i });
      expect(title).toHaveClass("text-4xl");
      expect(title).toHaveClass("md:text-5xl");
    });

    it("has responsive padding on form container", () => {
      const { container } = render(<ContactPage />);

      const formContainer = container.querySelector(".p-8");
      expect(formContainer).toHaveClass("md:p-12");
    });

    it("has responsive grid for contact cards", () => {
      const { container } = render(<ContactPage />);

      const grid = container.querySelector(".md\\:grid-cols-3");
      expect(grid).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("has proper heading hierarchy", () => {
      render(<ContactPage />);

      const h1 = screen.getByRole("heading", { level: 1 });
      expect(h1).toBeInTheDocument();
    });

    it("has accessible contact card headings", () => {
      render(<ContactPage />);

      const cardHeadings = screen.getAllByRole("heading", { level: 3 });
      expect(cardHeadings).toHaveLength(3); // Email, Phone, Location
    });

    it("form has accessible labels", () => {
      render(<ContactPage />);

      expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
    });
  });

  describe("Form Integration", () => {
    it("form is properly integrated into page", () => {
      const { container } = render(<ContactPage />);

      const form = container.querySelector("form");
      expect(form).toBeInTheDocument();
    });

    it("can submit form from page", async () => {
      render(<ContactPage />);

      await userEvent.type(screen.getByLabelText(/name/i), "Jane Doe");
      await userEvent.type(screen.getByLabelText(/email/i), "jane@example.com");
      await userEvent.type(screen.getByLabelText(/message/i), "Test message from page.");

      const submitButton = screen.getByRole("button", { name: /send message/i });
      fireEvent.click(submitButton);

      await waitFor(
        () => {
          expect(screen.getByText(/message sent successfully/i)).toBeInTheDocument();
        },
        { timeout: 2000 }
      );
    });
  });

  describe("Styling Consistency", () => {
    it("applies brand colors to icons", () => {
      const { container } = render(<ContactPage />);

      const primaryIcon = container.querySelector(".text-primary");
      const secondaryIcon = container.querySelector(".text-secondary");
      const accentIcon = container.querySelector(".text-accent");

      expect(primaryIcon).toBeInTheDocument();
      expect(secondaryIcon).toBeInTheDocument();
      expect(accentIcon).toBeInTheDocument();
    });

    it("applies rounded styling to form container", () => {
      const { container } = render(<ContactPage />);

      const formContainer = container.querySelector(".rounded-2xl");
      expect(formContainer).toBeInTheDocument();
    });

    it("applies border styling to contact cards", () => {
      const { container } = render(<ContactPage />);

      const cards = container.querySelectorAll(".border");
      expect(cards.length).toBeGreaterThan(0);
    });
  });
});
