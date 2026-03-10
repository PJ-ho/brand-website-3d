import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ProductsPage from "@/app/products/page";

// Mock Framer Motion
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, className, ...props }: any) => (
      <div className={className} {...props}>
        {children}
      </div>
    ),
    h1: ({ children, className, ...props }: any) => (
      <h1 className={className} {...props}>
        {children}
      </h1>
    ),
    p: ({ children, className, ...props }: any) => (
      <p className={className} {...props}>
        {children}
      </p>
    ),
  },
}));

// Mock PageTransition component
vi.mock("@/components/PageTransition", () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="page-transition">{children}</div>
  ),
}));

// Mock ProductCard component
vi.mock("@/components/ProductCard", () => ({
  ProductCard: ({ product }: { product: any }) => (
    <div data-testid="product-card" data-product-id={product.id}>
      {product.name}
    </div>
  ),
}));

describe("ProductsPage", () => {
  it("renders page with PageTransition", () => {
    render(<ProductsPage />);

    expect(screen.getByTestId("page-transition")).toBeInTheDocument();
  });

  it("renders page header with title", () => {
    render(<ProductsPage />);

    expect(screen.getByRole("heading", { name: /our products/i })).toBeInTheDocument();
  });

  it("renders page description", () => {
    render(<ProductsPage />);

    expect(
      screen.getByText(/explore our collection of premium tech products/i)
    ).toBeInTheDocument();
  });

  it("renders all product cards", () => {
    render(<ProductsPage />);

    const productCards = screen.getAllByTestId("product-card");
    expect(productCards).toHaveLength(9);
  });

  it("renders products in a grid layout", () => {
    const { container } = render(<ProductsPage />);

    const grid = container.querySelector(".grid");
    expect(grid).toHaveClass("grid-cols-1");
    expect(grid).toHaveClass("md:grid-cols-2");
    expect(grid).toHaveClass("lg:grid-cols-3");
  });

  it("grid has proper gap spacing", () => {
    const { container } = render(<ProductsPage />);

    const grid = container.querySelector(".grid");
    expect(grid).toHaveClass("gap-8");
  });

  it("renders main container with proper styling", () => {
    const { container } = render(<ProductsPage />);

    const main = container.querySelector("main");
    expect(main).toHaveClass("min-h-screen");
    expect(main).toHaveClass("py-16");
  });

  it("applies dark mode background", () => {
    const { container } = render(<ProductsPage />);

    const main = container.querySelector("main");
    expect(main).toHaveClass("bg-gray-50");
    expect(main).toHaveClass("dark:bg-black");
  });

  it("header is centered", () => {
    const { container } = render(<ProductsPage />);

    const header = container.querySelector(".text-center");
    expect(header).toBeInTheDocument();
    expect(header).toHaveClass("mb-16");
  });

  it("header title has responsive text sizing", () => {
    render(<ProductsPage />);

    const title = screen.getByRole("heading", { name: /our products/i });
    expect(title).toHaveClass("text-4xl");
    expect(title).toHaveClass("md:text-5xl");
  });

  it("description has max width constraint", () => {
    const { container } = render(<ProductsPage />);

    const description = screen.getByText(/explore our collection/i);
    expect(description).toHaveClass("max-w-2xl");
    expect(description).toHaveClass("mx-auto");
  });

  it("renders specific products", () => {
    render(<ProductsPage />);

    expect(screen.getByText(/premium wireless headphones/i)).toBeInTheDocument();
    expect(screen.getByText(/smart watch pro/i)).toBeInTheDocument();
    expect(screen.getByText(/wireless earbuds/i)).toBeInTheDocument();
  });

  it("page container has proper max width and padding", () => {
    const { container } = render(<ProductsPage />);

    const contentContainer = container.querySelector(".max-w-7xl");
    expect(contentContainer).toHaveClass("mx-auto");
    expect(contentContainer).toHaveClass("px-4");
    expect(contentContainer).toHaveClass("sm:px-6");
    expect(contentContainer).toHaveClass("lg:px-8");
  });

  it("does not render empty state when products exist", () => {
    render(<ProductsPage />);

    expect(screen.queryByText(/no products available/i)).not.toBeInTheDocument();
  });

  it("renders title with proper font styling", () => {
    render(<ProductsPage />);

    const title = screen.getByRole("heading", { name: /our products/i });
    expect(title).toHaveClass("font-bold");
    expect(title).toHaveClass("text-gray-900");
    expect(title).toHaveClass("dark:text-white");
  });

  it("description has proper text styling", () => {
    const { container } = render(<ProductsPage />);

    const description = screen.getByText(/explore our collection/i);
    expect(description).toHaveClass("text-xl");
    expect(description).toHaveClass("text-gray-600");
    expect(description).toHaveClass("dark:text-gray-400");
  });

  it("grid is responsive (1/2/3 columns)", () => {
    const { container } = render(<ProductsPage />);

    const grid = container.querySelector(".grid");
    
    // Mobile: 1 column
    expect(grid).toHaveClass("grid-cols-1");
    
    // Tablet: 2 columns
    expect(grid).toHaveClass("md:grid-cols-2");
    
    // Desktop: 3 columns
    expect(grid).toHaveClass("lg:grid-cols-3");
  });

  it("all product cards are rendered in the grid", () => {
    const { container } = render(<ProductsPage />);

    const grid = container.querySelector(".grid");
    const productCards = grid?.querySelectorAll('[data-testid="product-card"]');
    
    expect(productCards).toHaveLength(9);
  });

  it("page structure matches design requirements", () => {
    const { container } = render(<ProductsPage />);

    // Check main structure
    const main = container.querySelector("main");
    expect(main).toBeInTheDocument();

    // Check content container
    const contentContainer = main?.querySelector(".max-w-7xl");
    expect(contentContainer).toBeInTheDocument();

    // Check header section
    const header = contentContainer?.querySelector(".text-center");
    expect(header).toBeInTheDocument();

    // Check grid section
    const grid = contentContainer?.querySelector(".grid");
    expect(grid).toBeInTheDocument();
  });
});
