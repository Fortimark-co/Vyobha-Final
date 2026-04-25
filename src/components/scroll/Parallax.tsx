"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  offset?: number;
};

export function Parallax({ offset = 80, children, style, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return (
    <motion.div ref={ref} style={{ ...style, y }} {...rest}>
      {children}
    </motion.div>
  );
}
