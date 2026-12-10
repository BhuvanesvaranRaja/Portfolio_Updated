"use client";

import React from "react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-surface/50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-base font-semibold text-ink">
            Bhuvanesvaran R
          </p>
          <p className="text-xs text-muted">
            Full-Stack Developer · Coimbatore, Tamil Nadu
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-muted">
          <a
            href="mailto:bhuvioffcl07@gmail.com"
            className="hover:text-ink transition-colors"
          >
            bhuvioffcl07@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/bhuvanesvaranr007"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-xs font-mono px-3 py-1.5 rounded border border-border bg-canvas text-ink hover:border-accent/60 transition-colors"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
