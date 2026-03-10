"use client";

import { forwardRef, AnchorHTMLAttributes } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

export type LinkVariant = "default" | "muted" | "unstyled";

export interface LinkProps
  extends Omit<HTMLMotionProps<"a">, "ref" | "href">,
    Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel"> {
  href: string;
  variant?: LinkVariant;
  external?: boolean;
  children: React.ReactNode;
  underlineAnimation?: boolean;
}

const variantStyles: Record<LinkVariant, string> = {
  default:
    "text-primary hover:text-primary/80 dark:text-primary dark:hover:text-primary/80",
  muted:
    "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50",
  unstyled: "",
};

const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      href,
      variant = "default",
      external = false,
      children,
      className = "",
      underlineAnimation = true,
      target,
      rel,
      ...props
    },
    ref
  ) => {
    const isExternal =
      external ||
      (typeof href === "string" && (href.startsWith("http") || href.startsWith("mailto:")));
    
    const linkTarget = target || (isExternal ? "_blank" : undefined);
    const linkRel = rel || (isExternal ? "noopener noreferrer" : undefined);

    return (
      <motion.a
        ref={ref}
        href={href}
        target={linkTarget}
        rel={linkRel}
        className={`
          relative inline-flex items-center gap-1
          transition-colors duration-200
          focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
          dark:focus-visible:ring-offset-zinc-900
          ${variantStyles[variant]}
          ${className}
        `}
        whileHover={{ scale: 1.02 }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 17,
        }}
        {...props}
      >
        {children}
        {underlineAnimation && (
          <motion.span
            className="absolute bottom-0 left-0 h-0.5 w-full bg-current"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{
              duration: 0.3,
              ease: [0.4, 0, 0.2, 1],
            }}
            style={{ originX: 0 }}
            aria-hidden="true"
          />
        )}
        {isExternal && (
          <svg
            className="h-3 w-3 flex-shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        )}
      </motion.a>
    );
  }
);

Link.displayName = "Link";

export default Link;
