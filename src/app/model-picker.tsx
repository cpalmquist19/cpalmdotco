"use client";

import { useId, useRef, useState } from "react";
import { CHAT_MODELS, type ModelId } from "@/lib/models";
import { ProviderLogo, logoFor } from "./provider-logos";
import { useDismiss } from "./use-dismiss";

const MODELS = CHAT_MODELS.map((m) => ({ ...m, logo: logoFor(m.provider) }));

// A controlled picker: the chat panel owns the selection and sends it with each message
export function ModelPicker({ value, onChange }: { value: ModelId; onChange: (id: ModelId) => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const model = MODELS.find((m) => m.id === value) ?? MODELS[0];

  function select(id: ModelId) {
    onChange(id);
    setOpen(false);
  }

  useDismiss(rootRef, open, () => setOpen(false));

  return (
    <div ref={rootRef} className="relative w-36 shrink-0 sm:w-40">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Model: ${model.provider} ${model.name}`}
        title={`${model.provider} · ${model.name}`}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="flex h-9 w-full items-center justify-between gap-2 rounded-full border border-white/10 bg-white/[0.06] pl-2.5 pr-2 text-xs font-medium text-[#E6F1FF] transition-colors hover:border-[#66D9FF]/40 hover:bg-white/[0.11] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66D9FF]/70"
      >
        <span className="flex min-w-0 items-center gap-2">
          <ProviderLogo path={model.logo} className="size-4 shrink-0" />
          <span className="truncate">{model.name}</span>
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`size-3.5 shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="Model"
          className="absolute bottom-full left-0 z-20 mb-2.5 w-56 overflow-hidden rounded-xl border border-white/12 bg-[#0B101D]/96 p-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl"
        >
          {MODELS.map((m) => {
            const selected = m.id === model.id;
            return (
              <button
                key={m.id}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                onClick={() => select(m.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                  selected
                    ? "bg-[#66D9FF]/15 text-[#E6F1FF]"
                    : "text-slate-300 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                <ProviderLogo path={m.logo} className="size-4 shrink-0" />
                <span className="flex-1">
                  <span className="block text-sm font-medium">{m.name}</span>
                  <span className="block text-[11px] text-slate-400">{m.provider}</span>
                </span>
                {selected && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-4 shrink-0 text-[#66D9FF]"
                    aria-hidden="true"
                  >
                    <path d="M5 12l4 4 10-10" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
