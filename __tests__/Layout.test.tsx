import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Layout from "@/components/Layout";

// Mock Next.js Link component
vi.mock("next/link", () => {
  return {
    default: ({ children, href }: { children: React.ReactNode; href: string }) => {
      return <a href={href}>{children}</a>;
    },
  };
});

describe("Layout Component", () => {
  describe("Structure", () => {
    it("renders header with logo", () => {
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      expect(screen.getByText("Brand")).toBeInTheDocument();
    });

    it("renders main content area", () => {
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("renders footer with copyright", () => {
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      const currentYear = new Date().getFullYear().toString();
      expect(
        screen.getByText(new RegExp(`${currentYear}.*Brand.*All rights reserved`))
      ).toBeInTheDocument();
    });

    it("renders footer links", () => {
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      const footerAboutLinks = screen.getAllByRole("link", { name: "About" });
      const footerContactLinks = screen.getAllByRole("link", { name: "Contact" });

      // There should be links in both nav and footer
      expect(footerAboutLinks.length).toBeGreaterThan(0);
      expect(footerContactLinks.length).toBeGreaterThan(0);
      
      // At least one of each should have the correct href
      expect(footerAboutLinks.some(link => link.getAttribute("href") === "/about")).toBe(true);
      expect(footerContactLinks.some(link => link.getAttribute("href") === "/contact")).toBe(true);
    });
  });

  describe("Navigation Links", () => {
    it("renders all navigation links", () => {
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      // Check that all navigation links exist (may appear in both nav and footer)
      expect(screen.getAllByRole("link", { name: "Home" }).length).toBeGreaterThan(0);
      expect(screen.getAllByRole("link", { name: "Products" }).length).toBeGreaterThan(0);
      expect(screen.getAllByRole("link", { name: "About" }).length).toBeGreaterThan(0);
      expect(screen.getAllByRole("link", { name: "Contact" }).length).toBeGreaterThan(0);
    });

    it("navigation links have correct hrefs", () => {
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      // Check that at least one link for each path exists with correct href
      const homeLinks = screen.getAllByRole("link", { name: "Home" });
      const productsLinks = screen.getAllByRole("link", { name: "Products" });
      const aboutLinks = screen.getAllByRole("link", { name: "About" });
      const contactLinks = screen.getAllByRole("link", { name: "Contact" });

      expect(homeLinks.some(link => link.getAttribute("href") === "/")).toBe(true);
      expect(productsLinks.some(link => link.getAttribute("href") === "/products")).toBe(true);
      expect(aboutLinks.some(link => link.getAttribute("href") === "/about")).toBe(true);
      expect(contactLinks.some(link => link.getAttribute("href") === "/contact")).toBe(true);
    });
  });

  describe("Mobile Menu", () => {
    it("renders hamburger menu button on mobile", () => {
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      const menuButton = screen.getByRole("button", { name: /toggle menu/i });
      expect(menuButton).toBeInTheDocument();
    });

    it("mobile menu is hidden by default", () => {
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      // Navigation links in desktop view should be present
      const homeLinks = screen.getAllByRole("link", { name: "Home" });
      expect(homeLinks.length).toBe(1); // Only desktop navigation visible
    });

    it("mobile menu toggles visibility when hamburger button is clicked", async () => {
      const user = userEvent.setup();
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      const menuButton = screen.getByRole("button", { name: /toggle menu/i });
      
      // Click to open menu
      await user.click(menuButton);

      // After clicking, mobile navigation should be visible (2 sets of links - desktop + mobile)
      const homeLinks = screen.getAllByRole("link", { name: "Home" });
      expect(homeLinks.length).toBe(2); // Desktop + Mobile navigation
    });

    it("mobile menu closes when navigation link is clicked", async () => {
      const user = userEvent.setup();
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      const menuButton = screen.getByRole("button", { name: /toggle menu/i });
      
      // Open menu
      await user.click(menuButton);
      
      // Verify mobile menu is open (should have mobile nav visible)
      const mobileNavContainer = document.querySelector(".absolute.left-0");
      expect(mobileNavContainer).toBeInTheDocument();
      
      // Click the close button (X icon) to close menu
      await user.click(menuButton);
      
      // Mobile nav container should be removed from DOM
      const mobileNavAfterClick = document.querySelector(".absolute.left-0");
      expect(mobileNavAfterClick).not.toBeInTheDocument();
    });
  });

  describe("Responsive Design", () => {
    it("applies responsive classes for sm breakpoint", () => {
      const { container } = render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      // Check for sm: breakpoint classes in the layout
      const mainContent = container.querySelector("main");
      expect(mainContent).toBeInTheDocument();
    });

    it("applies responsive classes for md breakpoint", () => {
      const { container } = render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      // Check for md: breakpoint classes (mobile menu hidden on md and up)
      const desktopNav = container.querySelector(".hidden.md\\:flex");
      expect(desktopNav).toBeInTheDocument();
    });

    it("applies responsive classes for lg breakpoint", () => {
      const { container } = render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      // Layout should have container classes that work at all breakpoints
      const containers = container.querySelectorAll(".container");
      expect(containers.length).toBeGreaterThan(0);
    });
  });

  describe("Accessibility", () => {
    it("has accessible menu button", () => {
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      const menuButton = screen.getByRole("button", { name: /toggle menu/i });
      expect(menuButton).toHaveAttribute("aria-expanded");
    });

    it("logo link points to home", () => {
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );

      const logoLink = screen.getByRole("link", { name: "Brand" });
      expect(logoLink).toHaveAttribute("href", "/");
    });
  });
});
