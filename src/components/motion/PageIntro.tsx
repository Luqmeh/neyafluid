"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function PageIntro({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  const parent = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
  };
  const item = {
    hidden: { y: 20 },
    show: { y: 0, transition: { duration: 0.65, ease } },
  };

  return (
    <motion.header variants={parent} initial="hidden" animate="show">
      <motion.p variants={item} className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">
        {eyebrow}
      </motion.p>
      <motion.h1
        variants={item}
        className="mt-3 max-w-4xl break-words font-display text-5xl font-semibold leading-[0.92] tracking-tight text-navy sm:text-7xl"
      >
        {title}
      </motion.h1>
      {lede ? (
        <motion.p variants={item} className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          {lede}
        </motion.p>
      ) : null}
      {children ? <motion.div variants={item}>{children}</motion.div> : null}
    </motion.header>
  );
}
