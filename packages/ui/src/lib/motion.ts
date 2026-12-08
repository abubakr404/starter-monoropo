"use client";

/**
 * Thin re-export of Motion for React.
 * Prefer this path so apps share one dependency version from `@starter-monoropo/ui`.
 *
 * Docs: https://motion.dev/docs/react
 * Install note: package name is `motion` (not `framer-motion`).
 *
 * @example
 * ```tsx
 * import { motion, AnimatePresence } from "@starter-monoropo/ui/lib/motion";
 *
 * <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
 * ```
 */
export {
  motion,
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useInView,
  useAnimation,
  useAnimate,
  useReducedMotion,
} from "motion/react";

export type {
  MotionProps,
  Transition,
  Variants,
  HTMLMotionProps,
} from "motion/react";
