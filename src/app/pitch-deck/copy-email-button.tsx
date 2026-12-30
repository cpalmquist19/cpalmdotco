"use client";

import { useEffect, useRef, useState } from "react";

/** One-click email copy CTA with accessible toast confirmation and mailto fallback */
export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2.5 rounded-full bg-cta px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] text-cta-ink shadow-[0_8px_30px_rgba(102,217,255,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-cta-hover hover:shadow-[0_12px_36px_rgba(102,217,255,0.32)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span>{email}</span>
        <span aria-hidden="true" className="text-xs opacity-65">
          {copied ? "Copied" : "Copy"}
        </span>
      </button>
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-7 left-1/2 z-[80] -translate-x-1/2 rounded-full border border-accent/40 bg-[#0e1424]/92 px-4 py-2.5 text-[12.5px] font-medium text-accent-soft backdrop-blur-md transition-all duration-200 ${
          copied ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {copied ? `Copied ${email}` : ""}
      </div>
    </>
  );
}
