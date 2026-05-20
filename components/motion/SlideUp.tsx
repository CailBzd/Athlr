"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { slideUp } from "@/lib/motion/variants";

interface SlideUpProps extends HTMLMotionProps<"div"> {
  delay?: number;
}

export function SlideUp({ children, delay = 0, ...props }: SlideUpProps) {
  return (
    <motion.div
      variants={slideUp}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
