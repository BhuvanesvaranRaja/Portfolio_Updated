"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, GraduationCap } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

const EDUCATION = [
  {
    degree: "M.Sc Computer Science",
    institution: "Dr. N.G.P Arts & Science College",
    period: "2021 – 2023",
  },
  {
    degree: "B.Sc Computer Science",
    institution: "Dr. N.G.P Arts & Science College",
    period: "2018 – 2021",
  },
];

const CERTIFICATIONS = [
  {
    title: "Full-Stack Web Development",
    issuer: "UpGrad",
    year: "2024",
  },
  {
    title: "NCAT — National Level Top 10 Rank",
    issuer: "National Creativity Aptitude Test",
    year: "2023",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-credential-card]", {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-credentials-grid]",
            start: "top 85%",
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
      id="credentials"
      className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border"
    >
      <div className="max-w-[1360px] mx-auto space-y-12">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Education & Certifications
          </h2>
          <p className="text-muted text-base">
            Academic foundation in computer science and verified credentials.
          </p>
        </div>

        <div data-credentials-grid className="grid md:grid-cols-2 gap-6">
          <SpotlightCard data-credential-card className="p-6">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 pb-3 border-b border-border">
                <span className="p-1.5 rounded-md bg-accent/10 text-accent">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-ink">
                  Education
                </h3>
              </div>
              <div className="space-y-5">
                {EDUCATION.map((item) => (
                  <div
                    key={item.degree}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                  >
                    <div>
                      <p className="text-base font-medium text-ink">
                        {item.degree}
                      </p>
                      <p className="text-sm text-muted">{item.institution}</p>
                    </div>
                    <span className="font-mono text-xs text-accent shrink-0">
                      {item.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard data-credential-card className="p-6">
            <div className="space-y-5">
              <div className="flex items-center gap-2.5 pb-3 border-b border-border">
                <span className="p-1.5 rounded-md bg-accent/10 text-accent">
                  <Award className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold text-ink">
                  Certifications & Recognition
                </h3>
              </div>
              <div className="space-y-5">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                  >
                    <div>
                      <p className="text-base font-medium text-ink">
                        {cert.title}
                      </p>
                      <p className="text-sm text-muted">{cert.issuer}</p>
                    </div>
                    <span className="font-mono text-xs text-accent shrink-0">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
