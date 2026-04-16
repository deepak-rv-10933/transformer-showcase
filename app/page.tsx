"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import TransformerScrollCanvas from "@/components/TransformerScrollCanvas";
import TransformerExperience from "@/components/TransformerExperience";
import { SEQUENCE_CONFIG, SPEC_ITEMS, FEATURES } from "@/data/transformerData";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-[var(--color-base-dark)]">
      <Navbar />

      {/* ── Scroll Sequence ── */}
      <section
        ref={containerRef}
        style={{ height: SEQUENCE_CONFIG.scrollLength }}
        className="relative"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <TransformerScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={SEQUENCE_CONFIG.totalFrames}
            imageFolderPath={SEQUENCE_CONFIG.folder}
          />
          <TransformerExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* ── Post-Sequence Content ── */}
      <div className="relative z-20 bg-[var(--color-base-dark)]">
        {/* Specs Grid */}
        <section className="py-20 md:py-32 px-6 md:px-10">
          <div className="max-w-5xl mx-auto">
            <h2
              className="text-xs tracking-[0.3em] uppercase mb-12"
              style={{
                fontFamily: "var(--font-orbitron), sans-serif",
                color: "var(--color-text-muted)",
              }}
            >
              SPECIFICATIONS
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
              {SPEC_ITEMS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.08,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  <div
                    className="text-[10px] tracking-[0.2em] uppercase mb-1"
                    style={{
                      fontFamily: "var(--font-rajdhani), sans-serif",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    className="text-lg md:text-xl font-semibold tracking-wide"
                    style={{
                      fontFamily: "var(--font-orbitron), sans-serif",
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {item.value}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div className="h-[1px] bg-[var(--color-neutral-carbon)]" />
        </div>

        {/* Features */}
        <section className="py-20 md:py-32 px-6 md:px-10">
          <div className="max-w-5xl mx-auto">
            <h2
              className="text-xs tracking-[0.3em] uppercase mb-16"
              style={{
                fontFamily: "var(--font-orbitron), sans-serif",
                color: "var(--color-text-muted)",
              }}
            >
              PROCESS
            </h2>
            <div className="grid md:grid-cols-2 gap-12 md:gap-16">
              {FEATURES.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.1,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  <h3
                    className="text-base md:text-lg font-semibold tracking-wide mb-3"
                    style={{
                      fontFamily: "var(--font-orbitron), sans-serif",
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-sm md:text-base leading-relaxed"
                    style={{
                      fontFamily: "var(--font-rajdhani), sans-serif",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-5xl mx-auto px-6 md:px-10">
          <div className="h-[1px] bg-[var(--color-neutral-carbon)]" />
        </div>

        {/* Footer / Contact */}
        <footer id="contact" className="py-20 md:py-32 px-6 md:px-10">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <div>
              <div
                className="text-xs tracking-[0.3em] uppercase mb-4"
                style={{
                  fontFamily: "var(--font-orbitron), sans-serif",
                  color: "var(--color-text-muted)",
                }}
              >
                CONTACT
              </div>
              <h2
                className="text-2xl md:text-3xl font-bold tracking-wide"
                style={{
                  fontFamily: "var(--font-orbitron), sans-serif",
                  color: "var(--color-text-primary)",
                }}
              >
                Let&apos;s build something
                <br />
                <span style={{ color: "var(--color-accent-metal)" }}>
                  cinematic.
                </span>
              </h2>
            </div>
            <a
              href="mailto:hello@deepak.dev"
              className="text-sm tracking-[0.15em] uppercase px-6 py-3 border transition-all duration-300 hover:bg-[var(--color-accent-metal)] hover:border-[var(--color-accent-metal)] hover:text-white pointer-events-auto"
              style={{
                fontFamily: "var(--font-rajdhani), sans-serif",
                borderColor: "var(--color-neutral-steel)",
                color: "var(--color-text-muted)",
              }}
            >
              GET IN TOUCH
            </a>
          </div>
          <div className="max-w-5xl mx-auto mt-16 pt-8 border-t border-[var(--color-neutral-carbon)]">
            <div
              className="text-[10px] tracking-[0.2em] uppercase"
              style={{
                fontFamily: "var(--font-rajdhani), sans-serif",
                color: "var(--color-text-muted)",
              }}
            >
              © 2026 Cinematic Transformer Sequence — All rights reserved
            </div>
          </div>
        </footer>
      </div>

      {/* Reduced motion fallback (accessible) */}
      <noscript>
        <div className="p-10 text-center" style={{ color: "#e0e0e0" }}>
          <p>This experience requires JavaScript for the scroll-driven animation. Please enable JavaScript to view the cinematic transformation sequence.</p>
        </div>
      </noscript>
    </main>
  );
}
