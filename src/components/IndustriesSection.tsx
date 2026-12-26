"use client";

import React from "react";
import Link from "next/link";
import {
  Globe,
  Boxes,
  Truck,
  Briefcase,
  Rocket,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import SwipeNavControls from "./SwipeNavControls";

interface IndustryItem {
  icon: React.ElementType;
  name: string;
  tagline: string;
  focus: string[];
  desc: string;
  ctaText: string;
  ctaHref: string;
}

const industries: IndustryItem[] = [
  {
    icon: Rocket,
    name: "Startups & SaaS Products",
    tagline: "Founders Launching High-Growth Digital Platforms",
    focus: [
      "Rapid MVP to full production architecture",
      "Clean Next.js, TypeScript & Python backends",
      "Subscription billing & multi-tenant permissions",
      "Scalable PostgreSQL & cloud deployments",
    ],
    desc: "As your technology partner, we engineer maintainable production software so you scale confidently from MVP to enterprise adoption.",
    ctaText: "Scope Your Product Build",
    ctaHref: "/contact",
  },
  {
    icon: Globe,
    name: "Hospitality, Wellness & Education",
    tagline: "Dining, Salons, Clinics & Schools Worldwide",
    focus: [
      "Direct online booking & table or slot locks",
      "Automated WhatsApp reminders & confirmations",
      "Interactive service catalogs with instant carts",
      "Zero commission marketplace dependency",
    ],
    desc: "Custom web experiences that turn visitors into confirmed bookings while automating follow-ups cleanly.",
    ctaText: "Test Live Industry Demos",
    ctaHref: "/demos",
  },
  {
    icon: Truck,
    name: "Logistics & Transit Operations",
    tagline: "Freight, Cargo, Multi-Depot & Fleet Teams",
    focus: [
      "Interactive freight planners & gateway maps",
      "Digital booking, GSTIN & transport documentation",
      "Automated WhatsApp updates for shippers",
      "Real-time branch & depot synchronization",
    ],
    desc: "Connects customer freight quoting directly with live dispatch operations across regional and global hubs.",
    ctaText: "Explore Logistics Case Study",
    ctaHref: "/portfolio?project=vedant-logistics#portfolio",
  },
  {
    icon: Briefcase,
    name: "Service, Calibration & Agencies",
    tagline: "Labs, Consultants, Contractors & Institutions",
    focus: [
      "Searchable service & compliance directories",
      "Prefilled RFQ engines & client portals",
      "Private CMS editors & approval pipelines",
      "Member census, IDs & financial ledgers",
    ],
    desc: "Turns manual service quotes, PDF paperwork, and spreadsheets into calm, structured self-serve portals.",
    ctaText: "See Service & Portal Builds",
    ctaHref: "/portfolio?filter=web#portfolio",
  },
  {
    icon: Boxes,
    name: "Wholesale, Commerce & Manufacturing",
    tagline: "B2B Trade, Distribution & Custom Inventory",
    focus: [
      "Shape-aware calculations & live stock sync",
      "Multi-company switcher across sister entities",
      "Customer tier pricing & credit tracking",
      "Mobile order capture & instant challan PDFs",
    ],
    desc: "Fast, mobile-friendly commerce and inventory systems tailored for trade, warehouses, and manufacturing floors.",
    ctaText: "See Our ERP & Commerce Work",
    ctaHref: "/portfolio?filter=erp#portfolio",
  },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#E2E8F0] overflow-hidden">
      <div className="screen-container">
        <div data-motion="rise" className="max-w-3xl mb-10 sm:mb-14">
          <span className="text-[#00875A] font-bold text-xs uppercase tracking-wider block mb-2 font-mono">
            ALL NICHES &bull; GLOBAL INDUSTRIES
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#091C0F] tracking-tight mb-3 font-display">
            A technology partner built for every business niche
          </h2>
          <p className="text-base sm:text-lg text-[#475569]">
            We work globally across diverse industries—delivering web applications, mobile products, custom
            ERPs, and automations tailored to any business model.
          </p>
        </div>

        {/* Mobile Swipe Hint */}
        <div className="flex md:hidden items-center justify-between text-xs text-accent font-semibold mb-3 px-1">
          <span>← Swipe horizontally across sectors →</span>
          <span className="font-mono text-muted text-[11px]">5 Sectors</span>
        </div>

        <div
          id="industries-card-slider"
          data-motion="cards"
          className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar pb-3 md:pb-0 items-stretch"
        >
          {industries.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`w-[85vw] max-w-[340px] md:w-auto shrink-0 md:shrink snap-center p-6 sm:p-7 rounded-2xl bg-paper-2 border border-rule hover:border-accent-light/60 transition-all duration-200 flex flex-col justify-between group shadow-2xs h-auto ${
                  idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-paper border border-rule flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors shrink-0 shadow-2xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-ink font-display">
                        {item.name}
                      </h3>
                      <p className="text-xs text-muted font-medium">
                        {item.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-2 leading-relaxed mb-4">
                    {item.desc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-rule mb-5">
                    {item.focus.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-1.5 text-xs text-ink-2 bg-paper sm:bg-transparent p-1.5 sm:p-0 rounded-lg sm:rounded-none border sm:border-0 border-rule">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                        <span className="leading-tight">{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={item.ctaHref}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:text-ink group-hover:gap-2.5 transition-all pt-2 focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span>{item.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Mobile Navigation Controls & Indicator at Bottom of Card Swipe */}
        <SwipeNavControls
          containerId="industries-card-slider"
          itemCount={industries.length}
          label="sector"
        />
      </div>
    </section>
  );
}