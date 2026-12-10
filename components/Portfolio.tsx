"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Expand, X } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  image: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
}

const PROJECTS: Project[] = [
  {
    id: "medizura",
    title: "Medizura HMS",
    subtitle: "Hospital Management System",
    domain: "Healthcare · RBAC & MCP",
    image: "/assets/medizura.png",
    summary:
      "Patient, appointment, and billing platform with staff/admin RBAC views and scoped MCP + LLM tooling.",
    highlights: [
      "Built patient profile, appointments, and billing modules with 2 role-based views (staff, admin), Redux Toolkit state, and Node.js/Express REST APIs with MongoDB schema.",
      "Built an MCP server with LLM APIs exposing scoped tools, so AI actions respect staff/admin permissions.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express",
      "MongoDB",
      "MCP",
      "LLM API",
    ],
  },
  {
    id: "hpd",
    title: "HPD",
    subtitle: "Health Product Declaration Platform",
    domain: "Compliance · 10,000+ Records",
    image: "/assets/hpd.svg",
    summary:
      "Vue.js analytics dashboards over 10,000+ records with server-side pagination and optimised Laravel/MySQL queries.",
    highlights: [
      "Built Vue.js dashboards (search, filters, charts) over 10,000+ records with server-side pagination and filtering, and optimised Laravel/MySQL queries.",
    ],
    technologies: ["Vue.js", "Laravel", "Tailwind", "MySQL"],
  },
  {
    id: "fotofacet",
    title: "FotoFacet",
    subtitle: "Photography Management Software",
    domain: "Media · 5,000+ Image Galleries",
    image: "/assets/fotofacet.jpeg",
    summary:
      "Booking, gallery, and client dashboards with face-matching search across 5,000+ images and payment APIs.",
    highlights: [
      "Built 3 dashboards (booking, gallery, client management) and a face-matching search over galleries of 5,000+ images using lazy loading and pagination, plus Node.js/Express APIs for bookings, uploads, and payments.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
    ],
  },
  {
    id: "website-revamp",
    title: "Company Website Revamp",
    subtitle: "Decoupled SSR Marketing Platform",
    domain: "Marketing · SEO & SSR",
    image: "/assets/sumanas.png",
    summary:
      "Decoupled Next.js SSR front end powered by Strapi CMS for faster load times, SEO, and self-serve publishing.",
    highlights: [
      "Re-architected the site into a decoupled Next.js SSR front end consuming content from Strapi CMS, improving SEO and load time and letting marketing publish without developer support.",
    ],
    technologies: ["Next.js", "Strapi CMS", "Tailwind CSS"],
  },
  {
    id: "shopkart",
    title: "ShopKart",
    subtitle: "E-Commerce Application",
    domain: "E-Commerce · Full-Stack",
    image: "/assets/shopkart.svg",
    summary:
      "Full-stack storefront with product catalog filtering, cart state, checkout flows, and order-tracking APIs.",
    highlights: [
      "Built product catalog browsing, category filtering, shopping cart state, and checkout workflows with responsive UI.",
      "Implemented REST APIs for product management, user authentication, and order tracking.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/BhuvanesvaranRaja/ai_assisted_e-commerce",
  },
  {
    id: "jkans",
    title: "Jkans",
    subtitle: "Hotel Management System",
    domain: "Hospitality · Operations",
    image: "/assets/jkans.svg",
    summary:
      "Room availability, guest check-in/check-out, reservation scheduling, and billing workflows.",
    highlights: [
      "Built room availability, guest check-in/check-out, reservation scheduling, and billing management modules.",
      "Designed structured relational data models and REST endpoints for front-desk and admin operations.",
    ],
    technologies: ["React.js", "Node.js", "Express", "MySQL", "Tailwind CSS"],
    githubUrl: "https://github.com/BhuvanesvaranRaja/hotel-management-sytem",
  },
  {
    id: "urban-clone",
    title: "Urban Clone",
    subtitle: "On-Demand Services Marketplace",
    domain: "Services · Web App",
    image: "/assets/urban-clone.svg",
    summary:
      "Service-booking marketplace UI with category discovery, service listings, and responsive booking flows.",
    highlights: [
      "Built an on-demand home services storefront with category navigation, service cards, and booking flow UI.",
      "Structured reusable React components and responsive layouts across mobile and desktop.",
    ],
    technologies: ["React.js", "JavaScript", "Tailwind CSS"],
    githubUrl: "https://github.com/BhuvanesvaranRaja/Urban_Clone",
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-project-card]", {
          y: 28,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-projects-grid]",
            start: "top 82%",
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
      id="projects"
      className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border"
    >
      <div className="max-w-[1360px] mx-auto space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Projects & Platforms
          </h2>
          <p className="text-muted text-base">
            Visual showcase of production systems and full-stack applications.
          </p>
        </div>

        <div
          data-projects-grid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PROJECTS.map((project, index) => {
            const isHeroWide = index === 0;
            const isDesktopWide = index === 3;
            const spanClass = isHeroWide
              ? "md:col-span-2 lg:col-span-2"
              : isDesktopWide
                ? "lg:col-span-2"
                : "";

            return (
              <SpotlightCard
                key={project.id}
                data-project-card
                className={`group flex flex-col justify-between ${spanClass}`}
              >
                <div
                  className={`flex flex-col h-full justify-between ${
                    isHeroWide || isDesktopWide
                      ? "lg:grid lg:grid-cols-12"
                      : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden border-b border-border bg-canvas ${
                      isHeroWide || isDesktopWide
                        ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:col-span-6 lg:border-b-0 lg:border-r"
                        : "aspect-[16/10] w-full"
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.subtitle}`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="absolute bottom-3 left-3 font-mono text-[11px] px-2.5 py-1 rounded bg-black/75 text-white border border-white/15 backdrop-blur-sm">
                      {project.domain}
                    </span>
                  </div>

                  <div
                    className={`flex flex-col justify-between flex-1 ${
                      isHeroWide || isDesktopWide ? "lg:col-span-6" : ""
                    }`}
                  >
                    <div className="p-5 pb-3 space-y-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-muted mt-0.5">
                          {project.subtitle}
                        </p>
                      </div>
                      {(isHeroWide || isDesktopWide) && (
                        <p className="text-sm text-muted leading-relaxed">
                          {project.summary}
                        </p>
                      )}
                    </div>

                    <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2 py-0.5 rounded bg-canvas border border-border text-ink"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-canvas border border-border text-muted">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-ink transition-colors"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline underline-offset-4"
                        >
                          <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Details</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-xl border border-border bg-surface overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full border-b border-border bg-canvas">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-3 right-3 p-2 rounded-lg border border-white/20 bg-black/70 text-white hover:bg-accent transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <span className="font-mono text-xs text-accent">
                    {selectedProject.domain}
                  </span>
                  <h3
                    id="modal-project-title"
                    className="font-display text-2xl font-bold text-ink mt-1"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-muted">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-muted leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-1 rounded bg-canvas border border-border text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors"
                    >
                      <span>View on GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
