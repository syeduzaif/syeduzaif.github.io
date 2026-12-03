"use client";

import { motion, MotionConfig } from "framer-motion";
import { fadeUp, easeOutSoft } from "@/lib/motion";

/**
 * Fade + rise into view once.
 *
 * Always renders the same `motion.div` on server and client. Branching on
 * `useReducedMotion()` produced a hydration mismatch (server HTML is always
 * the hidden state), which left content stuck at opacity:0 for visitors with
 * reduced motion on. `reducedMotion="user"` instead drops the transform and
 * keeps only a gentle opacity fade for those visitors.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        data-reveal
        className={className}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: easeOutSoft, delay }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
