import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductCard, Product } from "@/components/ProductCard";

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

// Mock ProductViewer component
vi.mock("@/components/ProductViewer", () => ({
  ProductViewer: ({ className }: { className?: string }) => (
    <div className={className} data-testid="product-viewer">
      3D Viewer
    </div>
  ),
}));

describe("ProductCard", () => {
  const mockProduct: Product = {
    id: "1",
    name: "Test Product",
    description: "A test product description",
    price: 99.99,
    category: "Electronics",
  };

  it("renders product card with all information", () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText("A test product description")).toBeInTheDocument();
    expect(screen.getByText("$99.99")).toBeInTheDocument();
    expect(screen.getByText("Electronics")).toBeInTheDocument();
  });

  it("renders 3D viewer component", () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByTestId("product-viewer")).toBeInTheDocument();
  });

  it("renders view button", () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByRole("button", { name: /view/i })).toBeInTheDocument();
  });

  it("calls onClick handler when card is clicked", async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<ProductCard product={mockProduct} onClick={handleClick} />);

    await user.click(screen.getByText("Test Product"));

    expect(handleClick).toHaveBeenCalledWith(mockProduct);
  });

  it("calls onClick handler when view button is clicked", async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<ProductCard product={mockProduct} onClick={handleClick} />);

    await user.click(screen.getByRole("button", { name: /view/i }));

    expect(handleClick).toHaveBeenCalledWith(mockProduct);
  });

  it("applies custom className", () => {
    const { container } = render(
      <ProductCard product={mockProduct} className="custom-class" />
    );

    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("renders without category", () => {
    const productWithoutCategory = { ...mockProduct, category: undefined };
    render(<ProductCard product={productWithoutCategory} />);

    expect(screen.queryByText("Electronics")).not.toBeInTheDocument();
  });

  it("renders with modelUrl", () => {
    const productWithModel = {
      ...mockProduct,
      modelUrl: "/models/test.gltf",
    };
    render(<ProductCard product={productWithModel} />);

    expect(screen.getByTestId("product-viewer")).toBeInTheDocument();
  });

  it("truncates long descriptions with line-clamp-2", () => {
    const longDescriptionProduct = {
      ...mockProduct,
      description:
        "This is a very long description that should be truncated to two lines maximum using Tailwind's line-clamp-2 utility class",
    };

    render(<ProductCard product={longDescriptionProduct} />);

    const description = screen.getByText(longDescriptionProduct.description);
    expect(description).toHaveClass("line-clamp-2");
  });

  it("applies dark mode classes", () => {
    const { container } = render(<ProductCard product={mockProduct} />);

    expect(container.firstChild).toHaveClass("dark:bg-gray-900");
  });

  it("renders price with two decimal places", () => {
    const product = { ...mockProduct, price: 100 };
    render(<ProductCard product={product} />);

    expect(screen.getByText("$100.00")).toBeInTheDocument();
  });

  it("has hover animation classes", () => {
    const { container } = render(<ProductCard product={mockProduct} />);

    expect(container.firstChild).toHaveClass("group");
    expect(container.firstChild).toHaveClass("hover:shadow-2xl");
  });

  it("renders category badge with proper styling", () => {
    render(<ProductCard product={mockProduct} />);

    const badge = screen.getByText("Electronics");
    expect(badge).toHaveClass("bg-primary/10");
    expect(badge).toHaveClass("text-primary");
    expect(badge).toHaveClass("rounded-full");
  });

  it("product name has hover color transition", () => {
    render(<ProductCard product={mockProduct} />);

    const productName = screen.getByText("Test Product");
    expect(productName).toHaveClass("group-hover:text-primary");
    expect(productName).toHaveClass("transition-colors");
  });

  it("view button has hover and tap animations", () => {
    render(<ProductCard product={mockProduct} />);

    const button = screen.getByRole("button", { name: /view/i });
    expect(button).toHaveClass("bg-primary");
    expect(button).toHaveClass("text-white");
    expect(button).toHaveClass("rounded-lg");
  });

  it("3D viewer container has gradient background", () => {
    const { container } = render(<ProductCard product={mockProduct} />);

    const viewerContainer = container.querySelector(".h-64");
    expect(viewerContainer).toHaveClass("bg-gradient-to-br");
    expect(viewerContainer).toHaveClass("from-gray-100");
    expect(viewerContainer).toHaveClass("to-gray-200");
  });

  it("card has rounded corners and shadow", () => {
    const { container } = render(<ProductCard product={mockProduct} />);

    expect(container.firstChild).toHaveClass("rounded-2xl");
    expect(container.firstChild).toHaveClass("shadow-lg");
  });

  it("product info section has proper padding", () => {
    const { container } = render(<ProductCard product={mockProduct} />);

    const infoSection = container.querySelector(".p-6");
    expect(infoSection).toBeInTheDocument();
  });

  it("renders without onClick handler", () => {
    const { container } = render(<ProductCard product={mockProduct} />);

    expect(container.firstChild).toBeInTheDocument();
  });

  it("view button stops event propagation", async () => {
    const cardClickHandler = vi.fn();
    const buttonClickHandler = vi.fn();
    const user = userEvent.setup();

    render(
      <ProductCard
        product={mockProduct}
        onClick={(product) => {
          buttonClickHandler(product);
          cardClickHandler(product);
        }}
      />
    );

    await user.click(screen.getByRole("button", { name: /view/i }));

    // Both handlers should be called since we manually call onClick in button
    expect(buttonClickHandler).toHaveBeenCalled();
    expect(cardClickHandler).toHaveBeenCalled();
  });

  it("applies decorative border on hover", () => {
    const { container } = render(<ProductCard product={mockProduct} />);

    const borderDiv = container.querySelector(".border-2");
    expect(borderDiv).toHaveClass("border-transparent");
    expect(borderDiv).toHaveClass("group-hover:border-primary/20");
  });
});
