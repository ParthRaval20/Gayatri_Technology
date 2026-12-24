import React from "react";
import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PortfolioSection from "@/components/PortfolioSection";
import ClientRibbon from "@/components/ClientRibbon";
import { getReviews } from "@/lib/get-reviews";
import { portfolioMetrics } from "@/lib/portfolio";
import TestimonialsSection from "@/components/TestimonialsSection";
import InteractiveArchitecture from "@/components/InteractiveArchitecture";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import {
  getBreadcrumbSchema,
  getPortfolioSoftwareSchema,
  getPortfolioCollectionSchema,
  getFaqSchema,
  portfolioFaqs,
  createPageMetadata,
} from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

// Regenerate the public HTML on traffic. OAuth requests themselves are never cached.
export const dynamic = "force-static";
export const revalidate = 900;

export const metadata: Metadata = createPageMetadata({
  title: "Software & Website Case Studies",
  description:
    "Explore websites for Vedant Logistics and CaliPro Calibration Solutions, Gayatri Steel’s web and mobile tools, and the Gujarat Brahm Samaj ERP.",
  path: "/portfolio",
  openGraphTitle: "Software & Website Case Studies | Gayatri Technology",
  openGraphDescription:
    "See how clients in India and Australia manage freight quotes, calibration enquiries, steel orders and community records.",
});

export default async function PortfolioPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
  ]);
  const collectionSchema = getPortfolioCollectionSchema();
  const softwareSchema = getPortfolioSoftwareSchema();
  const feed = await getReviews();
  const faqSchema = getFaqSchema(portfolioFaqs);

  return (
    <div className="flex min-h-screen min-h-[100dvh] flex-col bg-[#F8FAFC] overflow-x-hidden md:overflow-x-clip w-full">
      <JsonLd data={breadcrumbSchema} id="portfolio-breadcrumb-schema" />
      <JsonLd data={collectionSchema} id="portfolio-collection-schema" />
      <JsonLd data={softwareSchema} id="portfolio-software-schema" />
      <JsonLd data={faqSchema} id="portfolio-faq-schema" />
      <Navbar />

      <main className="flex-1">
        {/* Compact Architectural Header with Inline Metrics */}
        <section className="pt-8 pb-10 sm:pt-12 sm:pb-14 bg-white border-b border-[#E2E8F0]">
          <div className="screen-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#00875A]">
                  CLIENT PROJECTS &bull; INDIA &amp; AUSTRALIA
                </span>
                <h1 className="text-2xl min-[360px]:text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#091C0F] tracking-tight font-display leading-[1.15]">
                  Software &amp; Website Case Studies
                </h1>
                <p className="text-sm sm:text-base text-[#475569] max-w-2xl leading-relaxed">
                  Follow a freight enquiry at Vedant Logistics or a calibration request at CaliPro.
                  Explore the tools Gayatri Steel and Gujarat Brahm Samaj use to manage orders and community records.
                </p>
              </div>

              {/* Inline 4 Summary Metrics Bar */}
              <div data-motion="cards" className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-3.5">
                {portfolioMetrics.map(({ metric, label, sub }) => (
                  <div key={label} className="rounded-xl border border-rule bg-paper-2 p-3 text-left sm:p-3.5">
                    <span className="font-mono text-xl font-extrabold text-ink min-[360px]:text-2xl">{metric}</span>
                    <p className="mt-0.5 text-xs font-bold text-ink">{label}</p>
                    <p className="text-[11px] text-muted">{sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ClientRibbon />
        <div id="case-studies" className="bg-[#F8FAFC]">
          <PortfolioSection hideHeader reviews={feed.reviews} />
        </div>

        {/* Interactive Architecture & Pipeline Explorer (Promoted directly below project cards) */}
        <InteractiveArchitecture />

        {/* Client Testimonials Section */}
        <TestimonialsSection feed={feed} />

        {/* Synchronized Production Systems FAQ Section (AEO Standard) */}
        <section className="py-14 sm:py-20 bg-white border-t border-[#E2E8F0]">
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
