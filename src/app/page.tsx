import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustValueStrip from "@/components/TrustValueStrip";
import RealProblemsSection from "@/components/RealProblemsSection";
import ServicesSection from "@/components/ServicesSection";
import SolutionsBento from "@/components/SolutionsBento";
import PortfolioSection from "@/components/PortfolioSection";
import ClientRibbon from "@/components/ClientRibbon";
import { getReviews } from "@/lib/get-reviews";
import TestimonialsSection from "@/components/TestimonialsSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import KnowledgePreviewSection from "@/components/KnowledgePreviewSection";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import {
  siteConfig,
  createPageMetadata,
  getHomePageSchema,
  getPortfolioSoftwareSchema,
  getFaqSchema,
} from "@/lib/seo";

// Regenerate the public HTML on traffic. OAuth requests themselves are never cached.
export const dynamic = "force-static";
export const revalidate = 900;

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.defaultTitle,
  absoluteTitle: siteConfig.defaultTitle,
  description: siteConfig.description,
  path: "/",
  keywords: siteConfig.keywords,
});

const homepageFaqs = [
  {
    q: "What types of custom software and IT solutions does Gayatri Technology build?",
    a: "Gayatri Technology is a global IT agency building custom web platforms, SaaS applications, mobile apps, tailored CRMs and ERPs, e-commerce portals, and AI & WhatsApp workflow automation engineered for businesses across every niche.",
  },
  {
    q: "How does custom software compare to ready-made SaaS like Zoho or SAP?",
    a: "Unlike generic SaaS which charges recurring ₹1,500–₹5,000 per user every month and forces teams into rigid templates, our custom software gives you 100% source code ownership, zero per-seat fees, and screens designed for your team's exact workflow.",
  },
  {
    q: "Can our existing accounting, CRM, or payment tools connect with your software?",
    a: "Yes. We design custom operational front-ends that manage client inquiries, inventory, billing, and mobile workflows while syncing clean financial ledgers and webhooks seamlessly with Tally, payment gateways, CRM APIs, and WhatsApp.",
  },
  {
    q: "How long does a typical custom software project take to deliver?",
    a: "Web platforms and digital portals typically launch in 2 to 4 weeks, while full multi-module ERPs and custom operational systems deploy in 4 to 8 weeks through phased milestone sprints.",
  },
  {
    q: "Do you work across different industries and deliver globally?",
    a: "Yes. Operating remotely from Gujarat, India as a global technology partner, we build custom software for startups, logistics firms, calibration labs, hospitality brands, healthcare, salons, education, B2B commerce, and manufacturing clients across India, Australia, UAE, Europe, and North America.",
  },
];

export default async function Home() {
  const homePageSchema = getHomePageSchema();
  const softwareSchema = getPortfolioSoftwareSchema();
  const feed = await getReviews();
  const faqSchema = getFaqSchema(homepageFaqs);

  return (
    <div className="flex min-h-screen min-h-[100dvh] flex-col bg-paper overflow-x-clip w-full">
      <JsonLd data={homePageSchema} id="homepage-webpage-schema" />
      <JsonLd data={softwareSchema} id="software-schema" />
      <JsonLd data={faqSchema} id="homepage-faq-schema" />
      <Navbar />
      <main className="flex-1 w-full overflow-x-clip">
        <HeroSection />
        <ClientRibbon />
        <TrustValueStrip />
        <RealProblemsSection />
        <PortfolioSection reviews={feed.reviews} />
        <SolutionsBento />
        <ServicesSection />
        <TestimonialsSection feed={feed} />
        <WhyChooseUsSection />
        <KnowledgePreviewSection />

        {/* Home Page Synchronized FAQ Section (AEO Standard) */}
        <section className="py-14 sm:py-20 bg-paper border-b border-rule">
          <div className="screen-container max-w-4xl mx-auto">
            <div className="mb-10 text-left">
              <span className="text-accent font-bold text-xs uppercase tracking-wider block mb-2 font-mono">
                FREQUENTLY ASKED QUESTIONS &bull; AEO STANDARDS
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-ink tracking-tight font-display mb-3">
                Questions Business Owners Ask Before Building Custom Software
              </h2>
              {/* Standalone 40-60 Word Direct Answer Block for AEO */}
              <p className="aeo-answer text-sm sm:text-base text-ink-2 leading-relaxed">
                Gayatri Technology is a global IT agency and technology partner for businesses across every niche. We replace fragmented spreadsheets and expensive per-seat SaaS subscriptions with 100% owned websites, mobile apps, custom ERPs, and AI workflow automations engineered around how your business operates, backed by fixed-milestone pricing and direct senior engineer access.
              </p>
            </div>

            <FaqAccordion items={homepageFaqs} defaultOpenIndex={0} />
          </div>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
