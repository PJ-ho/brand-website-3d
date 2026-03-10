import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Link from "@/components/Link";

// Mock Framer Motion
vi.mock("framer-motion", () => ({
  motion: {
    a: vi.fn(({ children, whileHover, ...props }) => (
      <a {...props}>{children}</a>
    )),
    span: vi.fn(({ children, ...props }) => <span {...props}>{children}</span>),
  },
}));

describe("Link Component", () => {
  describe("Rendering", () => {
    it("renders with children", () => {
      render(<Link href="/about">About Us</Link>);
      expect(screen.getByRole("link", { name: /about us/i })).toBeInTheDocument();
    });

    it("renders with custom className", () => {
      render(<Link href="/test" className="custom-link">Test Link</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveClass("custom-link");
    });

    it("renders internal link with Next.js Link", () => {
      render(<Link href="/about">Internal Link</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("href", "/about");
    });

    it("renders external link with anchor tag", () => {
      render(<Link href="https://example.com">External Link</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("href", "https://example.com");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    it("renders mailto link as external", () => {
      render(<Link href="mailto:test@example.com">Email Us</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("href", "mailto:test@example.com");
      expect(link).toHaveAttribute("target", "_blank");
    });

    it("renders with explicit external prop", () => {
      render(<Link href="/about" external>External</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  describe("Variants", () => {
    it("renders default variant", () => {
      render(<Link href="/test">Default</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveClass("text-primary");
    });

    it("renders muted variant", () => {
      render(<Link href="/test" variant="muted">Muted</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveClass("text-zinc-600");
    });

    it("renders unstyled variant", () => {
      render(<Link href="/test" variant="unstyled">Unstyled</Link>);
      const link = screen.getByRole("link");
      expect(link).not.toHaveClass("text-primary");
      expect(link).not.toHaveClass("text-zinc-600");
    });
  });

  describe("Underline Animation", () => {
    it("renders underline by default", () => {
      render(<Link href="/test">With Underline</Link>);
      const link = screen.getByRole("link");
      const underline = link.querySelector("span");
      expect(underline).toBeInTheDocument();
      expect(underline).toHaveClass("h-0.5");
      expect(underline).toHaveClass("bg-current");
    });

    it("hides underline when underlineAnimation is false", () => {
      render(<Link href="/test" underlineAnimation={false}>No Underline</Link>);
      const link = screen.getByRole("link");
      const underline = link.querySelector("span");
      expect(underline).not.toBeInTheDocument();
    });

    it("underline has correct initial state", () => {
      render(<Link href="/test">Underline Link</Link>);
      const link = screen.getByRole("link");
      const underline = link.querySelector("span");
      expect(underline).toBeInTheDocument();
    });
  });

  describe("External Link Icon", () => {
    it("shows external icon for external links", () => {
      render(<Link href="https://example.com">External</Link>);
      const link = screen.getByRole("link");
      const icon = link.querySelector("svg");
      expect(icon).toBeInTheDocument();
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });

    it("does not show external icon for internal links", () => {
      render(<Link href="/about">Internal</Link>);
      const link = screen.getByRole("link");
      const icon = link.querySelector("svg");
      expect(icon).not.toBeInTheDocument();
    });

    it("shows external icon for mailto links", () => {
      render(<Link href="mailto:test@example.com">Email</Link>);
      const link = screen.getByRole("link");
      const icon = link.querySelector("svg");
      expect(icon).toBeInTheDocument();
    });
  });

  describe("Target and Rel", () => {
    it("uses custom target when provided", () => {
      render(<Link href="/test" target="_parent">Custom Target</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("target", "_parent");
    });

    it("uses custom rel when provided", () => {
      render(<Link href="https://example.com" rel="noopener">Custom Rel</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("rel", "noopener");
    });

    it("does not add target/rel for internal links by default", () => {
      render(<Link href="/about">Internal</Link>);
      const link = screen.getByRole("link");
      expect(link).not.toHaveAttribute("target");
      expect(link).not.toHaveAttribute("rel");
    });
  });

  describe("Accessibility", () => {
    it("has focus visible styles", () => {
      render(<Link href="/test">Focusable Link</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveClass("focus-visible:ring-2");
      expect(link).toHaveClass("focus-visible:ring-primary");
      expect(link).toHaveClass("focus-visible:ring-offset-2");
    });

    it("has accessible name from children", () => {
      render(<Link href="/about">Learn More About Us</Link>);
      expect(screen.getByRole("link", { name: "Learn More About Us" })).toBeInTheDocument();
    });

    it("can receive focus", () => {
      render(<Link href="/test">Focusable</Link>);
      const link = screen.getByRole("link");
      link.focus();
      expect(link).toHaveFocus();
    });

    it("external icon is aria-hidden", () => {
      render(<Link href="https://example.com">External</Link>);
      const link = screen.getByRole("link");
      const icon = link.querySelector("svg");
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });

    it("underline span is aria-hidden", () => {
      render(<Link href="/test">With Underline</Link>);
      const link = screen.getByRole("link");
      const underline = link.querySelector("span");
      expect(underline).toHaveAttribute("aria-hidden", "true");
    });
  });

  describe("Dark Mode", () => {
    it("has dark mode styles for default variant", () => {
      render(<Link href="/test">Default</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveClass("dark:text-primary");
    });

    it("has dark mode styles for muted variant", () => {
      render(<Link href="/test" variant="muted">Muted</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveClass("dark:text-zinc-400");
    });

    it("has dark mode focus ring offset", () => {
      render(<Link href="/test">Dark Focus</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveClass("dark:focus-visible:ring-offset-zinc-900");
    });
  });

  describe("Motion Props", () => {
    it("passes motion props to anchor", () => {
      const { container } = render(<Link href="/test">Animated</Link>);
      expect(container.querySelector("a")).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("renders with empty children", () => {
      const { container } = render(<Link href="/test">{""}</Link>);
      expect(container.querySelector("a")).toBeInTheDocument();
    });

    it("renders with long text content", () => {
      const longText = "This is a very long link text that might wrap to multiple lines";
      render(<Link href="/test">{longText}</Link>);
      expect(screen.getByRole("link", { name: longText })).toBeInTheDocument();
    });

    it("renders with special characters", () => {
      render(<Link href="/test">Click & Read →</Link>);
      expect(screen.getByRole("link", { name: "Click & Read →" })).toBeInTheDocument();
    });

    it("handles http protocol", () => {
      render(<Link href="http://example.com">HTTP Link</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("target", "_blank");
    });

    it("handles https protocol", () => {
      render(<Link href="https://example.com">HTTPS Link</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("target", "_blank");
    });

    it("applies custom className alongside variant styles", () => {
      render(<Link href="/test" className="text-lg font-bold">Custom</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveClass("text-lg");
      expect(link).toHaveClass("font-bold");
      expect(link).toHaveClass("text-primary"); // Still has variant style
    });

    it("renders with hash links", () => {
      render(<Link href="#section">Jump to Section</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("href", "#section");
      expect(link).not.toHaveAttribute("target"); // Not external
    });

    it("renders with query parameters", () => {
      render(<Link href="/search?q=test">Search</Link>);
      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("href", "/search?q=test");
    });
  });

  describe("Link Ref", () => {
    it("forwards ref correctly", () => {
      const ref = { current: null as HTMLAnchorElement | null };
      render(<Link href="/test" ref={ref}>With Ref</Link>);
      expect(ref.current).toBeInstanceOf(HTMLAnchorElement);
    });
  });
});
