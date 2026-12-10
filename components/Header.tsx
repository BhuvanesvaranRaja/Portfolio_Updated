"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Code2,
  Command,
  Menu,
  Moon,
  Palette,
  Sun,
  X,
} from "lucide-react";
import CommandPalette from "./CommandPalette";

export type PaletteId =
  | "crimson"
  | "cobalt"
  | "emerald"
  | "amber"
  | "violet"
  | "cyan";

export const PALETTES: { id: PaletteId; label: string; swatch: string }[] = [
  { id: "crimson", label: "Crimson", swatch: "#EF4444" },
  { id: "cobalt", label: "Cobalt", swatch: "#3B82F6" },
  { id: "emerald", label: "Emerald", swatch: "#10B981" },
  { id: "amber", label: "Amber", swatch: "#F59E0B" },
  { id: "violet", label: "Violet", swatch: "#8B5CF6" },
  { id: "cyan", label: "Cyan", swatch: "#06B6D4" },
];

const NAV_ITEMS = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#credentials", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [palette, setPalette] = useState<PaletteId>("crimson");
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const dark = savedTheme ? savedTheme === "dark" : true;
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);

    const savedPalette = localStorage.getItem("palette") as PaletteId | null;
    if (savedPalette && PALETTES.some((p) => p.id === savedPalette)) {
      setPalette(savedPalette);
      document.documentElement.setAttribute("data-palette", savedPalette);
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
  };

  const selectPalette = (next: PaletteId) => {
    setPalette(next);
    document.documentElement.setAttribute("data-palette", next);
    localStorage.setItem("palette", next);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        setIsSettingsOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (
        settingsRef.current &&
        !settingsRef.current.contains(e.target as Node)
      ) {
        setIsSettingsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 pointer-events-none">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:pointer-events-auto focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded-md focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      <div
        className={`pointer-events-auto max-w-[1360px] mx-auto h-14 px-4 sm:px-5 rounded-xl flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "bg-surface/85 backdrop-blur-xl border border-border shadow-lg shadow-black/20"
            : "bg-transparent border border-transparent"
        }`}
      >
        <a
          href="#home"
          className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-ink hover:text-accent transition-colors"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-accent text-white">
            <Code2 className="w-4 h-4" aria-hidden="true" />
          </span>
          <span>Bhuvanesvaran R</span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}

          <div className="h-4 w-px bg-border" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setIsPaletteOpen(true)}
            aria-label="Open quick navigation menu (Ctrl+K)"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-surface text-xs font-mono text-muted hover:text-ink hover:border-accent/60 transition-colors"
          >
            <Command className="w-3.5 h-3.5" aria-hidden="true" />
            <span>K</span>
          </button>

          {/* Theme & Color Palette Settings */}
          <div ref={settingsRef} className="relative">
            <button
              type="button"
              onClick={() => setIsSettingsOpen((prev) => !prev)}
              aria-expanded={isSettingsOpen}
              aria-label="Appearance settings"
              title="Theme & Color Palette"
              className="p-2 rounded-lg border border-border bg-surface text-ink hover:border-accent/60 hover:text-accent transition-colors"
            >
              <Palette className="w-4 h-4" aria-hidden="true" />
            </button>

            {isSettingsOpen && (
              <div
                role="dialog"
                aria-label="Appearance settings"
                className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-surface p-3 shadow-2xl space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-border">
                  <span className="text-xs font-medium text-ink">Mode</span>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border bg-canvas text-xs text-ink hover:border-accent/60 transition-colors"
                  >
                    {isDark ? (
                      <>
                        <Sun className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                        <span>Light</span>
                      </>
                    ) : (
                      <>
                        <Moon className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                        <span>Dark</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-muted">
                    Color Palette
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {PALETTES.map((p) => {
                      const active = palette === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => selectPalette(p.id)}
                          className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md border text-xs transition-colors ${
                            active
                              ? "border-accent bg-accent/10 text-ink font-medium"
                              : "border-border bg-canvas text-muted hover:text-ink"
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: p.swatch }}
                              aria-hidden="true"
                            />
                            <span>{p.label}</span>
                          </span>
                          {active && (
                            <Check className="w-3 h-3 text-accent" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="/assets/Bhuvaneshvaran_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 rounded-lg border border-border bg-surface text-ink hover:border-accent/60 transition-colors"
          >
            {isDark ? (
              <Sun className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Moon className="w-5 h-5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="p-2 rounded-lg border border-border bg-surface text-ink hover:border-accent/60 transition-colors"
          >
            {isMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="pointer-events-auto md:hidden mt-2 max-w-[1360px] mx-auto rounded-xl border border-border bg-surface/95 backdrop-blur-xl px-5 py-4 space-y-3 shadow-xl"
        >
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 text-base text-muted hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-border space-y-2">
            <span className="block text-xs text-muted">Color Palette</span>
            <div className="grid grid-cols-3 gap-1.5">
              {PALETTES.map((p) => {
                const active = palette === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => selectPalette(p.id)}
                    className={`flex items-center justify-center gap-1.5 py-1.5 rounded-md border text-xs ${
                      active
                        ? "border-accent bg-accent/10 text-ink font-medium"
                        : "border-border bg-canvas text-muted"
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: p.swatch }}
                      aria-hidden="true"
                    />
                    <span>{p.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-1">
            <a
              href="/assets/Bhuvaneshvaran_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors"
            >
              <span>Resume (PDF)</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        palette={palette}
        onSelectPalette={selectPalette}
      />
    </header>
  );
}
