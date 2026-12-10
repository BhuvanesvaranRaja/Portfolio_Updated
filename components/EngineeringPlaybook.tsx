"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  CheckCircle2,
  Database,
  Gauge,
  GitBranch,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

const PLAYBOOK_PILLARS = [
  {
    title: "API & Security Architecture",
    metric: "JWT · OAuth · RBAC",
    summary:
      "Secured REST APIs with RBAC, OpenAPI/Swagger docs, and Mongoose/Prisma schemas.",
    icon: Lock,
  },
  {
    title: "Performance & State Caching",
    metric: "62 → 90+ Lighthouse",
    summary:
      "Code splitting & memoization (~35% smaller bundles) plus React Query caching (~40% fewer API calls).",
    icon: Gauge,
  },
  {
    title: "Data-Heavy Dashboards",
    metric: "10,000+ Records",
    summary:
      "Optimised MySQL schemas and server-side pagination for 10,000+ records and 5,000+ image galleries.",
    icon: Database,
  },
  {
    title: "CI/CD, Testing & Quality",
    metric: "GitHub Actions · E2E",
    summary:
      "Automated pipelines with TestCafe, Vitest, React Testing Library, and React Profiler.",
    icon: GitBranch,
  },
];

interface McpTool {
  name: string;
  scope: "staff" | "admin";
  description: string;
}

const MCP_TOOLS: McpTool[] = [
  {
    name: "patients.readProfile",
    scope: "staff",
    description: "Fetch patient demographics & visit history",
  },
  {
    name: "appointments.schedule",
    scope: "staff",
    description: "Book or reschedule patient appointment slots",
  },
  {
    name: "billing.issueInvoice",
    scope: "admin",
    description: "Generate & approve hospital billing records",
  },
  {
    name: "rbac.updatePermissions",
    scope: "admin",
    description: "Modify staff & admin access scopes",
  },
];

export default function EngineeringPlaybook() {
  const [role, setRole] = useState<"staff" | "admin">("staff");
  const [selectedTool, setSelectedTool] = useState<string>(MCP_TOOLS[0].name);
  const sectionRef = useRef<HTMLElement>(null);

  const activeTool =
    MCP_TOOLS.find((t) => t.name === selectedTool) ?? MCP_TOOLS[0];
  const isAllowed = role === "admin" || activeTool.scope === "staff";

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-playbook-card]", {
          y: 22,
          opacity: 0,
          duration: 0.5,
          stagger: 0.09,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-playbook-grid]",
            start: "top 84%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="playbook"
      className="py-20 px-5 sm:px-8 border-b border-border"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Engineering Playbook
          </h2>
          <p className="text-muted text-base">
            How I architect, optimise, test, and ship production web platforms.
          </p>
        </div>

        <div
          data-playbook-grid
          className="grid lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {PLAYBOOK_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <SpotlightCard
                  key={pillar.title}
                  data-playbook-card
                  className="p-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="p-2 rounded-lg bg-accent/10 text-accent">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] text-accent">
                        {pillar.metric}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>

          {/* Interactive Scoped MCP + RBAC Explorer (from Medizura HMS) */}
          <SpotlightCard
            data-playbook-card
            className="lg:col-span-5 p-6 space-y-5"
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-border">
              <div>
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-accent" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-ink">
                    Scoped MCP Tool Explorer
                  </h3>
                </div>
                <p className="text-xs text-muted mt-1">
                  Interactive RBAC simulation from Medizura HMS
                </p>
              </div>

              <div
                role="group"
                aria-label="Select active role"
                className="inline-flex rounded-md border border-border bg-canvas p-0.5 text-xs font-mono shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setRole("staff")}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    role === "staff"
                      ? "bg-accent text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  staff
                </button>
                <button
                  type="button"
                  onClick={() => setRole("admin")}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    role === "admin"
                      ? "bg-accent text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  admin
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {MCP_TOOLS.map((tool) => {
                const selected = tool.name === activeTool.name;
                const permitted = role === "admin" || tool.scope === "staff";
                return (
                  <button
                    key={tool.name}
                    type="button"
                    onClick={() => setSelectedTool(tool.name)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg border text-left transition-colors ${
                      selected
                        ? "border-accent bg-accent/10"
                        : "border-border bg-canvas/60 hover:border-accent/40"
                    }`}
                  >
                    <div>
                      <div className="font-mono text-xs font-medium text-ink">
                        {tool.name}
                      </div>
                      <div className="text-[11px] text-muted mt-0.5">
                        {tool.description}
                      </div>
                    </div>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded border shrink-0 ${
                        permitted
                          ? "border-border text-ink bg-surface"
                          : "border-accent/50 text-accent bg-accent/10"
                      }`}
                    >
                      {permitted ? "Allowed" : "Admin Only"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-lg border border-border bg-canvas p-3.5 font-mono text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-muted">
                  role=<span className="text-ink">{role}</span> · tool=
                  <span className="text-ink">{activeTool.name}</span>
                </span>
                {isAllowed ? (
                  <span className="inline-flex items-center gap-1 text-emerald-500">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    200 OK
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-accent">
                    <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                    403 Forbidden
                  </span>
                )}
              </div>
              <p className="text-[11px] text-muted flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                {isAllowed
                  ? "MCP tool execution permitted for current role scope."
                  : "Blocked by RBAC policy — AI actions cannot bypass staff permissions."}
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
