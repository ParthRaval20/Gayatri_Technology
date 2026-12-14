"use client";

import React, { useState, useMemo } from "react";
import { TrendingUp, RotateCcw, MessageSquare } from "lucide-react";

export default function ErpRoiCalculatorClient() {
  const [users, setUsers] = useState<number>(25);
  const [saasPerUserMonth, setSaasPerUserMonth] = useState<number>(2000);
  const [customBuildCost, setCustomBuildCost] = useState<number>(225000);
  const [monthlyHosting, setMonthlyHosting] = useState<number>(2500);
  const [manualHoursWeek, setManualHoursWeek] = useState<number>(20);
  const [hourlyStaffCost, setHourlyStaffCost] = useState<number>(250);

  const metrics = useMemo(() => {
    const safeUsers = Math.max(1, users);
    const saasMonthly = safeUsers * Math.max(0, saasPerUserMonth);
    const saas36Months = saasMonthly * 36;
    const custom36Months = Math.max(0, customBuildCost) + Math.max(0, monthlyHosting) * 36;
    const netLicenseSavings3Yr = saas36Months - custom36Months;

    const monthlySoftwareDelta = saasMonthly - Math.max(0, monthlyHosting);
    const breakEvenMonths =
      monthlySoftwareDelta > 0
        ? Math.ceil(Math.max(0, customBuildCost) / monthlySoftwareDelta)
        : null;

    const annualHoursSaved = Math.max(0, manualHoursWeek) * 52 * 0.75; // conservative 75% manual copy-paste reduction
    const annualLaborValueInr = annualHoursSaved * Math.max(0, hourlyStaffCost);
    const threeYearTotalImpact = netLicenseSavings3Yr + annualLaborValueInr * 3;

    return {
      saasMonthly,
      saas36Months,
      custom36Months,
      netLicenseSavings3Yr,
      breakEvenMonths,
      annualHoursSaved,
      annualLaborValueInr,
      threeYearTotalImpact,
    };
  }, [users, saasPerUserMonth, customBuildCost, monthlyHosting, manualHoursWeek, hourlyStaffCost]);

  const handleReset = () => {
    setUsers(25);
    setSaasPerUserMonth(2000);
    setCustomBuildCost(225000);
    setMonthlyHosting(2500);
    setManualHoursWeek(20);
    setHourlyStaffCost(250);
  };

  const whatsappUrl = `https://wa.me/919328437392?text=${encodeURIComponent(
    `Hello Gayatri Technology, I used the ERP ROI Calculator for ${users} users. 3-Year SaaS cost is ₹${metrics.saas36Months.toLocaleString(
      "en-IN"
    )} vs Custom Owned ₹${metrics.custom36Months.toLocaleString("en-IN")}. Let's scope a custom build.`
  )}`;

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden">
      <div className="bg-[#091C0F] text-white px-5 sm:px-8 py-4 border-b border-[#1C4D29] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <TrendingUp className="w-5 h-5 text-accent-mint" />
          <span className="font-mono text-xs sm:text-sm font-bold tracking-wider uppercase">
            36-Month Custom ERP vs. SaaS TCO Model
          </span>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-accent-mint transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Inputs */}
        <div className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="roi-users" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                1. Total Staff &amp; Floor Users
              </label>
              <input
                id="roi-users"
                type="number"
                min="1"
                max="1000"
                value={users}
                onChange={(e) => setUsers(parseInt(e.target.value, 10) || 1)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-mono font-bold text-ink focus:outline-none focus:border-accent min-h-[44px]"
              />
              <p className="text-[11px] text-muted mt-1">Office, sales, yard &amp; dispatch seats</p>
            </div>

            <div>
              <label htmlFor="roi-saas-seat" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                2. SaaS Fee / User / Month (₹)
              </label>
              <input
                id="roi-saas-seat"
                type="number"
                min="0"
                step="100"
                value={saasPerUserMonth}
                onChange={(e) => setSaasPerUserMonth(parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-mono font-bold text-ink focus:outline-none focus:border-accent min-h-[44px]"
              />
              <p className="text-[11px] text-muted mt-1">Typical B2B SaaS: ₹1,500–₹3,500</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="roi-custom-build" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                3. One-Time Custom Build (₹)
              </label>
              <input
                id="roi-custom-build"
                type="number"
                min="25000"
                step="25000"
                value={customBuildCost}
                onChange={(e) => setCustomBuildCost(parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-mono font-bold text-ink focus:outline-none focus:border-accent min-h-[44px]"
              />
              <p className="text-[11px] text-muted mt-1">100% client-owned codebase</p>
            </div>

            <div>
              <label htmlFor="roi-hosting" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                4. Own Cloud Hosting / Month (₹)
              </label>
              <input
                id="roi-hosting"
                type="number"
                min="0"
                step="500"
                value={monthlyHosting}
                onChange={(e) => setMonthlyHosting(parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-mono font-bold text-ink focus:outline-none focus:border-accent min-h-[44px]"
              />
              <p className="text-[11px] text-muted mt-1">AWS / Hetzner / DigitalOcean VPS</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="roi-hours" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                5. Manual Excel/WhatsApp Hrs/Wk
              </label>
              <input
                id="roi-hours"
                type="number"
                min="0"
                step="1"
                value={manualHoursWeek}
                onChange={(e) => setManualHoursWeek(parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-mono font-bold text-ink focus:outline-none focus:border-accent min-h-[44px]"
              />
            </div>

            <div>
              <label htmlFor="roi-hourly" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                6. Blended Staff Hourly Rate (₹)
              </label>
              <input
                id="roi-hourly"
                type="number"
                min="0"
                step="50"
                value={hourlyStaffCost}
                onChange={(e) => setHourlyStaffCost(parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-mono font-bold text-ink focus:outline-none focus:border-accent min-h-[44px]"
              />
            </div>
          </div>
        </div>

        {/* Outputs */}
        <div className="lg:col-span-5 bg-[#091C0F] text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-5 border border-[#1C4D29]">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#1C4D29] pb-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent-mint">
                3-YEAR FINANCIAL BREAKDOWN
              </span>
              {metrics.breakEvenMonths !== null && (
                <span className="text-[10px] font-mono bg-[#122E1A] text-emerald-300 px-2 py-0.5 rounded border border-[#1C4D29]">
                  Break-even: Mo {metrics.breakEvenMonths}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#122E1A] border border-[#1C4D29]">
                <span className="text-[10px] font-mono text-rose-300 uppercase block">
                  3-Yr SaaS Rent
                </span>
                <span className="text-lg sm:text-xl font-extrabold font-mono text-white tabular-nums mt-0.5 block">
                  ₹{Math.round(metrics.saas36Months).toLocaleString("en-IN")}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#122E1A] border border-[#1C4D29]">
                <span className="text-[10px] font-mono text-accent-mint uppercase block">
                  3-Yr Owned Cost
                </span>
                <span className="text-lg sm:text-xl font-extrabold font-mono text-accent-mint tabular-nums mt-0.5 block">
                  ₹{Math.round(metrics.custom36Months).toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0C2415] border border-[#1C4D29] space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Direct Software License Saved:</span>
                <span className="font-bold text-white tabular-nums">
                  {metrics.netLicenseSavings3Yr >= 0 ? "+" : ""}
                  ₹{Math.round(metrics.netLicenseSavings3Yr).toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Hours Reclaimed / Year (75%):</span>
                <span className="font-bold text-white tabular-nums">
                  {Math.round(metrics.annualHoursSaved).toLocaleString("en-IN")} hrs
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#1C4D29] text-sm">
                <span className="text-slate-200 font-bold">Total 3-Yr Economic Value:</span>
                <span className="text-lg font-extrabold text-accent-mint tabular-nums">
                  ₹{Math.round(metrics.threeYearTotalImpact).toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold transition-colors min-h-[44px]"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Discuss Fixed-Scope Custom Quote</span>
          </a>
        </div>
      </div>
    </div>
  );
}
