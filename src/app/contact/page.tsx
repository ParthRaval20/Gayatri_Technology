import React from "react";
import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import JsonLd from "@/components/JsonLd";
import { siteConfig, getBreadcrumbSchema, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Gayatri Technology | Global IT Partner",
  description:
    "Contact Parth Raval and the Gayatri Technology software engineering team. Discuss your custom web platform, mobile app, ERP, or AI automation worldwide.",
  path: "/contact",
  openGraphTitle: "Contact Gayatri Technology | Your Global Technology Partner",
  openGraphDescription:
    "Tell us what you're trying to build or automate. Direct conversation with engineers helping businesses in every niche worldwide.",
});

export default function ContactPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${siteConfig.url}/contact#webpage`,
        url: `${siteConfig.url}/contact`,
        name: "Contact Gayatri Technology",
        description:
          "Contact Parth Raval and the Gayatri Technology global IT agency to discuss custom web platforms, SaaS, mobile apps, ERPs, and business automation.",
        isPartOf: {
          "@id": `${siteConfig.url}/#website`,
        },
        mainEntity: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
    ],
  };

  return (
    <div className="flex min-h-screen min-h-[100dvh] flex-col bg-white overflow-x-hidden md:overflow-x-clip w-full">
      <JsonLd data={breadcrumbSchema} id="contact-breadcrumb-schema" />
      <JsonLd data={contactPageSchema} id="contact-page-schema" />
      <Navbar />

      <main className="flex-1 pt-4 sm:pt-8">
        {/* Direct Form & Timeline Sidebar without redundant top hero */}
        <ContactSection isPageHeading={true} />
      </main>

      <Footer />
    </div>
  );
}
