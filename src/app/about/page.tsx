import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import {
  CheckCircle2,
  MapPin,
  ArrowRight,
  MessageCircle,
  Phone,
  Mail,
  Eye,
  Terminal,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBanner from "@/components/CtaBanner";
import FaqAccordion from "@/components/FaqAccordion";
import { siteConfig, getBreadcrumbSchema, getFaqSchema, createPageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { LinkedinIcon } from "@/components/SocialIcons";
import FounderPhoto from "@/components/FounderPhoto";

export const metadata: Metadata = createPageMetadata({
  title: "About Parth Raval & Global IT Engineering Agency",
  description:
    "Gayatri Technology is a founder-led global IT & software engineering agency founded by Parth Raval, partnering with businesses across every niche worldwide.",
  path: "/about",
  openGraphTitle: "About Gayatri Technology | Your Global Technology Partner",
  openGraphDescription:
    "Custom software, web platforms, mobile apps, ERPs, and automation engineered around how your business scales globally.",
});

const aboutFaqs = [
  {
    q: "Who founded Gayatri Technology and who actually builds our software?",
    a: "Gayatri Technology was founded by Parth Raval, Founder & Lead Software Architect based in Gujarat, India. Unlike agencies that pass projects to junior freelancers after a sales pitch, senior engineers architect your database, write production code, and ship every milestone directly with you.",
  },
  {
    q: "What kinds of businesses and industries do you partner with?",
    a: "We serve businesses across every niche globally—from SaaS startups, global freight logistics, calibration labs, and B2B commerce to hospitality, salons, education, healthcare, institutions, and manufacturing operations.",
  },
  {
    q: "Do you work with international clients remotely?",
    a: "Yes. Operating remotely from Gujarat, India as a global technology partner, we deliver full-stack Next.js platforms, mobile applications, custom ERPs, and workflow automations for teams across India, Australia, UAE, Europe, and North America.",
  },
];

const principles = [
  {
    num: "01",
    title: "Understand Before Building",
    desc: "We first understand how your business makes money, where delays occur, and how your team interacts with customers and inventory. We don't jump to writing code before mapping the actual business problem.",
  },
  {
    num: "02",
    title: "Build For The Workflow",
    desc: "Software should adapt to your company rather than force your people into a generic template. If your warehouse calculates steel by shape or your orders flow through WhatsApp, we build directly around that reality.",
  },
  {
    num: "03",
    title: "Keep It Practical",
    desc: "Technology should solve a real headache, not exist just to look impressive or complex. Interfaces must be simple enough that warehouse supervisors and busy owners can operate them effortlessly from a phone.",
  },
  {
    num: "04",
    title: "Build For The Long Term",
    desc: "We write clean, standard code with strict database integrity so your system remains stable, fast, and easy to maintain as your business scales over the next 5 to 10 years.",
  },
];

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);
  const aboutFaqSchema = getFaqSchema(aboutFaqs);

  const aboutSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${siteConfig.url}/about#webpage`,
        url: `${siteConfig.url}/about`,
        name: "About Gayatri Technology",
        description:
          "Gayatri Technology is a global IT & custom software engineering agency founded by Parth Raval, partnering with ambitious businesses worldwide.",
        isPartOf: {
          "@id": `${siteConfig.url}/#website`,
        },
        about: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/about#parth-raval`,
        name: "Parth Raval",
        jobTitle: "Founder & Lead Software Architect",
        description:
          "Software architect helping businesses worldwide across every niche build custom web platforms, mobile applications, ERPs, SaaS, and workflow automations.",
        url: `${siteConfig.url}/about`,
        sameAs: [siteConfig.social.linkedin.url],
        worksFor: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
    ],
  };

  return (
    <div className="flex min-h-screen min-h-[100dvh] flex-col bg-[#F8FAFC] overflow-x-hidden md:overflow-x-clip w-full">
      <JsonLd data={breadcrumbSchema} id="about-breadcrumb-schema" />
      <JsonLd data={aboutSchema} id="about-page-schema" />
      <JsonLd data={aboutFaqSchema} id="about-faq-schema" />
      <Navbar />

      <main className="flex-1">
        {/* Split Founder & Studio Introduction Header */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-[#E2E8F0]">
          <div className="screen-container">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Column: Mission Story & Single H1 */}
              <div data-motion="rise" className="lg:col-span-7 space-y-5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#00875A] block">
                  GLOBAL IT AGENCY &bull; SERVING ALL NICHES WORLDWIDE
                </span>

                <h1 className="text-2xl min-[360px]:text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#091C0F] tracking-tight font-display leading-[1.14]">
                  A technology partner built around your business—not rigid software templates.
                </h1>

                <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed pt-2">
                  <p>
                    Ambitious businesses in every industry run into the same scaling bottleneck: they grow rapidly,
                    while their customer experiences, booking workflows, inventory records, and internal operations remain
                    trapped in scattered spreadsheets, disconnected apps, and repetitive WhatsApp threads.
                  </p>
                  <p>
                    Off-the-shelf SaaS packages rarely adapt to how great businesses actually operate. They charge
                    ballooning per-user subscription fees, bloat screens with irrelevant fields, and limit custom
                    automation across sales, dispatch, finance, and customer engagement.
                  </p>
                  <p>
                    That is why Gayatri Technology exists. We partner directly with founders and business leaders across
                    every niche globally—building fast, intuitive websites, mobile apps, custom ERPs, and AI
                    automations tailored around your competitive edge.
                  </p>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#091C0F]">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <MapPin className="w-4 h-4 text-[#00875A]" />
                    <span>
                      Global Remote Delivery &bull; Headquartered in Gujarat, India &bull; Serving Clients Worldwide
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <Terminal className="w-4 h-4 text-[#00875A]" />
                    <span>Founder-Led Architecture</span>
                  </div>
                </div>

                <div className="pt-4 hidden lg:flex flex-row gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-[#091C0F] hover:bg-[#163820] text-white px-6 py-3 rounded-full text-xs font-bold transition-all shadow-md min-h-[44px]"
                  >
                    <span>Tell Us What You Need</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#47C56E]" />
                  </Link>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-white text-[#091C0F] border border-[#E2E8F0] px-5 py-3 rounded-full text-xs font-bold hover:bg-[#F0FDF4] transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>Talk on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Right Column: High-Resolution Founder Card */}
              <div data-motion="panel" className="lg:col-span-5">
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                    <span className="text-xs font-bold text-[#00875A] uppercase tracking-wider font-mono">
                      LEAD ENGINEER &amp; FOUNDER
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600 bg-white px-2.5 py-0.5 rounded-full border border-[#E2E8F0]">
                      Gujarat, India &bull; Global
                    </span>
                  </div>

                  {/* Founder Profile Identity */}
                  <div className="flex items-start gap-4">
                    <FounderPhoto size="md" />
                    <div>
                      <h2 className="text-xl font-bold text-[#091C0F] font-display">
                        Parth Raval
                      </h2>
                      <p className="text-xs sm:text-sm font-semibold text-[#00875A]">
                        Founder &amp; Lead Software Engineer
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        B.E. Computer Science • Full-Stack Systems Architect
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#E2E8F0] pt-4">
                    <p className="italic">
                      &ldquo;I believe software should be practical before anything else. A system is only
                      good if the person on the warehouse floor or at the billing desk actually enjoys
                      using it every single day.&rdquo;
                    </p>
                    <p className="italic">
                      &ldquo;When you work with Gayatri Technology, you don&apos;t get passed around between
                      sales agents and outsourced developers. You talk directly with the engineers
                      designing and writing your codebase.&rdquo;
                    </p>
                  </div>

                  {/* Direct Contact Credentials */}
                  <div className="p-4 bg-white rounded-xl border border-[#E2E8F0] space-y-2.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-[#00875A]" />
                        <a href="tel:+919328437392" className="font-semibold text-[#091C0F] hover:text-[#00875A]">
                          +91 93284 37392
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-[#00875A]" />
                        <a href="mailto:info@gayatritechnology.in" className="font-semibold text-[#091C0F] hover:text-[#00875A]">
                          info@gayatritechnology.in
                        </a>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2.5">
                      <a
                        href={siteConfig.social.linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] hover:border-[#0077b5] text-xs font-bold text-[#091C0F] hover:text-[#0077b5] transition-all shadow-2xs"
                      >
                        <LinkedinIcon className="w-3.5 h-3.5 text-[#0077b5]" />
                        <span>LinkedIn Profile</span>
                      </a>
                      <a
                        href={siteConfig.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#25D366]/10 border border-[#25D366]/30 text-xs font-bold text-[#128C7E] hover:bg-[#25D366]/20 transition-all"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                        <span>Direct WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Four Principles That Guide Our Work */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="screen-container">
            <div data-motion="rise" className="max-w-3xl mb-10 sm:mb-14">
              <span className="text-[#00875A] font-bold text-xs uppercase tracking-wider block mb-2 font-mono">
                OUR PHILOSOPHY
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#091C0F] tracking-tight font-display">
                Four principles that guide our work
              </h2>
              <p className="text-base text-[#475569] mt-2">
                We avoid corporate jargon and focus on what actually creates long-term value for a business.
              </p>
            </div>

            <div data-motion="cards" className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {principles.map((item, idx) => {
                return (
                  <div
                    key={idx}
                    className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs hover:border-[#47C56E]/60 transition-all space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[#00875A] bg-[#47C56E]/12 px-2.5 py-1 rounded-md border border-[#47C56E]/20">
                        {item.num}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-[#47C56E]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#091C0F] font-display">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Seamless Cross-Link to 8-Week Delivery Lifecycle replacing duplicate process section */}
            <div data-motion="panel" className="mt-8 p-5 sm:p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#091C0F] block">
                  Looking for our 8-week engineering sprint lifecycle &amp; 30-day floor warranty?
                </span>
                <p className="text-xs text-slate-500">
                  Inspect our 5-phase delivery blueprint, UAT milestones, and zero-downtime deployment process.
                </p>
              </div>
              <Link
                href="/services#process"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#091C0F] hover:bg-[#163820] text-white text-xs font-bold transition-all shrink-0 shadow-xs"
              >
                <span>Explore Delivery Lifecycle</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#47C56E]" />
              </Link>
            </div>
          </div>
        </section>

        {/* Real Evidence Highlight */}
        <section className="py-12 sm:py-16 bg-white border-b border-[#E2E8F0]">
          <div className="screen-container">
            <div data-motion="panel" className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#FAFCFF] border border-[#E2E8F0] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-[#00875A] uppercase tracking-wider block">
                  REAL PRODUCTION EVIDENCE
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#091C0F] font-display">
                  See how we built Gayatri Steel&apos;s 10-module operational suite
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] max-w-xl">
                  Inspect real mobile screens for multi-company stock tracking, shape-aware auto weight,
                  and digital delivery challans currently in active production.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center gap-2 bg-[#091C0F] hover:bg-[#163820] text-white px-6 py-3 rounded-full text-xs sm:text-sm font-bold transition-all shadow-md"
                >
                  <Eye className="w-4 h-4 text-[#47C56E]" />
                  <span>Inspect Case Studies &amp; UI</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Studio AEO FAQ Section */}
        <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="screen-container max-w-4xl mx-auto">
            <div className="mb-10 text-left">
              <span className="text-[#00875A] font-bold text-xs uppercase tracking-wider block mb-2 font-mono">
                AGENCY OVERVIEW &bull; AEO STANDARDS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091C0F] tracking-tight font-display mb-3">
                Who is Gayatri Technology and how do we partner with global businesses?
              </h2>
              <p className="aeo-answer text-sm sm:text-base text-[#475569] leading-relaxed">
                Gayatri Technology is a founder-led global IT and custom software engineering agency led by Parth Raval from Gujarat, India. We partner with startups, service brands, B2B teams, and enterprises across every niche to engineer fast web platforms, mobile apps, custom ERPs, and automations with 100% source code ownership and zero recurring seat taxes.
              </p>
            </div>

            <FaqAccordion items={aboutFaqs} defaultOpenIndex={0} />
          </div>
        </section>

        {/* CTA Banner */}
        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
}