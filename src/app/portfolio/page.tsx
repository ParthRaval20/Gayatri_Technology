import React from "react";
import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PortfolioSection from "@/components/PortfolioSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import InteractiveArchitecture from "@/components/InteractiveArchitecture";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import {
  getBreadcrumbSchema,
  getTestimonialsSchema,
  getPortfolioCollectionSchema,
  getFaqSchema,
  portfolioFaqs,
  createPageMetadata,
} from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = createPageMetadata({
  title: "Production ERP & Software Case Studies",
  description:
    "Explore production case studies including Gayatri Steel Mobile ERP and Gujarat Brahm Samaj Portal with live architectures, screens, and metrics.",
  path: "/portfolio",
  openGraphTitle: "Production Systems & ERP Case Studies | Gayatri Technology",
  openGraphDescription:
    "Production case studies of custom business software, institutional ERPs, mobile platforms, and operational tools built around how teams actually work.",
});

export default function PortfolioPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
  ]);
  const collectionSchema = getPortfolioCollectionSchema();
  const testimonialsSchema = getTestimonialsSchema();
  const faqSchema = getFaqSchema(portfolioFaqs);

  return (
    <div className="flex min-h-screen min-h-[100dvh] flex-col bg-[#F8FAFC] overflow-x-hidden md:overflow-x-clip w-full">
      <JsonLd data={breadcrumbSchema} id="portfolio-breadcrumb-schema" />
      <JsonLd data={collectionSchema} id="portfolio-collection-schema" />
      <JsonLd data={testimonialsSchema} id="portfolio-testimonials-schema" />
      <JsonLd data={faqSchema} id="portfolio-faq-schema" />
      <Navbar />

      <main className="flex-1">
        {/* Compact Architectural Header with Inline Metrics */}
        <section className="pt-8 pb-10 sm:pt-12 sm:pb-14 bg-white border-b border-[#E2E8F0]">
          <div className="screen-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#00875A]">
                  PRODUCTION CASE STUDIES &bull; RAJKOT &amp; GUJARAT
                </span>
                <h1 className="text-2xl min-[360px]:text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#091C0F] tracking-tight font-display leading-[1.15]">
                  Production Systems &amp; Architecture Case Studies
                </h1>
                <p className="text-sm sm:text-base text-[#475569] max-w-2xl leading-relaxed">
                  Real operational systems engineered for factory stockyards, community trust administration, and industrial sales teams. Inspect delivered UIs, mathematical engines, and live architectures.
                </p>
              </div>

              {/* Inline 4 Summary Metrics Bar */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-3.5">
                <div className="p-3 sm:p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-left">
                  <span className="text-xl min-[360px]:text-2xl font-extrabold text-[#091C0F] font-mono">4</span>
                  <p className="text-[11px] min-[360px]:text-xs font-bold text-[#091C0F] mt-0.5 truncate">Production Deployments</p>
                  <p className="text-[9px] min-[360px]:text-[10px] text-slate-500 truncate">ERPs &amp; commercial portals</p>
                </div>
                <div className="p-3 sm:p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-left">
                  <span className="text-xl min-[360px]:text-2xl font-extrabold text-[#091C0F] font-mono">12+</span>
                  <p className="text-[11px] min-[360px]:text-xs font-bold text-[#091C0F] mt-0.5 truncate">Production Screens</p>
                  <p className="text-[9px] min-[360px]:text-[10px] text-slate-500 truncate">Live operational interfaces</p>
                </div>
                <div className="p-3 sm:p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-left">
                  <span className="text-xl min-[360px]:text-2xl font-extrabold text-[#091C0F] font-mono">28+</span>
                  <p className="text-[11px] min-[360px]:text-xs font-bold text-[#091C0F] mt-0.5 truncate">Alloy Standards</p>
                  <p className="text-[9px] min-[360px]:text-[10px] text-slate-500 truncate">Calculated metallurgical grades</p>
                </div>
                <div className="p-3 sm:p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-left">
                  <span className="text-xl min-[360px]:text-2xl font-extrabold text-[#00875A] font-mono">&lt;15ms</span>
                  <p className="text-[11px] min-[360px]:text-xs font-bold text-[#091C0F] mt-0.5 truncate">Math Engine Latency</p>
                  <p className="text-[9px] min-[360px]:text-[10px] text-slate-500 truncate">Shape-aware weight formulas</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Portfolio Interactive Section (Screenshots visible above the fold) */}
        <div className="bg-[#F8FAFC]">
          <PortfolioSection hideHeader={true} />
        </div>

        {/* Interactive Architecture & Pipeline Explorer (Promoted directly below project cards) */}
        <InteractiveArchitecture />

        {/* Client Testimonials Section */}
        <TestimonialsSection
          title="What Our Clients Say About These Systems"
          subtitle="Direct feedback from the operators, commercial executives, and trust administrators who rely on our delivered software every day."
        />

        {/* Synchronized Production Systems FAQ Section (AEO Standard) */}
        <section className="scroll-section py-14 sm:py-20 bg-white border-t border-[#E2E8F0]">
          <div className="screen-container max-w-4xl mx-auto">
            <div className="mb-10 text-left">
              <span className="text-[#00875A] font-bold text-xs uppercase tracking-wider block mb-2 font-mono">
                ENGINEERING FAQ &bull; AEO STANDARDS
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#091C0F] tracking-tight font-display mb-3">
                Questions Business Owners Ask About Our Production Systems
              </h2>
              {/* Standalone 40-60 Word Direct Answer Block for AEO */}
              <p className="aeo-answer text-sm sm:text-base text-[#475569] leading-relaxed">
                Gayatri Technology delivers custom operational ERP suites, metallurgy calculation engines, and institutional census databases in Rajkot, Gujarat. All deliverables include 100% source code ownership, zero monthly per-user licensing fees, local offline database autonomy, and seamless accounting bridges for Tally and statutory GST reporting.
              </p>
            </div>

            <FaqAccordion items={portfolioFaqs} defaultOpenIndex={0} />
          </div>
        </section>

        {/* CTA Banner */}
        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
}