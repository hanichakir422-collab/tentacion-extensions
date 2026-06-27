"use client";

import { motion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  once?: boolean;
  amount?: number;
}

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.8,
  direction = "up",
  className = "",
  once = true,
  amount = 0.1,
}: FadeInProps) {
  const offsets: Record<string, object> = {
    up: { y: 30 },
    down: { y: -30 },
    left: { x: 30 },
    right: { x: -30 },
    none: {},
  };

  const variants: Variants = {
    hidden: { opacity: 0, ...offsets[direction] },
    show: { opacity: 1, y: 0, x: 0 },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount, margin: "-60px" }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Stagger container — wraps a group so children animate with delay */
interface StaggerProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayStart?: number;
}

export function StaggerGroup({ children, className = "", stagger = 0.1, delayStart = 0 }: StaggerProps) {
  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delayStart,
      },
    },
  };

  const child: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: EASE },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className={className}
    >
      {/* Each direct child gets the child variant */}
      {Array.isArray(children)
        ? children.map((child_node, i) => (
            <motion.div key={i} variants={child}>
              {child_node}
            </motion.div>
          ))
        : <motion.div variants={child}>{children}</motion.div>}
    </motion.div>
  );
}
