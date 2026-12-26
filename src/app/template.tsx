"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// Every route change slides the new page in softly.
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : 0.5, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </motion.div>
  );
}
