"use client";

import Image from "next/image";
import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { asset } from "@/lib/asset";

type LensMode = "sub" | "raw";
type DiscoveryKey = "ring" | "arc" | "twin" | "quasar";

interface DiscoveryItem {
  key: DiscoveryKey;
  index: string;
  title: string;
  tabTitle: string;
  coords: string;
  rawSrc: string;
  afterSrc: string;
  leftLabel: string;
  rightLabel: string;
  tone: "gold" | "cyan";
  blurb: string;
}

const DISCOVERIES: DiscoveryItem[] = [
  {
    key: "ring",
    index: "01",
    title: "Complete 360° Einstein Ring",
    tabTitle: "Complete 360° Einstein Ring",
    coords: "EUCL J153743.51+700218.1",
    rawSrc: "/lenses/einstein_ring_raw.png",
    afterSrc: "/lenses/einstein_ring_subtracted.png",
    leftLabel: "Raw Euclid Light",
    rightLabel: "Glare Removed",
    tone: "gold",
    blurb:
      "Subtracting the bright foreground quasar glare reveals a complete 360° circle of warped background light hidden directly beneath it.",
  },
  {
    key: "arc",
    index: "02",
    title: "150° Warped Gravitational Arc",
    tabTitle: "150° Warped Gravitational Arc",
    coords: "EUCL J021410.73-325744.0",
    rawSrc: "/lenses/crescent_arc_raw.png",
    afterSrc: "/lenses/crescent_arc_subtracted.png",
    leftLabel: "Raw Euclid Light",
    rightLabel: "Isolated Arc",
    tone: "gold",
    blurb:
      "Background galaxy light bent into a sweeping glowing crescent around a distant quasar after PSF subtraction removes the blinding core.",
  },
  {
    key: "twin",
    index: "03",
    title: "Twin Blue Arcs Around an IR Galaxy",
    tabTitle: "Twin Blue Arcs (IR Galaxy)",
    coords: "EUCL J051030.00-231033.0",
    rawSrc: "/lenses/twin_blue_arcs_raw.png",
    afterSrc: "/lenses/twin_blue_arcs_optical.png",
    leftLabel: "Optical + IR Color",
    rightLabel: "Optical Blue Arcs",
    tone: "cyan",
    blurb:
      "A massive galaxy nearly invisible in optical light bends a distant blue galaxy into crisp twin arcs on opposite sides.",
  },
  {
    key: "quasar",
    index: "04",
    title: "One Quasar Split Into Twin Images",
    tabTitle: 'Split Quasar (0.78" Twins)',
    coords: "EUCL J053216.79-375137.5",
    rawSrc: "/lenses/split_quasar_raw.png",
    afterSrc: "/lenses/split_quasar_split.png",
    leftLabel: "Euclid Space Color",
    rightLabel: '0.10"/px Split (0.78")',
    tone: "cyan",
    blurb:
      "Cataloged as a single point source — warped spacetime splits one quasar into resolved twin images separated by 0.78 arcseconds.",
  },
];

const HERO_OPTICS = [
  {
    key: "ring",
    title: "Complete 360° Einstein Ring",
    coords: "EUCL J153743.51+700218.1",
    rawSrc: "/lenses/einstein_ring_raw.png",
    subSrc: "/lenses/einstein_ring_subtracted.png",
    rawAlt: "EUCL J153743.51+700218.1 raw Euclid space color",
    subAlt: "EUCL J153743.51+700218.1 complete 360 degree Einstein ring after quasar glare removal",
    outerClass: "pd-spin-cw",
    innerClass: "pd-spin-ccw",
    arcA: "M 140 20 A 120 120 0 0 1 253 98",
    arcB: "M 140 260 A 120 120 0 0 1 27 182",
  },
  {
    key: "arc",
    title: "150° Warped Gravitational Arc",
    coords: "EUCL J021410.73-325744.0",
    rawSrc: "/lenses/crescent_arc_raw.png",
    subSrc: "/lenses/crescent_arc_subtracted.png",
    rawAlt: "EUCL J021410.73-325744.0 raw Euclid space color",
    subAlt:
      "EUCL J021410.73-325744.0 150 degree warped gravitational arc after quasar glare removal",
    outerClass: "pd-spin-ccw-slow",
    innerClass: "pd-spin-cw-slow",
    arcA: "M 48 64 A 120 120 0 0 1 214 45",
    arcB: "M 232 216 A 120 120 0 0 1 66 235",
  },
] as const;

export const ZENODO_DOI_URL = "https://doi.org/10.5281/zenodo.25670586";

/**
 * Hero twin real Euclid lens showcase with rotating SVG astronomical reticles,
 * hover/click raw-to-glare-removed reveal, and shared pill toggle.
 */
export function HeroLensShowcase() {
  const [globalMode, setGlobalMode] = useState<LensMode>("sub");
  const [hovered, setHovered] = useState<Record<string, boolean>>({});
  const [locked, setLocked] = useState<Record<string, LensMode>>({});

  function effectiveMode(key: string): LensMode {
    if (locked[key]) return locked[key];
    if (hovered[key]) return globalMode === "sub" ? "raw" : "sub";
    return globalMode;
  }

  function setAll(mode: LensMode) {
    setGlobalMode(mode);
    setLocked({});
  }

  function toggleOne(key: string) {
    const next: LensMode = effectiveMode(key) === "sub" ? "raw" : "sub";
    setLocked((prev) => ({ ...prev, [key]: next }));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>, key: string) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleOne(key);
    }
  }

  return (
    <div className="relative mb-6 flex w-full max-w-[820px] flex-col items-center">
      <div className="relative grid w-full grid-cols-2 items-center justify-items-center gap-3.5 sm:gap-9 before:pointer-events-none before:absolute before:left-[8%] before:right-[8%] before:top-[43%] before:h-px before:bg-[linear-gradient(90deg,transparent,rgba(102,217,255,0.22)_25%,rgba(255,209,102,0.28)_50%,rgba(102,217,255,0.22)_75%,transparent)]">
        {HERO_OPTICS.map((optic) => {
          const mode = effectiveMode(optic.key);
          const isRaw = mode === "raw";

          return (
            <div
              key={optic.key}
              role="button"
              tabIndex={0}
              data-mode={mode}
              aria-label={`Toggle ${optic.title} between raw Euclid light and quasar glare removed`}
              onPointerEnter={() => setHovered((prev) => ({ ...prev, [optic.key]: true }))}
              onPointerLeave={() => setHovered((prev) => ({ ...prev, [optic.key]: false }))}
              onClick={() => toggleOne(optic.key)}
              onKeyDown={(event) => handleKeyDown(event, optic.key)}
              className="group relative z-[2] flex cursor-pointer flex-col items-center gap-3 transition-transform duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <div className="relative grid size-[158px] place-items-center sm:size-[266px]">
                <div
                  aria-hidden="true"
                  className={`pd-halo-breathe pointer-events-none absolute inset-1.5 rounded-full blur-[24px] transition-opacity duration-700 ${
                    isRaw
                      ? "bg-[radial-gradient(circle,rgba(190,215,255,0.24)_0%,rgba(102,217,255,0.1)_42%,transparent_74%)] opacity-65"
                      : "bg-[radial-gradient(circle,rgba(255,209,102,0.4)_0%,rgba(255,168,76,0.17)_38%,rgba(102,217,255,0.05)_62%,transparent_76%)] opacity-95"
                  }`}
                />

                <svg
                  viewBox="0 0 280 280"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 size-[calc(100%+24px)] overflow-visible"
                >
                  <g className={optic.outerClass} opacity="0.58">
                    <circle
                      cx="140"
                      cy="140"
                      r="130"
                      stroke="rgba(102,217,255,0.28)"
                      strokeWidth="0.9"
                      strokeDasharray="3 7"
                    />
                    <path
                      d="M 140 6 L 140 16 M 140 264 L 140 274 M 6 140 L 16 140 M 264 140 L 274 140"
                      stroke="rgba(255,209,102,0.85)"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M 46 46 L 53 53 M 227 227 L 234 234 M 234 46 L 227 53 M 53 227 L 46 234"
                      stroke="rgba(102,217,255,0.55)"
                      strokeWidth="0.9"
                    />
                  </g>
                  <g className={optic.innerClass} opacity="0.72">
                    <path
                      d={optic.arcA}
                      stroke="rgba(255,209,102,0.68)"
                      strokeWidth="1.15"
                      strokeLinecap="round"
                    />
                    <path
                      d={optic.arcB}
                      stroke="rgba(102,217,255,0.46)"
                      strokeWidth="1"
                      strokeLinecap="round"
                    />
                  </g>
                </svg>

                <div
                  className={`relative size-[136px] overflow-hidden rounded-full border bg-[#020307] shadow-[0_0_0_1px_rgba(102,217,255,0.08),0_20px_55px_rgba(0,0,0,0.65),inset_0_0_28px_rgba(0,0,0,0.6)] transition-colors duration-500 after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:shadow-[inset_0_0_26px_8px_rgba(4,6,12,0.62)] sm:size-[224px] ${
                    isRaw
                      ? "border-[#b4d2ff]/30"
                      : "border-gold/40 group-hover:border-gold/65"
                  }`}
                >
                  <Image
                    src={asset(optic.rawSrc)}
                    alt={optic.rawAlt}
                    width={264}
                    height={263}
                    priority
                    className={`absolute inset-0 size-full select-none object-cover transition-[opacity,transform] duration-700 ease-out ${
                      isRaw ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
                    }`}
                  />
                  <Image
                    src={asset(optic.subSrc)}
                    alt={optic.subAlt}
                    width={263}
                    height={263}
                    priority
                    className={`absolute inset-0 size-full select-none object-cover transition-[opacity,transform] duration-700 ease-out ${
                      isRaw ? "scale-[1.02] opacity-0" : "scale-[1.08] opacity-100"
                    }`}
                  />
                </div>
              </div>

              <div className="flex flex-col items-center gap-0.5">
                <span className="text-[12px] font-semibold leading-tight tracking-[-0.015em] text-accent-soft sm:text-[14px]">
                  {optic.title}
                </span>
                <span className="font-mono text-[9px] tracking-[0.02em] text-faint sm:text-[11px]">
                  {optic.coords}
                </span>
                <span
                  className={`mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] transition-colors duration-300 sm:text-[9.5px] ${
                    isRaw ? "text-accent" : "text-gold"
                  }`}
                >
                  {isRaw ? "Raw Euclid Light" : "Glare Removed"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Shared mode toggle pill */}
      <div
        role="group"
        aria-label="Toggle Euclid glare subtraction"
        className="mt-4 inline-flex items-center gap-1 rounded-full border border-[#bed7ff]/15 bg-[#0e1322]/75 p-1 backdrop-blur-md"
      >
        <button
          type="button"
          onClick={() => setAll("raw")}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-all duration-200 sm:px-3.5 sm:text-xs ${
            globalMode === "raw"
              ? "bg-white/10 text-accent-soft shadow-[inset_0_1px_0_rgba(255,255,255,0.09)]"
              : "text-muted hover:text-white"
          }`}
        >
          <span
            aria-hidden="true"
            className={`size-1.5 rounded-full transition-all ${
              globalMode === "raw"
                ? "bg-accent opacity-100 shadow-[0_0_8px_#66d9ff]"
                : "bg-current opacity-45"
            }`}
          />
          Raw Euclid Light
        </button>
        <button
          type="button"
          onClick={() => setAll("sub")}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-all duration-200 sm:px-3.5 sm:text-xs ${
            globalMode === "sub"
              ? "bg-gold/10 text-gold shadow-[inset_0_1px_0_rgba(255,255,255,0.09)]"
              : "text-muted hover:text-white"
          }`}
        >
          <span
            aria-hidden="true"
            className={`size-1.5 rounded-full transition-all ${
              globalMode === "sub"
                ? "bg-gold opacity-100 shadow-[0_0_8px_#ffd166]"
                : "bg-current opacity-45"
            }`}
          />
          Quasar Glare Removed
        </button>
      </div>
      <p className="mt-2 font-mono text-[9.5px] tracking-[0.04em] text-faint sm:text-[10.5px]">
        Real ESA Euclid DR1 cutouts &middot; Hover or tap either lens to compare
      </p>
    </div>
  );
}

/**
 * Beat 01 interactive before/after wipe slider supporting drag, click presets, and keyboard arrows,
 * paired with the 4 flagship Euclid discovery switcher and CERN Zenodo archive link.
 */
export function DiscoveryWipeStage() {
  const [selectedKey, setSelectedKey] = useState<DiscoveryKey>("ring");
  const [splitPct, setSplitPct] = useState(46);
  const [dragging, setDragging] = useState(false);

  const active = DISCOVERIES.find((d) => d.key === selectedKey) ?? DISCOVERIES[0];
  const isCyan = active.tone === "cyan";

  function updateFromClientX(target: HTMLDivElement, clientX: number) {
    const rect = target.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(0, Math.min(100, pct)));
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.currentTarget, event.clientX);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    updateFromClientX(event.currentTarget, event.clientX);
  }

  function handleSliderKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setSplitPct((prev) => Math.max(0, prev - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setSplitPct((prev) => Math.min(100, prev + 5));
    }
  }

  function selectDiscovery(key: DiscoveryKey) {
    setSelectedKey(key);
    setSplitPct(46);
  }

  return (
    <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      {/* Wipe Slider Shell */}
      <div
        data-tone={active.tone}
        className="relative w-full max-w-[540px] rounded-[22px] border border-[#bed7ff]/20 bg-[linear-gradient(180deg,rgba(16,22,40,0.72),rgba(9,12,22,0.86))] p-4 shadow-[0_36px_90px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)]"
      >
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Before and after comparison for ${active.title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(splitPct)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onKeyDown={handleSliderKeyDown}
          className="relative aspect-square w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-[14px] bg-[#020307] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Image
            src={asset(active.rawSrc)}
            alt={`${active.title} — ${active.leftLabel}`}
            fill
            sizes="(min-width: 1024px) 508px, 100vw"
            className="pointer-events-none select-none object-cover [filter:contrast(1.04)_saturate(1.06)]"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: `inset(0 0 0 ${splitPct}%)` }}
          >
            <Image
              src={asset(active.afterSrc)}
              alt={`${active.title} — ${active.rightLabel}`}
              fill
              sizes="(min-width: 1024px) 508px, 100vw"
              className="pointer-events-none select-none object-cover [filter:contrast(1.04)_saturate(1.06)]"
            />
          </div>

          <span className="pointer-events-none absolute left-3.5 top-3.5 z-[4] rounded-full border border-white/15 bg-night/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-accent-soft backdrop-blur-md">
            {active.leftLabel}
          </span>
          <span
            className={`pointer-events-none absolute right-3.5 top-3.5 z-[4] rounded-full border bg-night/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] backdrop-blur-md ${
              isCyan ? "border-accent/40 text-accent" : "border-gold/40 text-gold"
            }`}
          >
            {active.rightLabel}
          </span>

          <div
            aria-hidden="true"
            style={{ left: `${splitPct}%` }}
            className={`pointer-events-none absolute inset-y-0 z-[5] w-[1.5px] -translate-x-[0.75px] ${
              isCyan
                ? "bg-[linear-gradient(180deg,rgba(102,217,255,0.2),#66d9ff_25%,#66d9ff_75%,rgba(102,217,255,0.2))] shadow-[0_0_18px_rgba(102,217,255,0.72)]"
                : "bg-[linear-gradient(180deg,rgba(255,209,102,0.2),#ffd166_25%,#ffd166_75%,rgba(255,209,102,0.2))] shadow-[0_0_18px_rgba(255,209,102,0.72)]"
            }`}
          >
            <div
              className={`absolute left-1/2 top-1/2 grid size-[42px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[1.5px] bg-night/90 backdrop-blur-md ${
                isCyan
                  ? "border-accent text-accent shadow-[0_0_24px_rgba(102,217,255,0.42),0_8px_20px_rgba(0,0,0,0.6)]"
                  : "border-gold text-gold shadow-[0_0_24px_rgba(255,209,102,0.42),0_8px_20px_rgba(0,0,0,0.6)]"
              }`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l-6-6 6-6" />
                <path d="M15 6l6 6-6 6" />
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="inline-flex gap-1.5" role="group" aria-label="Comparison split presets">
            {[
              { label: "Raw", pct: 100 },
              { label: "Split", pct: 46 },
              { label: "Isolated", pct: 0 },
            ].map((preset) => {
              const presetActive = Math.abs(preset.pct - splitPct) < 6;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setSplitPct(preset.pct)}
                  className={`rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    presetActive
                      ? isCyan
                        ? "border-accent/45 bg-accent/10 text-accent-soft"
                        : "border-gold/45 bg-gold/10 text-accent-soft"
                      : "border-[#bed7ff]/15 text-muted hover:text-white"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[10.5px] text-faint">
            Drag slider &middot; {active.coords}
          </span>
        </div>
      </div>

      {/* 4 Flagship Discovery Switcher */}
      <div className="flex flex-col gap-6">
        <div
          role="tablist"
          aria-label="Flagship gravitational lens discoveries"
          className="flex flex-col border-t border-[#bed7ff]/12"
        >
          {DISCOVERIES.map((item) => {
            const isSelected = item.key === selectedKey;
            const itemCyan = item.tone === "cyan";

            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectDiscovery(item.key)}
                className={`relative grid w-full grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-4 border-b border-[#bed7ff]/12 px-4 py-4 text-left transition-colors before:absolute before:inset-y-0 before:left-0 before:w-[2px] ${
                  isSelected
                    ? itemCyan
                      ? "bg-accent/[0.06] before:bg-accent"
                      : "bg-gold/[0.06] before:bg-gold"
                    : "hover:bg-[#bed7ff]/[0.03] before:bg-transparent"
                }`}
              >
                <Image
                  src={asset(item.afterSrc)}
                  alt=""
                  width={104}
                  height={104}
                  className="size-[52px] rounded-[10px] border border-white/15 bg-[#020307] object-cover"
                />
                <div className="min-w-0">
                  <div className="mb-0.5 text-[16px] font-semibold tracking-[-0.015em] text-accent-soft">
                    {item.tabTitle}
                  </div>
                  <div className="font-mono text-[11px] text-faint">{item.coords}</div>
                </div>
                <span
                  className={`font-mono text-[11px] ${
                    isSelected ? (itemCyan ? "text-accent" : "text-gold") : "text-faint"
                  }`}
                >
                  {item.index}
                </span>
              </button>
            );
          })}
        </div>

        <p className="px-1 text-[15px] leading-[1.6] text-muted">{active.blurb}</p>

        <a
          href={ZENODO_DOI_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2.5 rounded-xl border border-[#bed7ff]/20 bg-surface/60 px-4 py-3 text-[13px] text-accent-soft transition hover:-translate-y-0.5 hover:border-gold/50 hover:bg-gold/10"
        >
          <span>CERN Zenodo Archive</span>
          <span className="font-mono text-xs text-gold">doi.org/10.5281/zenodo.25670586 ↗</span>
        </a>
      </div>
    </div>
  );
}
