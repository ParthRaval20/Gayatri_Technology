import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBanner from "@/components/CtaBanner";
import CitationBox from "@/components/CitationBox";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import ErpRoiCalculatorClient from "./ErpRoiCalculatorClient";
import {
  createPageMetadata,
  getToolSchema,
  getFaqSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Custom ERP vs SaaS 3-Year ROI Calculator",
  description:
    "Calculate 3-year software license savings, break-even month, and reclaimed team hours when replacing per-seat SaaS with 100% owned custom ERP.",
  path: "/tools/erp-roi-calculator",
  keywords: [
    "ERP ROI calculator India",
    "custom ERP vs SaaS TCO calculator",
    "per user software cost calculator",
    "custom business software payback period",
  ],
  openGraphTitle: "Custom ERP vs. SaaS 3-Year ROI Calculator | Gayatri Technology",
  openGraphDescription:
    "Compare recurring SaaS seat subscriptions against fixed-milestone custom software with 100% source code ownership over 36 months.",
});

const roiFaqs = [
  {
    q: "When does custom ERP software become cheaper than ready-made SaaS?",
    a: "For teams of 20 to 30 users paying ₹2,000 per seat monthly (₹50,000/month), a ₹2,25,000 custom software build breaks even in roughly 5 months—saving over ₹14,00,000 across three years while granting 100% source code ownership.",
  },
  {
    q: "Why does the calculator include manual copy-paste hours saved?",
    a: "Software value comes from both eliminated subscription rent and reclaimed staff time. Replacing duplicate WhatsApp, Excel, and challan entry typically frees 60% to 80% of repetitive coordination hours.",
  },
  {
    q: "Does custom software have hidden per-user upgrade fees when we hire more staff?",
    a: "No. Once Gayatri Technology deploys your custom operational platform onto your cloud account, adding 10 or 500 staff seats carries zero software license fees.",
  },
];

export default function ErpRoiCalculatorPage() {
  const toolSchema = getToolSchema({
    slug: "erp-roi-calculator",
    name: "Custom ERP vs. SaaS 3-Year ROI & TCO Calculator",
    description:
      "Interactive Total Cost of Ownership calculator comparing recurring monthly SaaS seat fees against 100% client-owned custom ERP software.",
    applicationCategory: "BusinessApplication",
    features: [
      "36-month SaaS vs. Custom Ownership cost modeling",
      "Automatic break-even month computation",
      "Manual operational hours & labor savings estimator",
    ],
  });
  const faqSchema = getFaqSchema(roiFaqs);

  const embedSnippet = `<a href="https://gayatritechnology.in/tools/erp-roi-calculator" title="Custom ERP vs SaaS 3-Year ROI Calculator">Custom ERP vs. SaaS 3-Year ROI Calculator — Gayatri Technology</a>`;

  return (
    <div className="flex min-h-screen min-h-[100dvh] flex-col bg-[#F8FAFC] overflow-x-hidden md:overflow-x-clip w-full">
      <JsonLd data={toolSchema} id="erp-roi-tool-schema" />
      <JsonLd data={faqSchema} id="erp-roi-faq-schema" />
      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <div className="screen-container space-y-12">
          <div className="space-y-6">
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-accent hover:text-ink uppercase tracking-wider min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Engineering Tools</span>
            </Link>

            <div className="max-w-3xl space-y-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent block">
                SOFTWARE ECONOMICS BENCHMARK &bull; INDIA SME TCO
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-tight font-display leading-[1.12]">
                Custom ERP vs. Per-Seat SaaS 3-Year ROI Calculator
              </h1>
              <p className="aeo-answer text-sm sm:text-base text-ink-2 leading-relaxed">
                This three-year Total Cost of Ownership calculator compares recurring per-seat SaaS software subscriptions against a fixed-milestone custom ERP build with zero monthly user taxes. Adjust staff headcount, seat pricing, and manual spreadsheet hours to identify your exact break-even month and net savings.
              </p>
            </div>

            <ErpRoiCalculatorClient />
          </div>

          <section className="space-y-4">
            <div className="max-w-3xl">
              <h2 className="text-xl sm:text-2xl font-extrabold text-ink font-display">
                How does 3-year software cost scale across team sizes in India?
              </h2>
              <p className="aeo-answer text-sm sm:text-base text-ink-2 mt-2 leading-relaxed">
                Per-user SaaS rent scales linearly every time you onboard warehouse supervisors, field dispatchers, or new branch managers, whereas custom software hosting costs remain nearly flat. Over 36 months, teams above 15 seats consistently spend three to five times more renting SaaS than owning bespoke code.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-rule shadow-2xs overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[580px]">
                <thead>
                  <tr className="bg-ink text-white text-xs font-mono uppercase tracking-wider">
                    <th scope="col" className="py-3.5 px-5">Active Staff Seats</th>
                    <th scope="col" className="py-3.5 px-5">SaaS @ ₹2,000/user (36 mo)</th>
                    <th scope="col" className="py-3.5 px-5">Custom Build + Hosting (36 mo)</th>
                    <th scope="col" className="py-3.5 px-5">3-Yr Savings &amp; IP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule text-xs sm:text-sm text-ink-2">
                  <tr className="hover:bg-paper-2 transition-colors">
                    <th scope="row" className="py-3.5 px-5 font-bold text-ink">10 Users (Small Unit)</th>
                    <td className="py-3.5 px-5 font-mono">₹7,20,000</td>
                    <td className="py-3.5 px-5 font-mono text-accent font-bold">₹2,65,000 (₹1.75L build)</td>
                    <td className="py-3.5 px-5 font-bold text-ink">₹4,55,000 + 100% IP</td>
                  </tr>
                  <tr className="hover:bg-paper-2 transition-colors">
                    <th scope="row" className="py-3.5 px-5 font-bold text-ink">25 Users (Growing Factory)</th>
                    <td className="py-3.5 px-5 font-mono">₹18,00,000</td>
                    <td className="py-3.5 px-5 font-mono text-accent font-bold">₹3,15,000 (₹2.25L build)</td>
                    <td className="py-3.5 px-5 font-bold text-ink">₹14,85,000 + 100% IP</td>
                  </tr>
                  <tr className="hover:bg-paper-2 transition-colors">
                    <th scope="row" className="py-3.5 px-5 font-bold text-ink">50 Users (Multi-Branch)</th>
                    <td className="py-3.5 px-5 font-mono">₹36,00,000</td>
                    <td className="py-3.5 px-5 font-mono text-accent font-bold">₹4,90,000 (₹4.0L build)</td>
                    <td className="py-3.5 px-5 font-bold text-ink">₹31,10,000 + 100% IP</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-bold">
              <Link
                href="/knowledge/custom-erp-vs-ready-made"
                className="inline-flex items-center gap-1.5 text-accent hover:text-ink transition-colors"
              >
                <span>Read: Custom ERP vs. Ready-Made SaaS Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/knowledge/custom-software-cost-india"
                className="inline-flex items-center gap-1.5 text-accent hover:text-ink transition-colors"
              >
                <span>Read: Custom Software Cost Breakdown in India</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          <div className="max-w-4xl">
            <CitationBox
              title="Custom ERP vs. Per-Seat SaaS 3-Year ROI Calculator"
              slug="erp-roi-calculator"
              pathPrefix="/tools"
              authorName="Parth Raval"
              publishedDate="December 14, 2026"
              embedHtml={embedSnippet}
              headingLabel="Cite or Link This Free ERP ROI Calculator"
            />
          </div>

          <section className="max-w-4xl space-y-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-ink font-display">
              Frequently Asked Questions About ERP ROI
            </h2>
            <FaqAccordion items={roiFaqs} defaultOpenIndex={0} />
          </section>
        </div>

        <div className="mt-12">
          <CtaBanner />
        </div>
      </main>

      <Footer />
    </div>
  );
}
