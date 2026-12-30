"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type MouseEvent } from "react";
import { NAV, isActive } from "@/site/config";
import { ResumeMenu } from "./resume-menu";

/** How long a clicked link ignores further clicks while its page loads */
const PENDING_MS = 1500;

const ITEM =
  "block whitespace-nowrap rounded-full border transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent";
const IDLE = "border-transparent text-muted hover:bg-white/[0.06] hover:text-accent-soft";
const ACTIVE = "border-accent/35 bg-accent/12 text-accent-soft";
const CTA = "border-[#bed7ff]/20 bg-white/[0.05] text-accent-soft hover:border-accent/40 hover:bg-accent/12 hover:text-white";

/**
 * The primary nav, rendered from NAV. "bar" sits in the sticky header from md up. "row" is the
 * compact full-width pill row directly under the header below md.
 */
export function SiteNav({ variant }: { variant: "bar" | "row" }) {
  const pathname = usePathname();
  const row = variant === "row";
  const pending = useRef<{ href: string; until: number } | null>(null);

  useEffect(() => {
    pending.current = null;
  }, [pathname]);

  function skipRepeat(event: MouseEvent, href: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (href.includes("#")) return;
    const now = event.timeStamp;
    if (href === pathname || (pending.current?.href === href && now < pending.current.until)) {
      event.preventDefault();
      return;
    }
    pending.current = { href, until: now + PENDING_MS };
  }

  return (
    <nav
      aria-label="Primary"
      className={row ? "px-5 sm:px-7 md:hidden" : "hidden md:block"}
    >
      <ul
        className={`flex items-center justify-between gap-1 rounded-full border border-[#bed7ff]/12 bg-surface/55 p-1 backdrop-blur-xl ${
          row ? "w-full text-[13px]" : "text-[13px]"
        }`}
      >
        {NAV.map((item) => {
          if (item.kind === "resume") {
            return <ResumeMenu key={item.label} align={row ? "end" : "center"} compact={row} />;
          }
          const padding = row ? "px-2.5 py-1.5" : "px-3.5 py-1.5";
          if (item.kind === "external") {
            if (row) return null;
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${ITEM} ${padding} ${item.cta ? CTA : IDLE}`}
                >
                  {item.label}
                </a>
              </li>
            );
          }
          const active = isActive(item.paths, pathname);
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                onClick={(event) => skipRepeat(event, item.href)}
                aria-current={active ? "page" : undefined}
                className={`${ITEM} ${padding} ${active ? ACTIVE : IDLE}`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
