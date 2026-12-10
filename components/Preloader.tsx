"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const STATUS_STAGES = [
  { at: 0, text: "Loading Portfolio" },
  { at: 30, text: "Mounting Projects & Stack" },
  { at: 68, text: "Preparing Experience" },
  { at: 96, text: "Welcome" },
];

const COIL_COUNT = 10;

interface Mote {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  alpha: number;
}

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [percent, setPercent] = useState(0);
  const [status, setStatus] = useState(STATUS_STAGES[0].text);

  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const outerTurbineRef = useRef<SVGGElement>(null);
  const innerTurbineRef = useRef<SVGGElement>(null);
  const coreTriangleRef = useRef<SVGGElement>(null);
  const shockwaveRef = useRef<HTMLDivElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const surgeRef = useRef(false);

  const handleSkip = () => {
    if (!overlayRef.current) {
      setDone(true);
      return;
    }
    gsap.killTweensOf("*");
    document.body.style.overflow = "";
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.35,
      ease: "power2.out",
      onComplete: () => setDone(true),
    });
  };

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      setDone(true);
      return;
    }

    document.body.style.overflow = "hidden";

    // Canvas magnetic energy motes drawn into the Arc Reactor core
    const canvas = canvasRef.current;
    let rafId = 0;
    if (canvas) {
      const ctx2d = canvas.getContext("2d");
      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      resize();
      window.addEventListener("resize", resize);

      const motes: Mote[] = Array.from({ length: 42 }).map(() => ({
        angle: Math.random() * Math.PI * 2,
        radius: 130 + Math.random() * 260,
        speed: 0.9 + Math.random() * 1.4,
        size: 1.2 + Math.random() * 1.8,
        alpha: 0.25 + Math.random() * 0.55,
      }));

      const renderMotes = () => {
        if (!ctx2d) return;
        ctx2d.clearRect(0, 0, canvas.width, canvas.height);

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const accent = getComputedStyle(document.documentElement)
          .getPropertyValue("--color-accent")
          .trim()
          .split(" ")
          .join(", ");

        for (const m of motes) {
          if (surgeRef.current) {
            m.radius += m.speed * 7;
            m.alpha *= 0.93;
          } else {
            m.radius -= m.speed;
            m.angle += 0.008;
            if (m.radius < 28) {
              m.radius = 220 + Math.random() * 180;
              m.angle = Math.random() * Math.PI * 2;
            }
          }

          const x = cx + Math.cos(m.angle) * m.radius;
          const y = cy + Math.sin(m.angle) * m.radius;

          ctx2d.beginPath();
          ctx2d.arc(x, y, m.size, 0, Math.PI * 2);
          ctx2d.fillStyle = `rgba(${accent || "239, 68, 68"}, ${m.alpha})`;
          ctx2d.fill();
        }

        rafId = requestAnimationFrame(renderMotes);
      };

      rafId = requestAnimationFrame(renderMotes);

      const cleanupResize = () => {
        window.removeEventListener("resize", resize);
        cancelAnimationFrame(rafId);
      };

      const progressObj = { value: 0 };
      const circumference = 2 * Math.PI * 116;

      const ctx = gsap.context(() => {
        if (arcRef.current) {
          gsap.set(arcRef.current, {
            strokeDasharray: circumference,
            strokeDashoffset: circumference,
          });
        }

        if (outerTurbineRef.current) {
          gsap.to(outerTurbineRef.current, {
            rotation: 360,
            transformOrigin: "150px 150px",
            duration: 16,
            repeat: -1,
            ease: "none",
          });
        }

        if (innerTurbineRef.current) {
          gsap.to(innerTurbineRef.current, {
            rotation: -360,
            transformOrigin: "150px 150px",
            duration: 10,
            repeat: -1,
            ease: "none",
          });
        }

        const tl = gsap.timeline();

        tl.from(contentRef.current, {
          opacity: 0,
          scale: 0.94,
          duration: 0.45,
          ease: "power3.out",
        });

        tl.to(
          progressObj,
          {
            value: 100,
            duration: 1.65,
            ease: "power2.inOut",
            onUpdate: () => {
              const p = Math.round(progressObj.value);
              setPercent(p);

              const stage = [...STATUS_STAGES]
                .reverse()
                .find((s) => p >= s.at);
              if (stage) setStatus(stage.text);

              if (arcRef.current) {
                const offset = circumference - (p / 100) * circumference;
                arcRef.current.style.strokeDashoffset = String(offset);
              }
            },
          },
          "-=0.15"
        );

        // 100% Energy Surge + Radial Shockwave
        tl.call(() => {
          surgeRef.current = true;
        });

        if (shockwaveRef.current) {
          tl.fromTo(
            shockwaveRef.current,
            { scale: 0.3, opacity: 0.9 },
            {
              scale: 4.5,
              opacity: 0,
              duration: 0.65,
              ease: "power2.out",
            },
            "<"
          );
        }

        if (coreTriangleRef.current) {
          tl.to(
            coreTriangleRef.current,
            {
              scale: 1.14,
              transformOrigin: "150px 154px",
              duration: 0.25,
              yoyo: true,
              repeat: 1,
              ease: "power2.inOut",
            },
            "<"
          );
        }

        tl.to(contentRef.current, {
          opacity: 0,
          scale: 1.08,
          duration: 0.3,
          ease: "power2.in",
        }).to(
          overlayRef.current,
          {
            yPercent: -100,
            duration: 0.65,
            ease: "power4.inOut",
            onComplete: () => {
              document.body.style.overflow = "";
              setDone(true);
            },
          },
          "-=0.12"
        );
      }, overlayRef);

      return () => {
        document.body.style.overflow = "";
        cleanupResize();
        ctx.revert();
      };
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  if (done) return null;

  const activeCoils = Math.ceil((percent / 100) * COIL_COUNT);

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[90] bg-canvas text-ink flex flex-col justify-between p-6 sm:p-10 select-none overflow-hidden"
    >
      {/* Magnetic Energy Motes Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Dynamic reactor glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-3xl transition-opacity duration-200"
        style={{
          opacity: 0.12 + (percent / 100) * 0.28,
          background:
            "radial-gradient(circle, rgb(var(--color-accent)) 0%, transparent 65%)",
        }}
      />

      {/* 100% Radial Shockwave Ring */}
      <div
        ref={shockwaveRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border-2 border-accent opacity-0"
      />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between text-xs font-mono text-muted">
        <span className="text-ink font-medium tracking-wide">
          BHUVANESVARAN R
        </span>
        <span>FULL-STACK DEVELOPER</span>
      </div>

      {/* Central Arc Reactor Visual */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-center gap-7 my-auto"
      >
        <div className="relative w-[270px] h-[270px] sm:w-[300px] sm:h-[300px] flex items-center justify-center">
          <svg
            viewBox="0 0 300 300"
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <filter
                id="reactor-glow"
                x="-40%"
                y="-40%"
                width="180%"
                height="180%"
              >
                <feGaussianBlur stdDeviation="4.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <circle
              cx="150"
              cy="150"
              r="134"
              fill="none"
              stroke="rgb(var(--color-border))"
              strokeWidth="2"
            />

            <g ref={outerTurbineRef}>
              <circle
                cx="150"
                cy="150"
                r="126"
                fill="none"
                stroke="rgb(var(--color-border))"
                strokeWidth="1"
                strokeDasharray="3 9"
              />
            </g>

            <g>
              {Array.from({ length: COIL_COUNT }).map((_, i) => {
                const angle = (i * 360) / COIL_COUNT - 90;
                const lit = i < activeCoils;
                return (
                  <g key={i} transform={`rotate(${angle} 150 150)`}>
                    <rect
                      x="142"
                      y="32"
                      width="16"
                      height="24"
                      rx="3"
                      fill={
                        lit
                          ? "rgb(var(--color-accent))"
                          : "rgb(var(--color-surface))"
                      }
                      stroke={
                        lit
                          ? "rgb(var(--color-accent))"
                          : "rgb(var(--color-border))"
                      }
                      strokeWidth="1.5"
                      filter={lit ? "url(#reactor-glow)" : undefined}
                      style={{
                        transition: "fill 0.15s ease, stroke 0.15s ease",
                      }}
                    />
                  </g>
                );
              })}
            </g>

            <circle
              cx="150"
              cy="150"
              r="116"
              fill="none"
              stroke="rgb(var(--color-border) / 0.5)"
              strokeWidth="1.5"
            />
            <circle
              ref={arcRef}
              cx="150"
              cy="150"
              r="116"
              fill="none"
              stroke="rgb(var(--color-accent))"
              strokeWidth="3"
              strokeLinecap="round"
              transform="rotate(-90 150 150)"
              filter="url(#reactor-glow)"
            />

            <g ref={innerTurbineRef}>
              <circle
                cx="150"
                cy="150"
                r="76"
                fill="none"
                stroke="rgb(var(--color-accent) / 0.4)"
                strokeWidth="1.5"
                strokeDasharray="18 10"
              />
              <circle
                cx="150"
                cy="150"
                r="66"
                fill="none"
                stroke="rgb(var(--color-border))"
                strokeWidth="1"
              />
            </g>

            <g ref={coreTriangleRef} filter="url(#reactor-glow)">
              <polygon
                points="150,194 110,124 190,124"
                fill="rgb(var(--color-surface))"
                stroke="rgb(var(--color-accent))"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <polygon
                points="150,180 123,132 177,132"
                fill="rgb(var(--color-accent))"
                fillOpacity={0.25 + (percent / 100) * 0.75}
                stroke="#FFFFFF"
                strokeOpacity={0.3 + (percent / 100) * 0.6}
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <circle
                cx="150"
                cy="149"
                r="6"
                fill="#FFFFFF"
                fillOpacity={0.4 + (percent / 100) * 0.6}
              />
            </g>
          </svg>
        </div>

        <div className="text-center space-y-1.5">
          <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight tabular-nums text-ink">
            {String(percent).padStart(2, "0")}
            <span className="text-accent text-2xl sm:text-3xl ml-0.5">%</span>
          </div>
          <p className="font-mono text-xs text-muted tracking-widest uppercase">
            {status}
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 flex items-center justify-end text-xs font-mono text-muted">
        <button
          type="button"
          onClick={handleSkip}
          className="px-3 py-1 rounded border border-border bg-surface text-ink hover:border-accent/60 hover:text-accent transition-colors"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
