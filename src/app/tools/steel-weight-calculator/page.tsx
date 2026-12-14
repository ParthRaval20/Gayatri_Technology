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
import SteelWeightCalculatorClient from "./SteelWeightCalculatorClient";
import {
  createPageMetadata,
  getToolSchema,
  getFaqSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Steel Weight & Metal Cost Calculator",
  description:
    "Free shape-aware steel weight calculator in kg and INR for round bar, flat bar, square, pipe, and hex across tool steel, stainless, and aluminium.",
  path: "/tools/steel-weight-calculator",
  keywords: [
    "steel weight calculator kg",
    "round bar weight formula",
    "flat bar weight calculator mm",
    "tool steel density 7.85",
    "pipe weight calculator India",
  ],
  openGraphTitle: "Free Metal & Steel Weight Calculator | Gayatri Technology",
  openGraphDescription:
    "Calculate theoretical weight per piece, total batch tonnage, and material cost for round, flat, square, pipe, and hex bars in real time.",
});

const calculatorFaqs = [
  {
    q: "How do you calculate theoretical weight of a steel round bar in kg?",
    a: "Multiply π × (Diameter / 2)² × Length (in mm) × Density (0.00000785 kg/mm³ for 7.85 g/cm³ tool or carbon steel). For example, a 90 mm diameter round bar at 2,100 mm length weighs 104.85 kg per piece.",
  },
  {
    q: "What alloy density should I use for D2, H13, P20, and Stainless Steel 304?",
    a: "Standard tool and die steels (DIN 1.2379 / D2, 1.2344 / H13, 1.2311 / P20, EN31) use 7.85 g/cm³. Stainless steel 304/316 uses 7.93 g/cm³, martensitic SS 410/420 uses 7.75 g/cm³, and aluminium alloys use 2.70 g/cm³.",
  },
  {
    q: "Why do steel traders and manufacturers build this formula directly into mobile ERPs?",
    a: "Calculating bar weights manually with pocket calculators on the stockyard floor causes 15–20 kg billing discrepancies and slows truck gate dispatch. Embedding shape-aware math directly into an Android challan app eliminates errors and issues bills in under 30 seconds.",
  },
];

const steelGradeSpecs = [
  { grade: "DIN 1.2379 / AISI D2", category: "Cold-Work Tool Steel", density: "7.85 g/cm³", apps: "Blanking dies, shear blades, punches" },
  { grade: "DIN 1.2344 / AISI H13", category: "Hot-Work Tool Steel", density: "7.85 g/cm³", apps: "Forging dies, extrusion tooling, die casting" },
  { grade: "DIN 1.2311 / AISI P20", category: "Plastic Mould Steel", density: "7.85 g/cm³", apps: "Injection moulds, bolster plates" },
  { grade: "DIN 1.2083 ESR / 420", category: "Corrosion-Resistant Mould", density: "7.75 g/cm³", apps: "Medical & optical mirror-polish moulds" },
  { grade: "EN31 / AISI 52100", category: "Bearing & Alloy Steel", density: "7.85 g/cm³", apps: "Rollers, spindles, high-wear shafts" },
  { grade: "AISI 304 / 316L", category: "Austenitic Stainless", density: "7.93 g/cm³", apps: "Pharma valves, food processing, shafts" },
  { grade: "Aluminium 6061 / 6082", category: "Structural Aluminium", density: "2.70 g/cm³", apps: "CNC fixtures, aerospace & automotive jigs" },
];

export default function SteelWeightCalculatorPage() {
  const toolSchema = getToolSchema({
    slug: "steel-weight-calculator",
    name: "Industrial Metal & Steel Weight Calculator",
    description:
      "Shape-aware theoretical metal weight and batch cost calculator supporting round bar, flat bar, square bar, hollow pipe, and hexagonal profiles.",
    features: [
      "Round, Flat, Square, Hollow Pipe, and Hexagonal weight formulas",
      "Density presets for Tool Steel, Stainless Steel, Aluminium, Brass, and Copper",
      "Instant per-piece kg, total metric tonnes, and ₹ batch cost",
    ],
  });
  const faqSchema = getFaqSchema(calculatorFaqs);

  const embedSnippet = `<a href="https://gayatritechnology.in/tools/steel-weight-calculator" title="Free Metal & Steel Weight Calculator">Free Metal &amp; Steel Weight Calculator — Gayatri Technology</a>`;

  return (
    <div className="flex min-h-screen min-h-[100dvh] flex-col bg-[#F8FAFC] overflow-x-hidden md:overflow-x-clip w-full">
      <JsonLd data={toolSchema} id="steel-calc-tool-schema" />
      <JsonLd data={faqSchema} id="steel-calc-faq-schema" />
      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <div className="screen-container space-y-12">
          {/* Header & Interactive Engine */}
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
                SHOP-FLOOR METALLURGY TOOL &bull; ZERO LOGIN
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-ink tracking-tight font-display leading-[1.12]">
                Metal &amp; Steel Weight Calculator (kg &amp; ₹ Cost)
              </h1>
              <p className="aeo-answer text-sm sm:text-base text-ink-2 leading-relaxed">
                This shape-aware metal weight calculator computes exact per-piece kilograms, batch metric tonnes, and estimated material cost in rupees for round bars, flats, squares, hollow pipes, and hexagonal bars. Built from the production calculation engine used inside Gayatri Steel&apos;s Rajkot mobile ERP.
              </p>
            </div>

            <SteelWeightCalculatorClient />
          </div>

          {/* AEO Formulas Section */}
          <section className="max-w-4xl space-y-4 bg-white p-6 sm:p-8 rounded-2xl border border-rule">
            <h2 className="text-xl sm:text-2xl font-extrabold text-ink font-display">
              What formulas calculate steel bar and pipe weights?
            </h2>
            <p className="aeo-answer text-sm sm:text-base text-ink-2 leading-relaxed">
              Theoretical metal weight equals cross-sectional area multiplied by bar length and alloy specific gravity. Because dimensions are entered in millimeters and density in grams per cubic centimeter, dividing the raw millimeter volume by one million yields exact weight in kilograms for any profile.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-ink-2 list-disc pl-5">
              <li>
                <strong className="text-ink">Round Bar Formula:</strong>{" "}
                π × (Diameter / 2)² × Length × Density ÷ 1,000,000
              </li>
              <li>
                <strong className="text-ink">Flat Bar &amp; Plate Formula:</strong>{" "}
                Width × Thickness × Length × Density ÷ 1,000,000
              </li>
              <li>
                <strong className="text-ink">Square Bar Formula:</strong>{" "}
                Side² × Length × Density ÷ 1,000,000
              </li>
              <li>
                <strong className="text-ink">Hollow Pipe / Tube Formula:</strong>{" "}
                π × ((OD / 2)² − (OD / 2 − Wall)²) × Length × Density ÷ 1,000,000
              </li>
              <li>
                <strong className="text-ink">Hexagonal Bar Formula:</strong>{" "}
                (√3 / 2) × (Across-Flats)² × Length × Density ÷ 1,000,000
              </li>
            </ul>
          </section>

          {/* Reference Table (AEO / GEO Magnet) */}
          <section className="space-y-4">
            <div className="max-w-3xl">
              <h2 className="text-xl sm:text-2xl font-extrabold text-ink font-display">
                Standard Tool Steel, Stainless &amp; Aluminium Alloy Densities
              </h2>
              <p className="text-sm text-ink-2 mt-1">
                Verified metallurgical density reference across industrial steel grades commonly stocked in Indian tool rooms and engineering clusters.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-rule shadow-2xs overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-ink text-white text-xs font-mono uppercase tracking-wider">
                    <th scope="col" className="py-3.5 px-5">Grade / Standard</th>
                    <th scope="col" className="py-3.5 px-5">Classification</th>
                    <th scope="col" className="py-3.5 px-5">Density</th>
                    <th scope="col" className="py-3.5 px-5">Typical Industrial Applications</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule text-xs sm:text-sm text-ink-2">
                  {steelGradeSpecs.map((row) => (
                    <tr key={row.grade} className="hover:bg-paper-2 transition-colors">
                      <th scope="row" className="py-3.5 px-5 font-bold text-ink font-mono">
                        {row.grade}
                      </th>
                      <td className="py-3.5 px-5">{row.category}</td>
                      <td className="py-3.5 px-5 font-mono font-bold text-accent">{row.density}</td>
                      <td className="py-3.5 px-5">{row.apps}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-bold">
              <Link
                href="/knowledge/manufacturing-erp-essentials"
                className="inline-flex items-center gap-1.5 text-accent hover:text-ink transition-colors"
              >
                <span>Read: Shop-Floor Manufacturing ERP Essentials</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/portfolio?project=gayatri-steel-app#portfolio"
                className="inline-flex items-center gap-1.5 text-accent hover:text-ink transition-colors"
              >
                <span>Inspect Gayatri Steel Mobile Operations Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          {/* Backlink / Embed & Citation Hook */}
          <div className="max-w-4xl">
            <CitationBox
              title="Metal & Steel Weight Calculator (Shape-Aware Metallurgy Tool)"
              slug="steel-weight-calculator"
              pathPrefix="/tools"
              authorName="Parth Raval"
              publishedDate="December 14, 2026"
              embedHtml={embedSnippet}
              headingLabel="Cite or Link This Free Steel Weight Calculator"
            />
          </div>

          {/* Synchronized FAQ */}
          <section className="max-w-4xl space-y-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-ink font-display">
              Frequently Asked Questions About Steel Weight Calculation
            </h2>
            <FaqAccordion items={calculatorFaqs} defaultOpenIndex={0} />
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
