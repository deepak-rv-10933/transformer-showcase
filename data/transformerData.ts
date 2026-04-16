export interface HUDPhase {
  id: string;
  range: [number, number];
  lines: string[];
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center-left" | "center-right";
}

export const SEQUENCE_CONFIG = {
  totalFrames: 204,
  folder: "/images/transformer-sequence/",
  scrollLength: "500vh",
} as const;

export const HUD_PHASES: HUDPhase[] = [
  // ── Hero — Presence (0%–30%) ──
  {
    id: "hero-title",
    range: [0, 0.12],
    lines: ["TRANSFORMATION", "SEQUENCE"],
    position: "center-left",
  },
  {
    id: "hero-subtitle",
    range: [0.06, 0.22],
    lines: ["Frame-by-frame cinematic direction"],
    position: "bottom-left",
  },
  {
    id: "hero-sys",
    range: [0.15, 0.30],
    lines: ["SYS://INIT", "LOADING SEQUENCE…"],
    position: "top-right",
  },

  // ── Transformation — Peak (30%–75%) ──
  {
    id: "transform-engage",
    range: [0.30, 0.42],
    lines: ["CORE ENGAGED", "STRUCTURAL SHIFT"],
    position: "top-left",
  },
  {
    id: "transform-mid",
    range: [0.42, 0.55],
    lines: ["RECONFIGURING", "TORQUE APPLIED"],
    position: "bottom-right",
  },
  {
    id: "transform-peak",
    range: [0.55, 0.68],
    lines: ["MORPHOLOGY: ACTIVE", "FRAME LOCK"],
    position: "center-right",
  },
  {
    id: "transform-finalize",
    range: [0.68, 0.78],
    lines: ["STABILIZING", "FORM COMPLETE"],
    position: "top-right",
  },

  // ── Arrival — Robot (75%–100%) ──
  {
    id: "arrival-statement",
    range: [0.78, 0.92],
    lines: ["CINEMATIC", "TRANSFORMATION"],
    position: "center-left",
  },
  {
    id: "arrival-credit",
    range: [0.88, 1.0],
    lines: ["Directed by Deepak", "deepak.dev"],
    position: "bottom-right",
  },
];

export const SPEC_ITEMS = [
  { label: "FRAMES", value: "204" },
  { label: "RESOLUTION", value: "4K RETINA" },
  { label: "RENDER", value: "CANVAS 2D" },
  { label: "SYNC", value: "SCROLL-DRIVEN" },
  { label: "DURATION", value: "500VH" },
  { label: "DIRECTION", value: "FRAME-LOCK" },
];

export const FEATURES = [
  {
    title: "Scroll-Driven Cinema",
    description:
      "Every pixel of scroll maps to a precise frame — no video, no compromise. Pure canvas rendering at device-native resolution.",
  },
  {
    title: "High-DPI Rendering",
    description:
      "Canvas scales to devicePixelRatio for Retina and 4K displays. Every mechanical detail stays razor-sharp.",
  },
  {
    title: "HUD Overlay System",
    description:
      "Minimal, non-invasive heads-up display with phase-aware content. Text transitions are scroll-synced with heavy easing.",
  },
  {
    title: "Cinematic Pacing",
    description:
      "500vh of scroll space gives the transformation room to breathe. Aggressive yet deliberate — every frame earns its place.",
  },
];
