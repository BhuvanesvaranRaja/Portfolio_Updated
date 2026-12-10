"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-contact-panel]", {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-contact-grid]",
            start: "top 85%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:bhuvioffcl07@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section ref={sectionRef} id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1360px] mx-auto space-y-12">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Contact
          </h2>
          <p className="text-muted text-base">
            Immediate joiner, Coimbatore-based. Reach out directly by email,
            phone, or LinkedIn.
          </p>
        </div>

        <div
          data-contact-grid
          className="grid lg:grid-cols-12 gap-8 items-stretch"
        >
          <SpotlightCard
            data-contact-panel
            className="lg:col-span-5 p-6 h-full"
          >
            <div className="h-full flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="p-2 rounded-lg bg-accent/10 text-accent mt-0.5">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-muted mb-0.5">Email</p>
                    <a
                      href="mailto:bhuvioffcl07@gmail.com"
                      className="text-sm sm:text-base font-medium text-ink hover:text-accent transition-colors break-all"
                    >
                      bhuvioffcl07@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("bhuvioffcl07@gmail.com", "email")}
                  aria-label="Copy email address"
                  className="p-2 rounded-md border border-border bg-canvas text-muted hover:text-ink hover:border-accent/50 transition-colors"
                >
                  {copiedField === "email" ? (
                    <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="p-2 rounded-lg bg-accent/10 text-accent mt-0.5">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-muted mb-0.5">Phone</p>
                    <a
                      href="tel:+919087189608"
                      className="text-sm sm:text-base font-medium text-ink hover:text-accent transition-colors"
                    >
                      +91 90871 89608
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("+919087189608", "phone")}
                  aria-label="Copy phone number"
                  className="p-2 rounded-md border border-border bg-canvas text-muted hover:text-ink hover:border-accent/50 transition-colors"
                >
                  {copiedField === "phone" ? (
                    <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-2 rounded-lg bg-accent/10 text-accent mt-0.5">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs text-muted mb-0.5">Location</p>
                  <p className="text-sm sm:text-base font-medium text-ink">
                    Coimbatore, Tamil Nadu
                  </p>
                  <p className="text-xs font-mono text-accent mt-1">
                    Immediate joiner, Coimbatore-based
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <a
                href="https://www.linkedin.com/in/bhuvanesvaranr007"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4"
              >
                <span>linkedin.com/in/bhuvanesvaranr007</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            </div>
          </SpotlightCard>

          <SpotlightCard
            data-contact-panel
            className="lg:col-span-7 p-6 sm:p-8"
          >
            <h3 className="font-display text-xl font-semibold text-ink mb-5">
              Send a message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs text-muted mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-md bg-canvas border border-border text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs text-muted mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-md bg-canvas border border-border text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs text-muted mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Role or project inquiry"
                  className="w-full px-3.5 py-2.5 rounded-md bg-canvas border border-border text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs text-muted mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Share details about your team or role..."
                  className="w-full px-3.5 py-2.5 rounded-md bg-canvas border border-border text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none transition-colors resize-y"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Open in Email Client</span>
                </button>
                <p aria-live="polite" className="text-xs text-muted">
                  {submitted
                    ? "Your email client should open with a draft to bhuvioffcl07@gmail.com."
                    : "Composes a draft to bhuvioffcl07@gmail.com."}
                </p>
              </div>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
