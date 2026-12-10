"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const pointerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<"default" | "pointer" | "project">(
    "default"
  );
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const pointer = pointerRef.current;
    const ring = ringRef.current;
    if (!pointer || !ring) return;

    document.documentElement.classList.add("custom-cursor-active");

    const xRing = gsap.quickTo(ring, "x", {
      duration: 0.14,
      ease: "power2.out",
    });
    const yRing = gsap.quickTo(ring, "y", {
      duration: 0.14,
      ease: "power2.out",
    });

    const onMove = (e: MouseEvent) => {
      pointer.style.transform = `translate3d(${e.clientX - 3}px, ${e.clientY - 2}px, 0)`;
      xRing(e.clientX);
      yRing(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("a, button, [role='tab'], input, textarea")) {
        setVariant("pointer");
      } else if (target.closest("[data-project-card]")) {
        setVariant("project");
      } else {
        setVariant("default");
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] transition-opacity duration-150 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Trailing Aura Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center transition-[width,height,background-color,border-color,transform] duration-200 ${
          variant === "project"
            ? "w-14 h-14 border-accent bg-accent/20 backdrop-blur-[2px]"
            : variant === "pointer"
              ? "w-11 h-11 border-accent bg-accent/15"
              : "w-8 h-8 border-accent/60 bg-accent/[0.05]"
        } ${pressed ? "scale-75" : "scale-100"}`}
      >
        {variant === "project" && (
          <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-ink">
            View
          </span>
        )}
      </div>

      {/* Crisp Custom SVG Pointer (instant 1:1 hardware tracking) */}
      <div
        ref={pointerRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          className={`transition-transform duration-75 ${
            pressed ? "scale-90" : "scale-100"
          }`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
          >
            <path
              d="M4 3L19 10.5L12.2 12.6L9.5 19.5L4 3Z"
              fill="rgb(var(--color-accent))"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
