"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
}

// Content stays readable before it animates: opacity starts high (0.6) with no
// movement, so full-page captures never show a blank page. Users who prefer
// reduced motion get fully visible content (see .scroll-reveal in globals.css).
export function ScrollReveal({ children, className }: ScrollRevealProps) {
  return (
    <motion.div
      className={cn("scroll-reveal", className)}
      initial={{ opacity: 0.6 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
