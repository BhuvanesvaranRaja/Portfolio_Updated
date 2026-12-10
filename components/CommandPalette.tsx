"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  Moon,
  Palette,
  Phone,
  Search,
  Sun,
  X,
} from "lucide-react";
import { PALETTES, type PaletteId } from "./Header";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  palette: PaletteId;
  onSelectPalette: (palette: PaletteId) => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  isDark,
  onToggleTheme,
  palette,
  onSelectPalette,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState<"email" | "phone" | null>(null);

  useEffect(() => {
    if (!isOpen) setQuery("");
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const copyText = async (text: string, type: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const jumpTo = (id: string) => {
    onClose();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const actions = [
    {
      group: "Navigate",
      label: "Experience & Impact",
      icon: Briefcase,
      onSelect: () => jumpTo("#experience"),
    },
    {
      group: "Navigate",
      label: "Projects & Platforms (7 Projects)",
      icon: Layers,
      onSelect: () => jumpTo("#projects"),
    },
    {
      group: "Navigate",
      label: "Technical Skills",
      icon: Code2,
      onSelect: () => jumpTo("#skills"),
    },
    {
      group: "Navigate",
      label: "Education & Certifications",
      icon: GraduationCap,
      onSelect: () => jumpTo("#credentials"),
    },
    {
      group: "Quick Actions",
      label:
        copied === "email"
          ? "Copied bhuvioffcl07@gmail.com"
          : "Copy Email (bhuvioffcl07@gmail.com)",
      icon: copied === "email" ? Check : Mail,
      onSelect: () => copyText("bhuvioffcl07@gmail.com", "email"),
    },
    {
      group: "Quick Actions",
      label:
        copied === "phone"
          ? "Copied +91 90871 89608"
          : "Copy Phone (+91 90871 89608)",
      icon: copied === "phone" ? Check : Phone,
      onSelect: () => copyText("+919087189608", "phone"),
    },
    {
      group: "Quick Actions",
      label: isDark ? "Switch to Light Mode" : "Switch to Dark Mode",
      icon: isDark ? Sun : Moon,
      onSelect: () => {
        onToggleTheme();
        onClose();
      },
    },
    ...PALETTES.map((p) => ({
      group: "Color Palette",
      label: `Palette: ${p.label}${palette === p.id ? " (Active)" : ""}`,
      icon: Palette,
      onSelect: () => {
        onSelectPalette(p.id);
        onClose();
      },
    })),
    {
      group: "Links",
      label: "Open Resume (PDF)",
      icon: FileText,
      onSelect: () => {
        window.open(
          "/assets/Bhuvaneshvaran_Resume.pdf",
          "_blank",
          "noopener,noreferrer"
        );
        onClose();
      },
    },
    {
      group: "Links",
      label: "Open LinkedIn Profile",
      icon: ArrowUpRight,
      onSelect: () => {
        window.open(
          "https://www.linkedin.com/in/bhuvanesvaranr007",
          "_blank",
          "noopener,noreferrer"
        );
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation and actions"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-xl border border-border bg-surface shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
              <Search className="w-4 h-4 text-muted shrink-0" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, copy email, or open resume..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick menu"
                className="p-1 rounded text-muted hover:text-ink"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-6 text-center text-xs text-muted">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={item.onSelect}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left text-sm text-ink hover:bg-accent/10 hover:text-accent transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-[10px] text-muted">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2 border-t border-border bg-canvas/50 flex items-center justify-between text-[11px] text-muted font-mono">
              <span>Press Esc to close</span>
              <span className="inline-flex items-center gap-1">
                <Copy className="w-3 h-3" aria-hidden="true" />
                Recruiter Quick Menu
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
