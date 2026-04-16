"use client";

import { MotionValue, motion, useTransform } from "framer-motion";
import { HUD_PHASES, SEQUENCE_CONFIG } from "@/data/transformerData";

interface Props {
  scrollYProgress: MotionValue<number>;
}

function HUDBlock({
  phase,
  scrollYProgress,
}: {
  phase: (typeof HUD_PHASES)[number];
  scrollYProgress: MotionValue<number>;
}) {
  const [start, end] = phase.range;
  const fadeIn = start;
  const fullIn = start + (end - start) * 0.15;
  const fullOut = end - (end - start) * 0.15;
  const fadeOut = end;

  const opacity = useTransform(
    scrollYProgress,
    [fadeIn, fullIn, fullOut, fadeOut],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [fadeIn, fullIn, fullOut, fadeOut],
    [12, 0, 0, -8]
  );

  const positionClasses: Record<string, string> = {
    "top-left": "top-16 left-6 md:top-20 md:left-10",
    "top-right": "top-16 right-6 md:top-20 md:right-10",
    "bottom-left": "bottom-16 left-6 md:bottom-20 md:left-10",
    "bottom-right": "bottom-16 right-6 md:bottom-20 md:right-10",
    "center-left": "top-1/2 left-6 -translate-y-1/2 md:left-10",
    "center-right": "top-1/2 right-6 -translate-y-1/2 md:right-10",
  };

  const isTitle =
    phase.id === "hero-title" || phase.id === "arrival-statement";

  return (
    <motion.div
      className={`absolute ${positionClasses[phase.position]} max-w-xs md:max-w-sm`}
      style={{ opacity, y }}
    >
      {phase.lines.map((line, i) => (
        <div
          key={i}
          className={
            isTitle
              ? "text-2xl md:text-4xl lg:text-5xl font-bold tracking-[0.08em] leading-tight"
              : "text-xs md:text-sm tracking-[0.2em] uppercase leading-relaxed"
          }
          style={{
            fontFamily: isTitle
              ? "var(--font-orbitron), sans-serif"
              : "var(--font-rajdhani), sans-serif",
            color: isTitle
              ? "var(--color-text-primary)"
              : "var(--color-text-muted)",
          }}
        >
          {line}
        </div>
      ))}
    </motion.div>
  );
}

function FrameCounter({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  const opacity = useTransform(
    scrollYProgress,
    [0.05, 0.1, 0.9, 0.95],
    [0, 0.4, 0.4, 0]
  );

  const frameIndex = useTransform(scrollYProgress, (v) =>
    Math.min(
      Math.floor(v * SEQUENCE_CONFIG.totalFrames) + 1,
      SEQUENCE_CONFIG.totalFrames
    )
  );

  const progressWidth = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  return (
    <motion.div
      className="absolute bottom-6 left-6 md:bottom-8 md:left-10"
      style={{ opacity }}
    >
      <div className="flex items-center gap-3">
        <motion.span
          className="text-xs tracking-[0.15em] tabular-nums"
          style={{
            fontFamily: "var(--font-rajdhani), sans-serif",
            color: "var(--color-text-muted)",
          }}
        >
          {/* Workaround: render via useTransform */}
          <FrameCounterText frameIndex={frameIndex} />
        </motion.span>

        <div className="w-20 h-[1px] bg-[var(--color-neutral-carbon)] overflow-hidden">
          <motion.div
            className="h-full bg-[var(--color-accent-metal)]"
            style={{ width: progressWidth }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function FrameCounterText({
  frameIndex,
}: {
  frameIndex: MotionValue<number>;
}) {
  const text = useTransform(
    frameIndex,
    (v) =>
      `${String(Math.round(v)).padStart(3, "0")} / ${SEQUENCE_CONFIG.totalFrames}`
  );

  return <motion.span>{text}</motion.span>;
}

// Edge decorators
function HUDEdgeLines({
  scrollYProgress,
}: {
  scrollYProgress: MotionValue<number>;
}) {
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.9, 1],
    [0, 0.15, 0.15, 0]
  );

  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      {/* Corner brackets */}
      <div className="absolute top-8 left-6 md:top-12 md:left-10 w-6 h-6 border-l border-t border-[var(--color-neutral-steel)]" />
      <div className="absolute top-8 right-6 md:top-12 md:right-10 w-6 h-6 border-r border-t border-[var(--color-neutral-steel)]" />
      <div className="absolute bottom-8 left-6 md:bottom-12 md:left-10 w-6 h-6 border-l border-b border-[var(--color-neutral-steel)]" />
      <div className="absolute bottom-8 right-6 md:bottom-12 md:right-10 w-6 h-6 border-r border-b border-[var(--color-neutral-steel)]" />
    </motion.div>
  );
}

export default function TransformerExperience({ scrollYProgress }: Props) {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-10"
      aria-hidden="true"
    >
      {/* Subtle vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(11,11,11,0.6) 100%)",
        }}
      />

      {/* Edge decorations */}
      <HUDEdgeLines scrollYProgress={scrollYProgress} />

      {/* HUD phases */}
      {HUD_PHASES.map((phase) => (
        <HUDBlock
          key={phase.id}
          phase={phase}
          scrollYProgress={scrollYProgress}
        />
      ))}

      {/* Frame counter */}
      <FrameCounter scrollYProgress={scrollYProgress} />
    </div>
  );
}
