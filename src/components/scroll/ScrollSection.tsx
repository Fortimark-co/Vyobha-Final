"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { HTMLAttributes } from "react";
import { fadeUp, stagger } from "@/lib/motion";

type Props = HTMLAttributes<HTMLElement> & {
  as?: "section" | "div" | "article";
  staggered?: boolean;
};

export function ScrollSection({
  as = "section",
  staggered = false,
  children,
  ...rest
}: Props) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-15% 0px -10% 0px" }}
      variants={staggered ? stagger : fadeUp}
      {...rest}
    >
      {children}
    </Tag>
  );
}
