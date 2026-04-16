"use client";

import { MotionValue, useMotionValueEvent } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

interface Props {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
}

export default function TransformerScrollCanvas({
  scrollYProgress,
  totalFrames,
  imageFolderPath,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  // Preload all frames
  useEffect(() => {
    let cancelled = false;
    const images: HTMLImageElement[] = new Array(totalFrames);
    let loadedCount = 0;

    const onLoad = () => {
      loadedCount++;
      if (!cancelled) {
        setLoadProgress(Math.round((loadedCount / totalFrames) * 100));
      }
      if (loadedCount === totalFrames && !cancelled) {
        imagesRef.current = images;
        setLoaded(true);
      }
    };

    for (let i = 0; i < totalFrames; i++) {
      const img = new Image();
      img.src = `${imageFolderPath}${i + 1}.jpg`;
      img.onload = onLoad;
      img.onerror = onLoad; // count errors to avoid stalling
      images[i] = img;
    }

    return () => {
      cancelled = true;
    };
  }, [totalFrames, imageFolderPath]);

  // Draw a frame with object-fit: contain logic + HiDPI
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const images = imagesRef.current;
    const img = images[frameIndex];
    if (!img || !img.naturalWidth) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const displayW = canvas.clientWidth;
    const displayH = canvas.clientHeight;

    // Only resize if needed
    if (canvas.width !== displayW * dpr || canvas.height !== displayH * dpr) {
      canvas.width = displayW * dpr;
      canvas.height = displayH * dpr;
      ctx.scale(dpr, dpr);
    }

    ctx.clearRect(0, 0, displayW, displayH);

    // object-fit: contain
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = displayW / displayH;

    let drawW: number, drawH: number, offsetX: number, offsetY: number;

    if (imgAspect > canvasAspect) {
      drawW = displayW;
      drawH = displayW / imgAspect;
      offsetX = 0;
      offsetY = (displayH - drawH) / 2;
    } else {
      drawH = displayH;
      drawW = displayH * imgAspect;
      offsetX = (displayW - drawW) / 2;
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }, []);

  // Sync scroll → frame
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const index = Math.min(
      Math.floor(v * totalFrames),
      totalFrames - 1
    );
    if (index !== frameIndexRef.current) {
      frameIndexRef.current = index;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => drawFrame(index));
    }
  });

  // Draw first frame once loaded
  useEffect(() => {
    if (loaded) {
      drawFrame(0);
    }
  }, [loaded, drawFrame]);

  // Handle resize
  useEffect(() => {
    if (!loaded) return;

    const handleResize = () => {
      drawFrame(frameIndexRef.current);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [loaded, drawFrame]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
        style={{ imageRendering: "auto" }}
      />

      {/* Loading state */}
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[var(--color-base-dark)] z-30">
          <div
            className="text-xs tracking-[0.3em] uppercase mb-4"
            style={{
              fontFamily: "var(--font-orbitron), sans-serif",
              color: "var(--color-text-muted)",
            }}
          >
            LOADING SEQUENCE
          </div>
          <div className="w-48 h-[2px] bg-[var(--color-neutral-carbon)] overflow-hidden">
            <div
              className="h-full bg-[var(--color-accent-metal)] transition-all duration-200"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
          <div
            className="text-xs mt-2"
            style={{
              fontFamily: "var(--font-rajdhani), sans-serif",
              color: "var(--color-text-muted)",
            }}
          >
            {loadProgress}%
          </div>
        </div>
      )}

      {/* Accessibility: screen reader description */}
      <div className="sr-only" role="img" aria-label="Cinematic transformation sequence: A mechanical truck transforms step-by-step into a humanoid robot across 204 frames, controlled by scrolling.">
        <p>This section contains a scroll-driven animation showing a truck transforming into a robot. Scroll to progress through the transformation.</p>
      </div>
    </>
  );
}
