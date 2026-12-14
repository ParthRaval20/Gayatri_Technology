"use client";

import React, { useState, useMemo } from "react";
import { Calculator, RotateCcw, Copy, Check, MessageSquare } from "lucide-react";

type ShapeType = "round" | "flat" | "square" | "pipe" | "hex";
type LengthUnit = "mm" | "cm" | "m" | "ft";

interface MaterialPreset {
  id: string;
  name: string;
  density: number; // g/cm³
  examples: string;
}

const MATERIALS: MaterialPreset[] = [
  { id: "tool-steel", name: "Tool & Die Steel", density: 7.85, examples: "D2, H13, P20, 1.2083, EN31" },
  { id: "mild-steel", name: "Mild / Carbon Steel", density: 7.85, examples: "MS, EN8, EN19, C45" },
  { id: "ss-304", name: "Stainless Steel 304 / 316", density: 7.93, examples: "AISI 304, 304L, 316L" },
  { id: "ss-410", name: "Stainless Steel 410 / 420", density: 7.75, examples: "AISI 410, 420, 1.4021" },
  { id: "aluminium", name: "Aluminium Alloy", density: 2.7, examples: "6061, 6082, 7075" },
  { id: "brass", name: "Brass", density: 8.5, examples: "C360, Free-Cutting Brass" },
  { id: "copper", name: "Copper", density: 8.96, examples: "ETP, Electrolytic Copper" },
  { id: "custom", name: "Custom Density", density: 7.85, examples: "Enter exact g/cm³" },
];

const SHAPES: { id: ShapeType; label: string }[] = [
  { id: "round", label: "Round Bar" },
  { id: "flat", label: "Flat Bar / Plate" },
  { id: "square", label: "Square Bar" },
  { id: "pipe", label: "Hollow Pipe / Tube" },
  { id: "hex", label: "Hexagonal Bar" },
];

const UNIT_TO_MM: Record<LengthUnit, number> = {
  mm: 1,
  cm: 10,
  m: 1000,
  ft: 304.8,
};

export default function SteelWeightCalculatorClient() {
  const [shape, setShape] = useState<ShapeType>("round");
  const [materialId, setMaterialId] = useState<string>("tool-steel");
  const [customDensity, setCustomDensity] = useState<number>(7.85);
  const [lengthUnit, setLengthUnit] = useState<LengthUnit>("mm");

  // Dimensions in mm (except length which converts via lengthUnit)
  const [dimA, setDimA] = useState<number>(90); // Diameter / Width / Side / OD / Across-Flats
  const [dimB, setDimB] = useState<number>(25); // Thickness (flat or pipe wall)
  const [lengthVal, setLengthVal] = useState<number>(2100);
  const [quantity, setQuantity] = useState<number>(10);
  const [ratePerKg, setRatePerKg] = useState<number>(185);
  const [copiedResult, setCopiedResult] = useState<boolean>(false);

  const activeMaterial = MATERIALS.find((m) => m.id === materialId) || MATERIALS[0];
  const density = materialId === "custom" ? Math.max(0.1, customDensity) : activeMaterial.density;

  const result = useMemo(() => {
    const L_mm = Math.max(0, lengthVal) * UNIT_TO_MM[lengthUnit];
    const a_mm = Math.max(0, dimA);
    const b_mm = Math.max(0, dimB);
    const qty = Math.max(1, Math.floor(quantity || 1));

    // Area in mm²
    let areaMm2 = 0;
    let validationError = "";

    if (shape === "round") {
      const r = a_mm / 2;
      areaMm2 = Math.PI * r * r;
    } else if (shape === "flat") {
      areaMm2 = a_mm * b_mm;
    } else if (shape === "square") {
      areaMm2 = a_mm * a_mm;
    } else if (shape === "pipe") {
      if (b_mm * 2 >= a_mm && a_mm > 0) {
        validationError = "Wall thickness × 2 must be smaller than outer diameter.";
      } else {
        const outerR = a_mm / 2;
        const innerR = outerR - b_mm;
        areaMm2 = Math.PI * (outerR * outerR - innerR * innerR);
      }
    } else if (shape === "hex") {
      // Across-flats (s): Area = (sqrt(3) / 2) * s^2
      areaMm2 = (Math.sqrt(3) / 2) * a_mm * a_mm;
    }

    // 1 cm³ = 1000 mm³; mass (kg) = (Volume_mm3 / 1000) * density_g_cm3 / 1000 = Volume_mm3 * density / 1_000_000
    const volumeMm3 = areaMm2 * L_mm;
    const unitWeightKg = (volumeMm3 * density) / 1_000_000;
    const totalWeightKg = unitWeightKg * qty;
    const totalTonnes = totalWeightKg / 1000;
    const totalCostInr = totalWeightKg * Math.max(0, ratePerKg || 0);

    return {
      unitWeightKg,
      totalWeightKg,
      totalTonnes,
      totalCostInr,
      qty,
      validationError,
    };
  }, [shape, dimA, dimB, lengthVal, lengthUnit, density, quantity, ratePerKg]);

  const handleReset = () => {
    setShape("round");
    setMaterialId("tool-steel");
    setCustomDensity(7.85);
    setLengthUnit("mm");
    setDimA(90);
    setDimB(25);
    setLengthVal(2100);
    setQuantity(10);
    setRatePerKg(185);
  };

  const summaryText = `Metal Weight Estimate (${SHAPES.find((s) => s.id === shape)?.label} — ${activeMaterial.name} @ ${density} g/cm³): ${result.unitWeightKg.toFixed(3)} kg/pc × ${result.qty} pcs = ${result.totalWeightKg.toFixed(2)} kg (Est. ₹${Math.round(result.totalCostInr).toLocaleString("en-IN")}) via gayatritechnology.in/tools/steel-weight-calculator`;

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(summaryText).then(() => {
        setCopiedResult(true);
        setTimeout(() => setCopiedResult(false), 2000);
      });
    }
  };

  const whatsappRfqUrl = `https://wa.me/919328437392?text=${encodeURIComponent(
    `Hello Gayatri Technology, I used your Steel Weight Calculator and want to discuss building a custom inventory/weight ERP for our business.\n\nSample Estimate:\n${summaryText}`
  )}`;

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden">
      <div className="bg-[#091C0F] text-white px-5 sm:px-8 py-4 border-b border-[#1C4D29] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Calculator className="w-5 h-5 text-accent-mint" />
          <span className="font-mono text-xs sm:text-sm font-bold tracking-wider uppercase">
            Live Metallurgy Weight &amp; Batch Cost Engine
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
        {/* Left Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Shape Selector */}
          <div>
            <label className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
              1. Cross-Section Profile
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SHAPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setShape(s.id)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer min-h-[44px] ${
                    shape === s.id
                      ? "bg-ink text-accent-mint border-ink shadow-xs"
                      : "bg-paper-2 text-ink-2 border-rule hover:border-accent"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Material Preset */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="material-select" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                2. Alloy / Material Grade
              </label>
              <select
                id="material-select"
                value={materialId}
                onChange={(e) => setMaterialId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-semibold text-ink focus:outline-none focus:border-accent min-h-[44px]"
              >
                {MATERIALS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.density} g/cm³)
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-muted mt-1">{activeMaterial.examples}</p>
            </div>

            <div>
              <label htmlFor="density-input" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                Density (g/cm³)
              </label>
              <input
                id="density-input"
                type="number"
                step="0.01"
                min="0.1"
                disabled={materialId !== "custom"}
                value={density}
                onChange={(e) => setCustomDensity(parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-mono font-bold text-ink disabled:opacity-75 focus:outline-none focus:border-accent min-h-[44px]"
              />
            </div>
          </div>

          {/* Physical Dimensions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="dim-a" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                {shape === "round"
                  ? "Diameter (mm)"
                  : shape === "flat"
                  ? "Width (mm)"
                  : shape === "square"
                  ? "Side Width (mm)"
                  : shape === "pipe"
                  ? "Outer Dia OD (mm)"
                  : "Across Flats (mm)"}
              </label>
              <input
                id="dim-a"
                type="number"
                step="0.1"
                min="0"
                value={dimA}
                onChange={(e) => setDimA(parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-mono font-bold text-ink focus:outline-none focus:border-accent min-h-[44px]"
              />
            </div>

            {(shape === "flat" || shape === "pipe") && (
              <div>
                <label htmlFor="dim-b" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                  {shape === "flat" ? "Thickness (mm)" : "Wall Thickness (mm)"}
                </label>
                <input
                  id="dim-b"
                  type="number"
                  step="0.1"
                  min="0"
                  value={dimB}
                  onChange={(e) => setDimB(parseFloat(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-mono font-bold text-ink focus:outline-none focus:border-accent min-h-[44px]"
                />
              </div>
            )}

            <div className={shape === "flat" || shape === "pipe" ? "" : "sm:col-span-2"}>
              <label htmlFor="length-val" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                Length ({lengthUnit})
              </label>
              <div className="flex gap-2">
                <input
                  id="length-val"
                  type="number"
                  step="1"
                  min="0"
                  value={lengthVal}
                  onChange={(e) => setLengthVal(parseFloat(e.target.value) || 0)}
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-mono font-bold text-ink focus:outline-none focus:border-accent min-h-[44px]"
                />
                <select
                  aria-label="Length unit"
                  value={lengthUnit}
                  onChange={(e) => setLengthUnit(e.target.value as LengthUnit)}
                  className="px-3 py-2.5 rounded-xl bg-paper-2 border border-rule text-xs font-mono font-bold text-ink focus:outline-none focus:border-accent min-h-[44px]"
                >
                  <option value="mm">mm</option>
                  <option value="cm">cm</option>
                  <option value="m">m</option>
                  <option value="ft">ft</option>
                </select>
              </div>
            </div>
          </div>

          {/* Quantity & Rate */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="qty-input" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                Piece Quantity
              </label>
              <input
                id="qty-input"
                type="number"
                step="1"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 1)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-mono font-bold text-ink focus:outline-none focus:border-accent min-h-[44px]"
              />
            </div>

            <div>
              <label htmlFor="rate-input" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink mb-2">
                Material Rate (₹ / kg)
              </label>
              <input
                id="rate-input"
                type="number"
                step="1"
                min="0"
                value={ratePerKg}
                onChange={(e) => setRatePerKg(parseFloat(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-paper-2 border border-rule text-sm font-mono font-bold text-ink focus:outline-none focus:border-accent min-h-[44px]"
              />
            </div>
          </div>

          {result.validationError && (
            <p role="alert" className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-3.5 py-2.5 rounded-xl">
              {result.validationError}
            </p>
          )}
        </div>

        {/* Right Live Output Panel */}
        <div className="lg:col-span-5 bg-[#091C0F] text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-5 border border-[#1C4D29]">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#1C4D29] pb-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent-mint">
                COMPUTED WEIGHT TELEMETRY
              </span>
              <span className="text-[10px] font-mono bg-[#122E1A] text-emerald-300 px-2 py-0.5 rounded border border-[#1C4D29]">
                &lt;1ms Instant
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#122E1A] border border-[#1C4D29]">
                <span className="text-[10px] font-mono text-slate-300 uppercase block">
                  Weight / Piece
                </span>
                <span className="text-xl sm:text-2xl font-extrabold font-mono text-white tabular-nums mt-0.5 block">
                  {result.unitWeightKg.toFixed(3)} <span className="text-xs text-accent-mint">kg</span>
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#122E1A] border border-[#1C4D29]">
                <span className="text-[10px] font-mono text-slate-300 uppercase block">
                  Batch Total ({result.qty} pcs)
                </span>
                <span className="text-xl sm:text-2xl font-extrabold font-mono text-accent-mint tabular-nums mt-0.5 block">
                  {result.totalWeightKg.toFixed(2)} <span className="text-xs text-white">kg</span>
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0C2415] border border-[#1C4D29] space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-300">Total Tonnage:</span>
                <span className="font-bold text-white tabular-nums">{result.totalTonnes.toFixed(4)} MT</span>
              </div>
              <div className="flex items-center justify-between text-sm font-mono pt-2 border-t border-[#1C4D29]">
                <span className="text-slate-300">Est. Material Value:</span>
                <span className="text-lg font-extrabold text-accent-mint tabular-nums">
                  ₹{Math.round(result.totalCostInr).toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-[#1C4D29]">
            <button
              type="button"
              onClick={handleCopy}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer min-h-[44px]"
            >
              {copiedResult ? (
                <>
                  <Check className="w-4 h-4 text-accent-mint" />
                  <span className="text-accent-mint">Copied Specification!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Weight Summary</span>
                </>
              )}
            </button>

            <a
              href={whatsappRfqUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold transition-colors min-h-[44px]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Need This Inside a Custom ERP?</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
