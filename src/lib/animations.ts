/**
 * Framer Motion animation variants for micro-interactions
 * Reusable animation configurations for fade, slide, and scale effects
 */

import type { Variants, Transition } from "framer-motion";

/**
 * Default transition configuration
 */
export const defaultTransition: Transition = {
  duration: 0.3,
  ease: [0.4, 0, 0.2, 1] as const, // ease-out curve
};

/**
 * Fade animation variants
 */
export const fadeVariants: Variants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
    transition: defaultTransition,
  },
  exit: {
    opacity: 0,
    transition: defaultTransition,
  },
};

/**
 * Fade in from top
 */
export const fadeInTopVariants: Variants = {
  initial: {
    opacity: 0,
    y: -20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: defaultTransition,
  },
};

/**
 * Fade in from bottom
 */
export const fadeInBottomVariants: Variants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
  exit: {
    opacity: 0,
    y: 20,
    transition: defaultTransition,
  },
};

/**
 * Fade in from left
 */
export const fadeInLeftVariants: Variants = {
  initial: {
    opacity: 0,
    x: -20,
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: defaultTransition,
  },
  exit: {
    opacity: 0,
    x: -20,
    transition: defaultTransition,
  },
};

/**
 * Fade in from right
 */
export const fadeInRightVariants: Variants = {
  initial: {
    opacity: 0,
    x: 20,
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: defaultTransition,
  },
  exit: {
    opacity: 0,
    x: 20,
    transition: defaultTransition,
  },
};

/**
 * Slide animation variants
 */
export const slideVariants: Variants = {
  initial: {
    x: "-100%",
  },
  animate: {
    x: 0,
    transition: {
      ...defaultTransition,
      type: "tween",
    },
  },
  exit: {
    x: "-100%",
    transition: {
      ...defaultTransition,
      type: "tween",
    },
  },
};

/**
 * Slide from top
 */
export const slideTopVariants: Variants = {
  initial: {
    y: "-100%",
  },
  animate: {
    y: 0,
    transition: {
      ...defaultTransition,
      type: "tween",
    },
  },
  exit: {
    y: "-100%",
    transition: {
      ...defaultTransition,
      type: "tween",
    },
  },
};

/**
 * Slide from bottom
 */
export const slideBottomVariants: Variants = {
  initial: {
    y: "100%",
  },
  animate: {
    y: 0,
    transition: {
      ...defaultTransition,
      type: "tween",
    },
  },
  exit: {
    y: "100%",
    transition: {
      ...defaultTransition,
      type: "tween",
    },
  },
};

/**
 * Slide from left
 */
export const slideLeftVariants: Variants = {
  initial: {
    x: "-100%",
  },
  animate: {
    x: 0,
    transition: {
      ...defaultTransition,
      type: "tween",
    },
  },
  exit: {
    x: "-100%",
    transition: {
      ...defaultTransition,
      type: "tween",
    },
  },
};

/**
 * Slide from right
 */
export const slideRightVariants: Variants = {
  initial: {
    x: "100%",
  },
  animate: {
    x: 0,
    transition: {
      ...defaultTransition,
      type: "tween",
    },
  },
  exit: {
    x: "100%",
    transition: {
      ...defaultTransition,
      type: "tween",
    },
  },
};

/**
 * Scale animation variants
 */
export const scaleVariants: Variants = {
  initial: {
    scale: 0,
    opacity: 0,
  },
  animate: {
    scale: 1,
    opacity: 1,
    transition: defaultTransition,
  },
  exit: {
    scale: 0,
    opacity: 0,
    transition: defaultTransition,
  },
};

/**
 * Scale up animation (starts smaller)
 */
export const scaleUpVariants: Variants = {
  initial: {
    scale: 0.8,
    opacity: 0,
  },
  animate: {
    scale: 1,
    opacity: 1,
    transition: defaultTransition,
  },
  exit: {
    scale: 0.8,
    opacity: 0,
    transition: defaultTransition,
  },
};

/**
 * Scale down animation (starts larger)
 */
export const scaleDownVariants: Variants = {
  initial: {
    scale: 1.2,
    opacity: 0,
  },
  animate: {
    scale: 1,
    opacity: 1,
    transition: defaultTransition,
  },
  exit: {
    scale: 1.2,
    opacity: 0,
    transition: defaultTransition,
  },
};

/**
 * Rotate scale animation (combines rotation with scale)
 */
export const rotateScaleVariants: Variants = {
  initial: {
    scale: 0,
    rotate: -180,
    opacity: 0,
  },
  animate: {
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: {
      ...defaultTransition,
      type: "spring",
      stiffness: 200,
      damping: 20,
    },
  },
  exit: {
    scale: 0,
    rotate: 180,
    opacity: 0,
    transition: defaultTransition,
  },
};

/**
 * Stagger children animation helper
 */
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
  exit: {},
};

/**
 * Spring transition configuration
 */
export const springTransition: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
};

/**
 * Bounce transition configuration
 */
export const bounceTransition: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 10,
};

/**
 * Utility function to create custom fade variants with custom offset
 */
export function createFadeVariants(
  direction: "top" | "bottom" | "left" | "right",
  offset: number = 20
): Variants {
  const offsetValue = direction === "top" || direction === "left" ? -offset : offset;

  if (direction === "top" || direction === "bottom") {
    return {
      initial: {
        opacity: 0,
        y: offsetValue,
      },
      animate: {
        opacity: 1,
        y: 0,
        transition: defaultTransition,
      },
      exit: {
        opacity: 0,
        y: offsetValue,
        transition: defaultTransition,
      },
    };
  } else {
    return {
      initial: {
        opacity: 0,
        x: offsetValue,
      },
      animate: {
        opacity: 1,
        x: 0,
        transition: defaultTransition,
      },
      exit: {
        opacity: 0,
        x: offsetValue,
        transition: defaultTransition,
      },
    };
  }
}

/**
 * Utility function to create custom scale variants with custom scale factor
 */
export function createScaleVariants(startScale: number = 0.8): Variants {
  return {
    initial: {
      scale: startScale,
      opacity: 0,
    },
    animate: {
      scale: 1,
      opacity: 1,
      transition: defaultTransition,
    },
    exit: {
      scale: startScale,
      opacity: 0,
      transition: defaultTransition,
    },
  };
}

/**
 * Utility function to create custom slide variants with custom distance
 */
export function createSlideVariants(
  direction: "top" | "bottom" | "left" | "right",
  distance: string = "100%"
): Variants {
  const transition = {
    ...defaultTransition,
    type: "tween" as const,
  };

  if (direction === "top") {
    return {
      initial: {
        y: `-${distance}`,
      },
      animate: {
        y: 0,
        transition,
      },
      exit: {
        y: `-${distance}`,
        transition,
      },
    };
  } else if (direction === "bottom") {
    return {
      initial: {
        y: distance,
      },
      animate: {
        y: 0,
        transition,
      },
      exit: {
        y: distance,
        transition,
      },
    };
  } else if (direction === "left") {
    return {
      initial: {
        x: `-${distance}`,
      },
      animate: {
        x: 0,
        transition,
      },
      exit: {
        x: `-${distance}`,
        transition,
      },
    };
  } else {
    return {
      initial: {
        x: distance,
      },
      animate: {
        x: 0,
        transition,
      },
      exit: {
        x: distance,
        transition,
      },
    };
  }
}
