"use client";

import React from "react";
import {
  FileSpreadsheet,
  MessageCircle,
  Building2,
  FileCheck2,
  XCircle,
  CheckCircle2,
} from "lucide-react";

interface ComparisonRow {
  title: string;
  icon: React.ElementType;
  before: {
    tool: string;
    description: string;
  };
  after: {
    system: string;
    description: string;
  };
}

const comparisonRows: ComparisonRow[] = [
  {
    title: "Double Entry & Copying Data",
    icon: FileSpreadsheet,
    before: {
      tool: "Handwritten Diary & Excel Sheets",
      description:
        "Staff write orders in pocket notebooks, re-type them into an inventory spreadsheet, and copy them once more for billing or dispatch.",
    },
    after: {
      system: "Unified Operational Core",
      description:
        "One single touchpoint on phone or PC updates live stock, reserves pieces, and generates GST delivery challans automatically.",
    },
  },
  {
    title: "WhatsApp Chaos & Client Inquiries",
    icon: MessageCircle,
    before: {
      tool: "Scattered WhatsApp Chats & Calls",
      description:
        "Photos of bills, dimension scribbles, and lorry details get buried in group chats. Customers call repeatedly to check order status.",
    },
    after: {
      system: "Automated WhatsApp API Triggers",
      description:
        "Customers automatically receive a clean branded message with vehicle number and live download link for their PDF delivery challan.",
    },
  },
  {
    title: "Inventory Tracking & Multi-Branch Sync",
    icon: Building2,
    before: {
      tool: "Disconnected Files Across Godowns",
      description:
        "Stock counts in Rajkot and Jamnagar differ from physical yard piles. Promised material gets double-allocated or delayed at the gate.",
    },
    after: {
      system: "Live Multi-Branch Inventory",
      description:
        "Real-time piece counters, low-stock warnings, and isolated company ledgers across all sister entities on one single screen.",
    },
  },
  {
    title: "Manual Reports & Rigid Off-the-Shelf Tools",
    icon: FileCheck2,
    before: {
      tool: "3-Day Month-End Excel Consolidation",
      description:
        "Off-the-shelf ERPs demand 20 irrelevant fields, forcing staff to abandon the software and spend days manually stitching spreadsheets.",
    },
    after: {
      system: "Fast, Tailored Floor Systems",
      description:
        "Touch-friendly screens built for actual operators. Instant automated reports on tonnage, dispatches, and balances in 1 click.",
    },
  },
];

export default function RealProblemsSection() {
  return (
    <section className="scroll-section py-16 sm:py-20 lg:py-24 bg-paper-2 border-b border-rule overflow-hidden">
      <div className="screen-container">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14 scroll-reveal">
          <span className="text-accent font-bold text-xs uppercase tracking-wider block mb-2 font-mono">
            OPERATIONAL REALITIES &bull; BEFORE VS. AFTER
          </span>
          <h2 className="text-[length:var(--text-section)] tracking-[var(--tracking-display)] leading-[1.12] font-display font-extrabold text-ink mb-3">
            Has your business outgrown Excel, WhatsApp and disconnected tools?
          </h2>
          {/* Standalone 40-60 Word Direct Answer Block for AEO */}
          <p className="aeo-answer text-[length:var(--text-lead)] text-ink-2 leading-relaxed">
            Most growing industrial businesses stall not because of weak demand, but because manual spreadsheets, paper registers, and disorganized WhatsApp threads create duplicate data entry, conflicting stock counts, and delayed dispatches. Custom operational software replaces fragmented tools with one centralized database tailored to your team&apos;s exact daily workflow.
          </p>
        </div>

        {/* Native Semantic HTML Table for Search & Answer Engine Extraction */}
        <div className="bg-paper rounded-2xl sm:rounded-3xl border border-rule shadow-xs overflow-hidden scroll-reveal-scale delay-150">
          <table className="w-full text-left border-collapse block lg:table">
            <caption className="sr-only">
              Comparison of manual Excel and WhatsApp workflows versus custom operational software built by Gayatri Technology
            </caption>
            <thead className="hidden lg:table-header-group">
              <tr className="bg-ink text-white text-xs font-mono font-bold tracking-wider uppercase border-b border-rule-dark">
                <th scope="col" className="py-3.5 px-6 sm:px-8 w-[18%] text-rule">
                  Workflow Friction
                </th>
                <th scope="col" className="py-3.5 px-6 sm:px-8 w-[41%] text-rose-300">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                    <span>How It Runs Today (Excel + WhatsApp + Diary)</span>
                  </span>
                </th>
                <th scope="col" className="py-3.5 px-6 sm:px-8 w-[41%] text-accent-mint">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent-light" />
                    <span>How It Runs On A Custom Engineered System</span>
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule block lg:table-row-group">
              {comparisonRows.map((row, idx) => {
                const Icon = row.icon;
                return (
                  <tr
                    key={idx}
                    className="p-4 sm:p-7 lg:p-0 grid grid-cols-1 gap-3.5 sm:gap-5 lg:table-row hover:bg-paper-2 transition-colors align-middle"
                  >
                    {/* Pillar Title */}
                    <th
                      scope="row"
                      className="lg:py-6 lg:px-6 lg:border-r lg:border-rule text-left font-normal block lg:table-cell"
                    >
                      <div className="flex flex-row lg:flex-col items-center justify-start lg:justify-center text-left lg:text-center gap-2.5 lg:gap-0 pb-1 lg:pb-0 border-b lg:border-b-0 border-rule">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0 lg:mb-1.5 shadow-2xs">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs sm:text-[11px] font-bold text-ink font-display">
                          {row.title}
                        </span>
                      </div>
                    </th>

                    {/* Before State */}
                    <td className="lg:py-6 lg:px-7 block lg:table-cell">
                      <div className="space-y-1.5 bg-rose-50/60 lg:bg-transparent p-3.5 sm:p-4 lg:p-0 rounded-xl border border-rose-100 lg:border-0">
                        <div className="flex items-center gap-2 text-rose-800 lg:text-ink-2 flex-wrap">
                          <span className="lg:hidden text-[11px] font-semibold text-rose-700 bg-rose-200/70 border border-rose-300/60 px-2 py-0.5 rounded-full inline-flex items-center gap-1 font-mono">
                            <XCircle className="w-3 h-3 text-rose-700 shrink-0" />
                            <span>Today&apos;s manual bottleneck</span>
                          </span>
                          <div className="hidden lg:flex items-center gap-1.5 text-rose-600">
                            <XCircle className="w-4 h-4 shrink-0" />
                          </div>
                          <span className="text-xs font-bold font-mono uppercase tracking-wide">
                            {row.before.tool}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-muted leading-relaxed lg:pl-5">
                          {row.before.description}
                        </p>
                      </div>
                    </td>

                    {/* After State */}
                    <td className="lg:py-6 lg:px-7 block lg:table-cell">
                      <div className="space-y-1.5 bg-emerald-50/70 lg:bg-transparent p-3.5 sm:p-4 lg:p-0 rounded-xl border border-emerald-100 lg:border-0">
                        <div className="flex items-center gap-2 text-accent flex-wrap">
                          <span className="lg:hidden text-[11px] font-semibold text-emerald-800 bg-emerald-200/70 border border-emerald-300/60 px-2 py-0.5 rounded-full inline-flex items-center gap-1 font-mono">
                            <CheckCircle2 className="w-3 h-3 text-emerald-800 shrink-0" />
                            <span>Custom system fix</span>
                          </span>
                          <div className="hidden lg:flex items-center gap-1.5 text-accent">
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                          </div>
                          <span className="text-xs font-bold font-mono uppercase tracking-wide">
                            {row.after.system}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-ink font-medium leading-relaxed lg:pl-5">
                          {row.after.description}
                        </p>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
