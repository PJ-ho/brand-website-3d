"use client";

import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";
import { ProductCard, Product } from "@/components/ProductCard";
import { staggerContainer, fadeInBottomVariants } from "@/lib/animations";

/**
 * Sample products data
 * In a real application, this would come from an API or CMS
 */
const products: Product[] = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    description: "Experience crystal-clear audio with our premium wireless headphones featuring active noise cancellation and 30-hour battery life.",
    price: 299.99,
    category: "Audio",
  },
  {
    id: "2",
    name: "Smart Watch Pro",
    description: "Track your fitness goals with advanced health monitoring, GPS, and a stunning AMOLED display.",
    price: 449.99,
    category: "Wearables",
  },
  {
    id: "3",
    name: "Wireless Earbuds",
    description: "Compact and powerful earbuds with premium sound quality and seamless connectivity.",
    price: 149.99,
    category: "Audio",
  },
  {
    id: "4",
    name: "Portable Speaker",
    description: "Powerful 360-degree sound in a compact, waterproof design perfect for any adventure.",
    price: 199.99,
    category: "Audio",
  },
  {
    id: "5",
    name: "Gaming Mouse",
    description: "Precision gaming mouse with customizable buttons, RGB lighting, and ultra-fast response time.",
    price: 79.99,
    category: "Gaming",
  },
  {
    id: "6",
    name: "Mechanical Keyboard",
    description: "Premium mechanical keyboard with customizable RGB backlighting and tactile switches.",
    price: 159.99,
    category: "Gaming",
  },
  {
    id: "7",
    name: "4K Webcam",
    description: "Professional-grade webcam with 4K resolution, auto-focus, and built-in ring light.",
    price: 129.99,
    category: "Accessories",
  },
  {
    id: "8",
    name: "USB-C Hub",
    description: "Versatile USB-C hub with multiple ports for all your connectivity needs.",
    price: 59.99,
    category: "Accessories",
  },
  {
    id: "9",
    name: "Wireless Charger",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices.",
    price: 39.99,
    category: "Accessories",
  },
];

/**
 * Products Page Component
 * 
 * Displays a responsive grid of product cards with 3D previews
 */
export default function ProductsPage() {
  const handleProductClick = (product: Product) => {
    // In a real application, this would navigate to product detail page
    console.log("Product clicked:", product);
  };

  return (
    <PageTransition>
      <main className="min-h-screen bg-gray-50 dark:bg-black py-16 -mx-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="text-center mb-16"
          >
            <motion.h1
              variants={fadeInBottomVariants}
              className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4"
            >
              Our Products
            </motion.h1>
            <motion.p
              variants={fadeInBottomVariants}
              className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
            >
              Explore our collection of premium tech products with interactive 3D previews
            </motion.p>
          </motion.div>

          {/* Products Grid */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={handleProductClick}
              />
            ))}
          </motion.div>

          {/* Empty state (if no products) */}
          {products.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-600 dark:text-gray-400 text-xl">
                No products available
              </p>
            </motion.div>
          )}
        </div>
      </main>
    </PageTransition>
  );
}
