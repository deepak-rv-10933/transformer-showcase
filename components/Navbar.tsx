"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 50);
  });

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-10 md:py-5 transition-colors duration-500"
      style={{
        backgroundColor: scrolled
          ? "rgba(11, 11, 11, 0.7)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div
        className="text-sm md:text-base tracking-[0.3em] uppercase"
        style={{ fontFamily: "var(--font-orbitron), sans-serif" }}
      >
        <span className="text-[var(--color-text-primary)]">CTS</span>
        <span className="text-[var(--color-accent-metal)] ml-1">.</span>
      </div>

      <a
        href="#contact"
        className="text-xs md:text-sm tracking-[0.2em] uppercase px-4 py-2 border transition-all duration-300 hover:bg-[var(--color-accent-metal)] hover:border-[var(--color-accent-metal)] hover:text-white"
        style={{
          fontFamily: "var(--font-rajdhani), sans-serif",
          borderColor: "var(--color-neutral-steel)",
          color: "var(--color-text-muted)",
        }}
      >
        INQUIRE
      </a>
    </motion.nav>
  );
}
