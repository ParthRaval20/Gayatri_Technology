"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  Smartphone,
  Globe,
  ArrowRight,
} from "lucide-react";

interface Pillar {
  title: string;
  tag: string;
  icon: React.ElementType;
  description: string;
  linkText: string;
  linkHref: string;
  metrics: string[];
}

const pillars: Pillar[] = [
  {
    title: "Web Platforms, SaaS & B2B Portals",
    tag: "WEB & DIGITAL GROWTH",
    icon: Globe,
    description:
      "Fast, conversion-focused Next.js websites, SaaS MVPs, interactive booking calendars, and searchable B2B catalogs built to establish authority and generate qualified inquiries worldwide.",
    linkText: "Explore live logistics, calibration & commerce websites",
    linkHref: "/portfolio?filter=web#portfolio",
    metrics: ["Sub-Second Core Web Vitals", "Interactive Quote & Booking Flows", "Structured SEO & AEO Ready"],
  },
  {
    title: "Custom ERPs, CRMs & Business Systems",
    tag: "OPERATIONS & MULTI-BRANCH",
    icon: Building2,
    description:
      "Replaces scattered Excel spreadsheets and costly per-seat SaaS with centralized inventory, client ledgers, invoicing, and multi-entity accounting tailored to any industry.",
    linkText: "Explore multi-entity ERP & management systems",
    linkHref: "/portfolio?filter=erp#portfolio",
    metrics: ["Unified Stock & Client Records", "Multi-Entity Switcher", "Zero Per-Seat Monthly Fees"],
  },
  {
    title: "Mobile Apps & AI Workflow Automation",
    tag: "MOBILE & AUTOMATION",
    icon: Smartphone,
    description:
      "Intuitive Android and iOS apps for customers and field or operations teams—connected with automated PDF generation, official WhatsApp Cloud API triggers, and third-party APIs.",
    linkText: "See live interactive app prototypes & mobile workflows",
    linkHref: "/demos",
    metrics: ["Real-Time Mobile & Offline Sync", "Instant WhatsApp Cloud Triggers", "100% Owned Codebase"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-paper border-b border-rule overflow-hidden">
      <div className="screen-container">
        {/* Section Header */}
        <div data-motion="rise" className="max-w-3xl mb-10 sm:mb-14">
          <span className="text-accent font-bold text-xs uppercase tracking-wider block mb-2 font-mono">
            GLOBAL IT CAPABILITIES &bull; 6 CORE DISCIPLINES
          </span>
          <h2 className="text-[length:var(--text-section)] tracking-[var(--tracking-display)] leading-[1.12] font-extrabold text-ink mb-3 font-display">
            Technology pillars engineered for every growing business
          </h2>
          <p className="text-[length:var(--text-lead)] text-ink-2">
            We partner with ambitious brands in any industry worldwide—building software around your exact
            customer journeys, data models, and revenue goals.
          </p>
        </div>

        {/* 3-Pillar Bento Grid */}
        <div data-motion="cards" className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 items-stretch">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-paper-2 rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-rule hover:border-accent-light/70 shadow-xs hover:shadow-md hover:-translate-y-1 transition-colors motion-safe:transition-transform duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 sm:mb-5">
                    <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-xl bg-ink text-accent-mint flex items-center justify-center shadow-xs group-hover:scale-105 motion-safe:transition-transform">
                      <Icon className="w-5 sm:w-6 h-5 sm:h-6" />
                    </div>
                    <span className="text-[11px] font-semibold text-accent bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-full font-mono">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="text-[length:var(--text-title)] font-bold text-ink font-display mb-2.5 sm:mb-3">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted leading-relaxed mb-6">
                    {pillar.description}
                  </p>

                  <div className="space-y-2 border-t border-rule pt-4 mb-6">
                    {pillar.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="flex items-center gap-2 text-xs text-ink font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href={pillar.linkHref}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:text-ink transition-colors focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span>{pillar.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}