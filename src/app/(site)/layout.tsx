import Image from "next/image";
import Link from "next/link";
import { asset } from "@/lib/asset";
import { ChatPanel } from "../chat/chat-panel";
import { StarfieldCanvas } from "../pitch-deck/starfield-canvas";
import { SiteNav } from "../site-nav";

/**
 * Full-width Concept D ("Pitch Deck Narrative") shell shared by every route:
 * ambient radial nebula wash, continuous 60fps starfield Canvas backdrop, sleek sticky header,
 * full-width <main> (centered subpage panels via <View>), and a single persistent floating <ChatPanel />
 * mounted once so live /api/chat conversations survive route navigations.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-x-clip bg-night font-sans text-[#eef4ff]">
      {/* Ambient cosmic radial wash (transparent over body #080B14 so starfield sits visibly above it) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_84%_56%_at_50%_6%,rgba(64,118,210,0.24),transparent_66%),radial-gradient(ellipse_68%_42%_at_50%_54%,rgba(255,209,102,0.065),transparent_70%),radial-gradient(ellipse_72%_48%_at_78%_82%,rgba(102,217,255,0.095),transparent_68%)]"
      />
      <StarfieldCanvas />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2] bg-[radial-gradient(ellipse_95%_90%_at_50%_45%,transparent_56%,rgba(3,5,10,0.58)_100%)]"
      />

      {/* Sticky frosted minimal header */}
      <header className="sticky top-0 z-40 h-16 w-full shrink-0 border-b border-[#bed7ff]/10 bg-night/75 backdrop-blur-xl">
        <div className="mx-auto flex h-full w-full max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-7">
          <Link
            href="/"
            className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full text-sm font-semibold tracking-[-0.01em] text-accent-soft transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span className="size-9 shrink-0 overflow-hidden rounded-full bg-surface ring-2 ring-white/20 shadow-[0_0_16px_rgba(102,217,255,0.18)] transition group-hover:ring-gold/60">
              <Image
                src={asset("/caleb_headshot.jpg")}
                alt=""
                width={72}
                height={72}
                className="size-full origin-[50%_30%] scale-[1.35] object-cover"
              />
            </span>
            <span>Caleb Palmquist</span>
          </Link>

          <SiteNav variant="bar" />

          <Link
            href="/#contact"
            className="shrink-0 whitespace-nowrap rounded-full bg-cta px-4 py-2 text-[13px] font-semibold text-cta-ink transition duration-200 hover:-translate-y-px hover:bg-cta-hover hover:shadow-[0_8px_24px_rgba(102,217,255,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Work With Me
          </Link>
        </div>
      </header>

      <div className="relative z-30 mx-auto w-full max-w-[1180px] shrink-0 pt-2.5 md:hidden">
        <SiteNav variant="row" />
      </div>

      <main className="relative z-10 flex w-full flex-1 flex-col">{children}</main>

      {/* Persistent floating BEAM-E drawer (closed pill by default, survives route changes) */}
      <ChatPanel />
    </div>
  );
}
