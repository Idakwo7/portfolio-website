"use client";

import { motion } from "motion/react";

/**
 * A template re-mounts on every navigation (unlike a layout), so this is where
 * the per-page enter animation lives — content fades and lifts in each time you
 * arrive from a launcher card or another page.
 */
export default function SiteTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
