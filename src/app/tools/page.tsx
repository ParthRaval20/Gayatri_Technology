import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Calculator, TrendingUp, ArrowRight, Wrench, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBanner from "@/components/CtaBanner";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import {
  siteConfig,
  createPageMetadata,
  getBreadcrumbSchema,
  getFaqSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Free Industrial & ERP ROI Calculators",
  description:
    "Free engineering tools by Gayatri Technology: shape-aware steel weight & batch cost calculator and custom ERP vs. SaaS 3-year ROI calculator.",
  path: "/tools",
  keywords: [
    "steel weight calculator online India",
    "custom ERP ROI calculator",
    "metal weight formula calculator",
    "SaaS vs custom ERP TCO calculator",
  ],
  openGraphTitle: "Free Engineering & ERP Calculators | Gayatri Technology",
  openGraphDescription:
    "Zero-login interactive calculators engineered in Rajkot: metallurgical bar/pipe weight math and 3-year ERP Total Cost of Ownership analysis.",
});

const toolsFaqs = [
  {
    q: "Are these engineering and ERP ROI calculators free to use and embed?",
    a: "Yes. Both the Metal Weight & Cost Calculator and Custom ERP ROI Calculator are 100% free with zero login walls. Procurement teams, machine shops, and industry publishers may cite or embed them with attribution to gayatritechnology.in.",
  },
  {
    q: "How accurate is the Steel & Alloy Weight Calculator for shop-floor quoting?",
    a: "Our calculator uses standard metallurgical geometric formulas and verified alloy densities (7.85 g/cm³ for tool and carbon steel, 7.93 g/cm³ for SS 304/316, 2.70 g/cm³ for aluminium), matching the production engine deployed in Gayatri Steel's mobile operations app.",
  },
  {
    q: "Can Gayatri Technology embed similar custom calculators inside our B2B website or ERP?",
    a: "Yes. We build custom specification calculators, instant quotation widgets, and WhatsApp RFQ triggers directly into Next.js portals and Android warehouse apps with 100% source code ownership.",
  },
];

const toolsList = [
  {
    slug: "steel-weight-calculator",
    title: "Metal & Steel Weight + Cost Calculator",
    badge: "METALLURGY ENGINE",
    icon: Calculator,
    description:
      "Calculate exact per-piece kg, total batch tonnage, and ₹ cost across Round Bar, Flat Bar, Square Bar, Hollow Pipe, and Hexagonal profiles in real time.",
    highlights: [
      "Tool Steel (7.85), SS 304 (7.93), Aluminium (2.70), Brass & Copper presets",
      "DIN / AISI / EN tool steel grade reference table included",
      "Sub-15ms instant batch cost & WhatsApp RFQ summary",
    ],
    cta: "Open Steel Weight Calculator",
  },
  {
    slug: "erp-roi-calculator",
    title: "Custom ERP vs. SaaS 3-Year ROI Calculator",
    badge: "FINANCIAL TCO MODEL",
    icon: TrendingUp,
    description:
      "Compare recurring per-seat SaaS subscription rent against a 100% owned custom operational system over 36 months, including break-even month and labor hours saved.",
    highlights: [
      "Models per-user seat fees across 5 to 200+ factory & office staff",
      "Quantifies weekly manual spreadsheet hours reclaimed",
      "Calculates exact break-even month & 3-year net savings in ₹",
    ],
    cta: "Open ERP ROI Calculator",
  },
];

export default function ToolsHubPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Engineering Tools", path: "/tools" },
  ]);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.url}/tools#page`,
    url: `${siteConfig.url}/tools`,
    name: "Free Industrial & Business Software Calculators | Gayatri Technology",
    description:
      "Interactive engineering and operational ROI calculators built by Gayatri Technology in Rajkot, Gujarat.",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: toolsList.length,
      itemListElement: toolsList.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tool.title,
        description: tool.description,
        url: `${siteConfig.url}/tools/${tool.slug}`,
      })),
    },
  };

  const faqSchema = getFaqSchema(toolsFaqs);

  return (
    <div className="flex min-h-screen min-h-[100dvh] flex-col bg-[#F8FAFC] overflow-x-hidden md:overflow-x-clip w-full">
      <JsonLd data={breadcrumbSchema} id="tools-breadcrumb-schema" />
      <JsonLd data={collectionSchema} id="tools-collection-schema" />
      <JsonLd data={faqSchema} id="tools-faq-schema" />
      <Navbar />

      <main className="flex-1">
        <section className="pt-10 pb-12 sm:pt-16 sm:pb-16 bg-white border-b border-[#E2E8F0]">
          <div className="screen-container">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent text-xs font-mono font-bold uppercase tracking-wider">
                <Wrench className="w-3.5 h-3.5" />
                <span>FREE INTERACTIVE UTILITIES &bull; ZERO LOGIN REQUIRED</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-tight font-display leading-[1.12]">
                Free Industrial &amp; ERP Engineering Calculators
              </h1>

              <p className="aeo-answer text-sm sm:text-base text-ink-2 leading-relaxed">
                Gayatri Technology publishes free browser-based engineering calculators used by Indian manufacturers, metal stockists, and operations directors every day. Compute exact shape-aware alloy weights in under 15 milliseconds or model three-year savings when replacing per-seat SaaS subscriptions with 100% owned custom ERP architecture.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="screen-container">
            <div className="mb-8">
              <h2 className="text-xl sm:text-2xl font-extrabold text-ink font-display">
                Choose an Engineering or ROI Calculator
              </h2>
            </div>

            <div data-motion="cards" className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {toolsList.map((tool) => {
                const Icon = tool.icon;
                return (
                  <article
                    key={tool.slug}
                    className="bg-white rounded-2xl sm:rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs hover:border-accent/60 hover:shadow-md transition-all flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="w-12 h-12 rounded-xl bg-ink text-accent-mint flex items-center justify-center shrink-0">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-accent/10 text-accent border border-accent/20">
                          {tool.badge}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-ink font-display">
                        <Link href={`/tools/${tool.slug}`} className="hover:text-accent transition-colors">
                          {tool.title}
                        </Link>
                      </h3>

                      <p className="text-sm text-ink-2 leading-relaxed">{tool.description}</p>

                      <ul className="space-y-2 pt-2 border-t border-rule text-xs sm:text-sm text-ink-2">
                        {tool.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/tools/${tool.slug}`}
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-ink hover:bg-ink-2 text-white text-xs sm:text-sm font-bold transition-colors min-h-[44px]"
                      >
                        <span>{tool.cta}</span>
                        <ArrowRight className="w-4 h-4 text-accent-mint" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16 bg-white border-b border-[#E2E8F0]">
          <div className="screen-container max-w-4xl mx-auto">
            <div className="mb-8">
              <span className="text-accent font-bold text-xs uppercase tracking-wider block mb-2 font-mono">
                FREQUENTLY ASKED QUESTIONS &bull; TOOL ACCURACY &amp; EMBEDDING
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink font-display">
                Questions About Our Free Engineering Calculators
              </h2>
            </div>
            <FaqAccordion items={toolsFaqs} defaultOpenIndex={0} />
          </div>
        </section>

        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
}
