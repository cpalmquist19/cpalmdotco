import Image from "next/image";
import { asset } from "@/lib/asset";
import type { ChatPhase } from "./types";

const STATUS_LABEL: Record<ChatPhase, string> = {
  idle: "Online",
  waiting: "Thinking…",
  streaming: "Responding…",
};

/** Compact sheet header: 36px circular BEAM-E avatar, live mono status, and close button. */
export function ChatHeader({ phase, onClose }: { phase: ChatPhase; onClose: () => void }) {
  const active = phase !== "idle";

  return (
    <header className="relative flex shrink-0 items-center gap-3 border-b border-white/10 px-4 py-3">
      {/* Subtle top Concept D cyan hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#66D9FF]/50 to-transparent"
      />

      <div className="relative size-9 shrink-0">
        {active && (
          <span
            aria-hidden="true"
            className="absolute -inset-0.5 rounded-full bg-[#66D9FF]/35 blur-[3px] motion-safe:animate-pulse"
          />
        )}
        <div
          className={`relative size-9 overflow-hidden rounded-full bg-[#080B14] ring-1 transition-shadow duration-300 ${
            active
              ? "ring-[#66D9FF]/80 shadow-[0_0_16px_rgba(102,217,255,0.45)]"
              : "ring-[#66D9FF]/45"
          }`}
        >
          <Image
            src={asset("/beame/BEAM-E-avatar.jpg")}
            alt="BEAM-E"
            width={160}
            height={160}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h2 className="text-[15px] font-semibold leading-none tracking-tight text-[#E6F1FF]">
            BEAM-E
          </h2>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#66D9FF]/90">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full bg-[#66D9FF] ${active ? "motion-safe:animate-pulse" : ""}`}
            />
            {STATUS_LABEL[phase]}
          </span>
        </div>
        <p className="mt-1 truncate text-[11.5px] leading-none text-slate-400">
          Ask about Caleb&rsquo;s work, evals, or 21 lenses.
        </p>
      </div>

      <button
        type="button"
        aria-label="Close BEAM-E chat"
        onClick={onClose}
        className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-[#66D9FF]/45 hover:bg-white/[0.09] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#66D9FF]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
          aria-hidden="true"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </header>
  );
}
