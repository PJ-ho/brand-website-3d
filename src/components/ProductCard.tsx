"use client";

import { motion } from "framer-motion";
import { ProductViewer } from "./ProductViewer";
import { fadeInBottomVariants, defaultTransition } from "@/lib/animations";

/**
 * Product data interface
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  modelUrl?: string;
  category?: string;
}

/**
 * ProductCard props
 */
export interface ProductCardProps {
  product: Product;
  /** Custom class name */
  className?: string;
  /** Click handler */
  onClick?: (product: Product) => void;
}

/**
 * ProductCard Component
 * 
 * Displays a product card with mini 3D preview and hover effects
 * 
 * @example
 * ```tsx
 * <ProductCard 
 *   product={{
 *     id: "1",
 *     name: "Product Name",
 *     description: "Product description",
 *     price: 99.99
 *   }}
 * />
 * ```
 */
export function ProductCard({ product, className = "", onClick }: ProductCardProps) {
  return (
    <motion.div
      variants={fadeInBottomVariants}
      initial="initial"
      animate="animate"
      whileHover={{ y: -8 }}
      transition={defaultTransition}
      className={`group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer ${className}`}
      onClick={() => onClick?.(product)}
    >
      {/* 3D Preview Container */}
      <div className="relative w-full h-64 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
        <ProductViewer
          modelUrl={product.modelUrl}
          autoRotate
          enableZoom={false}
          enablePan={false}
          className="w-full h-full"
        />
        
        {/* Hover overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-primary/10 dark:bg-primary/20 flex items-center justify-center pointer-events-none"
        >
          <span className="text-primary dark:text-white font-semibold text-sm uppercase tracking-wider">
            View Details
          </span>
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        {/* Category badge */}
        {product.category && (
          <span className="inline-block px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full mb-3">
            {product.category}
          </span>
        )}

        {/* Product name */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {/* Product description */}
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Price and action */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            ${product.price.toFixed(2)}
          </span>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-primary text-white rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              onClick?.(product);
            }}
          >
            View
          </motion.button>
        </div>
      </div>

      {/* Decorative gradient border on hover */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/20 transition-colors pointer-events-none" />
    </motion.div>
  );
}
