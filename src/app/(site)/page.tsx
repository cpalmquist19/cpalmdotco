import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/site/config";
import { CopyEmailButton } from "../pitch-deck/copy-email-button";
import {
  DiscoveryWipeStage,
  HeroLensShowcase,
  ZENODO_DOI_URL,
} from "../pitch-deck/lens-showcase";
import { PipelineFlow } from "../pitch-deck/pipeline-flow";

// The title and description are the site's defaults, set in the root layout
export const metadata: Metadata = { alternates: { canonical: "/" } };

const DIVIDER_CLASS =
  "mx-auto h-px w-full max-w-[1180px] bg-[linear-gradient(90deg,transparent,rgba(190,215,255,0.22)_18%,rgba(190,215,255,0.22)_82%,transparent)]";

export default function Home() {
  return (
    <div className="w-full">
      {/* HERO: Full-bleed Apple Keynote opening */}
      <section
        id="top"
        aria-label="Introduction"
        className="relative flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center px-5 pb-28 pt-8 text-center sm:px-7 lg:max-h-[980px] lg:pb-8 lg:pt-4"
      >
        <p className="mb-4 inline-flex flex-wrap items-center justify-center gap-2.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted sm:text-[11px] sm:tracking-[0.16em]">
          <span
            aria-hidden="true"
            className="pd-pulse-dot size-1.5 rounded-full bg-gold shadow-[0_0_10px_rgba(255,209,102,0.85)]"
          />
          <span>ESA Euclid DR1 &times; Gaia DR4 &middot; Software &amp; AI Systems</span>
        </p>

        <h1 className="mb-4 max-w-[1240px] text-balance text-[clamp(32px,8.8vw,40px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#eef4ff] sm:text-[clamp(44px,4.8vw,68px)] sm:leading-[1.04]">
          I find what{" "}
          <span className="bg-[linear-gradient(120deg,#eef4ff_10%,#a9e6ff_55%,#66d9ff_100%)] bg-clip-text text-transparent">
            everyone else missed.
          </span>
        </h1>

        <p className="mb-6 max-w-[720px] text-[14.5px] leading-[1.5] tracking-[-0.01em] text-muted sm:mb-7 sm:text-[clamp(16px,1.35vw,20px)]">
          In production software. In AI agents. In 300&nbsp;million space-telescope records.
        </p>

        <HeroLensShowcase />

        <div className="flex w-full flex-wrap items-center justify-center gap-3 sm:gap-3.5">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-cta px-5 py-3 text-[13px] font-semibold tracking-[-0.01em] text-cta-ink shadow-[0_8px_30px_rgba(102,217,255,0.18)] transition duration-200 hover:-translate-y-0.5 hover:bg-cta-hover hover:shadow-[0_12px_36px_rgba(102,217,255,0.32)] sm:px-6 sm:py-3.5 sm:text-sm"
          >
            Work With Me
          </a>
          <a
            href="#discovery"
            className="inline-flex items-center gap-2 rounded-full border border-[#bed7ff]/22 bg-surface/55 px-5 py-3 text-[13px] font-medium tracking-[-0.01em] text-accent-soft backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-accent/45 hover:bg-accent/10 sm:px-6 sm:py-3.5 sm:text-sm"
          >
            Explore the Discovery <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div
          aria-label="Headline credentials"
          className="mt-5 flex max-w-[280px] flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[10px] tracking-[0.04em] text-faint sm:mt-6 sm:max-w-none sm:text-[11px]"
        >
          <span>14+ yrs production SaaS</span>
          <span aria-hidden="true" className="hidden size-[3px] rounded-full bg-faint/50 sm:block" />
          <span>21 new gravitational lenses</span>
          <span aria-hidden="true" className="hidden size-[3px] rounded-full bg-faint/50 sm:block" />
          <span>0 / 140 false positives</span>
        </div>
      </section>

      <div aria-hidden="true" className={DIVIDER_CLASS} />

      {/* BEAT 01: THE DISCOVERY */}
      <section
        id="discovery"
        aria-labelledby="discovery-heading"
        className="px-5 py-20 sm:px-7 lg:py-[120px]"
      >
        <div className="mx-auto w-full max-w-[1180px]">
          <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-gold before:h-px before:w-[22px] before:bg-current before:opacity-70">
            01 / The Discovery &middot; Real Science, One Laptop GPU
          </p>
          <h2
            id="discovery-heading"
            className="mb-4 max-w-[900px] text-balance text-[clamp(30px,3.8vw,52px)] font-bold leading-[1.09] tracking-[-0.035em] text-[#eef4ff]"
          >
            Over a holiday break, my son Logan and I discovered{" "}
            <span className="text-gold">21 new gravitational lenses.</span>
          </h2>
          <p className="max-w-[720px] text-[16px] leading-[1.55] text-muted sm:text-[19px]">
            Independent AI-assisted search across 300M+ ESA Euclid DR1 &amp; Gaia DR4 records.
            Red-teamed against 89,629 published lenses by an adversarial Skeptic agent and archived
            permanently at CERN Zenodo.
          </p>

          <DiscoveryWipeStage />

          {/* Clean 4-stat proof strip with locked 17/18 copy beside 0/140 */}
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#bed7ff]/12 pt-12 sm:grid-cols-2 lg:mt-[72px] lg:grid-cols-4 lg:gap-9">
            <div className="relative lg:pr-6 lg:after:absolute lg:after:bottom-1.5 lg:after:right-0 lg:after:top-1.5 lg:after:w-px lg:after:bg-[#bed7ff]/12">
              <div className="mb-3 text-[clamp(36px,3.4vw,52px)] font-extrabold leading-none tracking-[-0.045em] text-gold">
                ~6.5 hrs
              </div>
              <div className="mb-1 text-[15px] font-semibold text-[#eef4ff]">
                Active Laptop GPU Runtime
              </div>
              <div className="text-[13.5px] leading-[1.5] text-faint">
                End-to-end discovery &amp; glare subtraction on a single consumer RTX 3070 Ti.
              </div>
            </div>

            <div className="relative lg:pr-6 lg:after:absolute lg:after:bottom-1.5 lg:after:right-0 lg:after:top-1.5 lg:after:w-px lg:after:bg-[#bed7ff]/12">
              <div className="mb-3 text-[clamp(36px,3.4vw,52px)] font-extrabold leading-none tracking-[-0.045em] text-accent-soft">
                0 / 140
              </div>
              <div className="mb-1 text-[15px] font-semibold text-[#eef4ff]">
                Blind Control False Positives
              </div>
              <div className="text-[13.5px] leading-[1.5] text-faint">
                0.00% false-positive rate across blind control star tests.
              </div>
            </div>

            <div className="relative lg:pr-6 lg:after:absolute lg:after:bottom-1.5 lg:after:right-0 lg:after:top-1.5 lg:after:w-px lg:after:bg-[#bed7ff]/12">
              <div className="mb-3 text-[clamp(36px,3.4vw,52px)] font-extrabold leading-none tracking-[-0.045em] text-accent">
                17 / 18
              </div>
              <div className="mb-1 text-[15px] font-semibold text-[#eef4ff]">
                Known lenses still caught
              </div>
              <div className="text-[13.5px] leading-[1.5] text-faint">
                94.4% &mdash; zero false alarms without rejecting everything.
              </div>
            </div>

            <div>
              <div className="mb-3 text-[clamp(36px,3.4vw,52px)] font-extrabold leading-none tracking-[-0.045em] text-accent-soft">
                89,629
              </div>
              <div className="mb-1 text-[15px] font-semibold text-[#eef4ff]">
                Published Lenses Checked
              </div>
              <div className="text-[13.5px] leading-[1.5] text-faint">
                Every candidate red-teamed by an adversarial AI Skeptic against known catalogs.
              </div>
            </div>
          </div>
        </div>
      </section>

      <div aria-hidden="true" className={DIVIDER_CLASS} />

      {/* BEAT 02: WHAT THAT MEANS FOR YOUR BUSINESS (also anchored as #projects for top nav) */}
      <section
        id="projects"
        aria-labelledby="impact-heading"
        className="px-5 py-20 sm:px-7 lg:py-[120px]"
      >
        <div className="mx-auto w-full max-w-[1180px]">
          <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent before:h-px before:w-[22px] before:bg-current before:opacity-70">
            02 / What That Means For Your Business
          </p>
          <h2
            id="impact-heading"
            className="mb-4 max-w-[900px] text-balance text-[clamp(30px,3.8vw,52px)] font-bold leading-[1.09] tracking-[-0.035em] text-[#eef4ff]"
          >
            Most people hire a QA engineer, an AI engineer, and an automation consultant.{" "}
            <span className="text-faint">
              I do all three &mdash; with the same adversarial rigor.
            </span>
          </h2>

          <div className="mt-14 border-t border-[#bed7ff]/12">
            <article className="grid grid-cols-1 items-center gap-6 border-b border-[#bed7ff]/12 py-11 lg:grid-cols-[64px_minmax(0,1.35fr)_minmax(0,0.85fr)] lg:gap-9">
              <div className="self-start pt-1.5 font-mono text-xs tracking-[0.08em] text-accent">
                01
              </div>
              <div>
                <h3 className="mb-3 text-[clamp(24px,2.4vw,32px)] font-bold leading-[1.15] tracking-[-0.03em] text-accent-soft">
                  Legacy QA <span className="mx-1 font-medium text-accent">&rarr;</span> Automated
                </h3>
                <p className="max-w-[560px] text-[15.5px] leading-[1.65] text-muted">
                  At eRSP (Healthcare SaaS, 14+ yrs across support, QA &amp; dev), I
                  built 60+ Playwright E2E tests replacing ~4 hours of manual regression per run on
                  a legacy ColdFusion monolith, maintained a 192-test legacy unit suite, and ran
                  self-hosted GitHub Actions CI/CD.{" "}
                  <Link
                    href="/experience"
                    className="whitespace-nowrap font-medium text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                  >
                    See experience &rarr;
                  </Link>
                </p>
              </div>
              <div className="grid w-full grid-cols-2 gap-6 lg:justify-self-end">
                <div className="border-l border-[#bed7ff]/22 pl-4">
                  <div className="mb-1 whitespace-nowrap text-[clamp(22px,2.3vw,32px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-accent">
                    90% faster
                  </div>
                  <div className="text-[12.5px] leading-[1.4] text-faint">
                    multi-tenant env setup (30 min &rarr; 3 min)
                  </div>
                </div>
                <div className="border-l border-[#bed7ff]/22 pl-4">
                  <div className="mb-1 whitespace-nowrap text-[clamp(22px,2.3vw,32px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-accent-soft">
                    4 hrs &rarr; auto
                  </div>
                  <div className="text-[12.5px] leading-[1.4] text-faint">
                    manual regression replaced per release
                  </div>
                </div>
              </div>
            </article>

            <article className="grid grid-cols-1 items-center gap-6 border-b border-[#bed7ff]/12 py-11 lg:grid-cols-[64px_minmax(0,1.35fr)_minmax(0,0.85fr)] lg:gap-9">
              <div className="self-start pt-1.5 font-mono text-xs tracking-[0.08em] text-accent">
                02
              </div>
              <div>
                <h3 className="mb-3 text-[clamp(24px,2.4vw,32px)] font-bold leading-[1.15] tracking-[-0.03em] text-accent-soft">
                  AI Agents <span className="mx-1 font-medium text-accent">&rarr;</span> Proven Safe
                </h3>
                <p className="max-w-[560px] text-[15.5px] leading-[1.65] text-muted">
                  Built{" "}
                  <Link
                    href="/projects/relay"
                    className="font-semibold text-white underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
                  >
                    Relay
                  </Link>
                  , a 14-tool AI agent with an 11-task evaluation harness and 200+ CI tests
                  verifying the scorer itself. Caught unauthorized file access before deployment and
                  shipped{" "}
                  <Link
                    href="/projects/cpalm-dev"
                    className="font-semibold text-white underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
                  >
                    cpalm.dev &amp; BEAM-E
                  </Link>{" "}
                  with 100+ automated prompt-injection allow/block tests in CI.
                </p>
              </div>
              <div className="grid w-full grid-cols-2 gap-6 lg:justify-self-end">
                <div className="border-l border-[#bed7ff]/22 pl-4">
                  <div className="mb-1 whitespace-nowrap text-[clamp(22px,2.3vw,32px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-accent">
                    6 &rarr; 0
                  </div>
                  <div className="text-[12.5px] leading-[1.4] text-faint">
                    tool errors (55 &rarr; 34 calls after eval fix)
                  </div>
                </div>
                <div className="border-l border-[#bed7ff]/22 pl-4">
                  <div className="mb-1 whitespace-nowrap text-[clamp(22px,2.3vw,32px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-accent-soft">
                    3 / 3 caught
                  </div>
                  <div className="text-[12.5px] leading-[1.4] text-faint">
                    unauthorized reads in local-model runs
                  </div>
                </div>
              </div>
            </article>

            <article className="grid grid-cols-1 items-center gap-6 border-b border-[#bed7ff]/12 py-11 lg:grid-cols-[64px_minmax(0,1.35fr)_minmax(0,0.85fr)] lg:gap-9">
              <div className="self-start pt-1.5 font-mono text-xs tracking-[0.08em] text-accent">
                03
              </div>
              <div>
                <h3 className="mb-3 text-[clamp(24px,2.4vw,32px)] font-bold leading-[1.15] tracking-[-0.03em] text-accent-soft">
                  Zero-to-One Execution
                </h3>
                <p className="max-w-[560px] text-[15.5px] leading-[1.65] text-muted">
                  Went from an empty folder to permanently archived CERN Zenodo science in one
                  holiday break &mdash; orchestrating a 6-agent swarm, GPU glare subtraction, and
                  blind-control statistical validation with zero institutional backing.
                </p>
              </div>
              <div className="grid w-full grid-cols-2 gap-6 lg:justify-self-end">
                <div className="border-l border-[#bed7ff]/22 pl-4">
                  <div className="mb-1 whitespace-nowrap text-[clamp(22px,2.3vw,32px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-gold">
                    21 lenses
                  </div>
                  <div className="text-[12.5px] leading-[1.4] text-faint">
                    new candidates in 300M+ space records
                  </div>
                </div>
                <div className="border-l border-[#bed7ff]/22 pl-4">
                  <div className="mb-1 whitespace-nowrap text-[clamp(22px,2.3vw,32px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-accent-soft">
                    17 / 18
                  </div>
                  <div className="text-[12.5px] leading-[1.4] text-faint">
                    known lenses still caught (94.4%)
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <div aria-hidden="true" className={DIVIDER_CLASS} />

      {/* BEAT 03: INSIDE THE SWARM */}
      <section
        id="method"
        aria-labelledby="method-heading"
        className="px-5 py-20 sm:px-7 lg:py-[120px]"
      >
        <div className="mx-auto w-full max-w-[1180px]">
          <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent before:h-px before:w-[22px] before:bg-current before:opacity-70">
            03 / Inside the Swarm &middot; How I Think
          </p>
          <h2
            id="method-heading"
            className="mb-4 max-w-[900px] text-balance text-[clamp(30px,3.8vw,52px)] font-bold leading-[1.09] tracking-[-0.035em] text-[#eef4ff]"
          >
            One repeatable playbook.{" "}
            <span className="text-faint">From deep-space catalogs to production SaaS.</span>
          </h2>

          <PipelineFlow />
        </div>
      </section>

      <div aria-hidden="true" className={DIVIDER_CLASS} />

      {/* BEAT 04: CTA CLOSER (NO phone number) */}
      <section
        id="contact"
        aria-labelledby="closer-heading"
        className="relative px-5 pb-24 pt-28 text-center sm:px-7 lg:pb-16 lg:pt-[136px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[10%] z-0 h-[360px] w-[min(680px,92vw)] -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(102,217,255,0.13),rgba(255,209,102,0.05)_45%,transparent_72%)] blur-[40px]"
        />
        <div className="relative z-[1] mx-auto max-w-[820px]">
          <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent before:h-px before:w-[22px] before:bg-current before:opacity-70">
            04 / Let&rsquo;s Talk
          </p>
          <h2
            id="closer-heading"
            className="mb-4 text-balance text-[clamp(36px,5vw,68px)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#eef4ff]"
          >
            Have a problem nobody else can crack?{" "}
            <span className="text-accent">Let&rsquo;s fix it.</span>
          </h2>
          <p className="mb-9 text-[15px] text-muted">
            Caleb Palmquist &middot; Indian Trail, NC (Remote) &middot; Available for Senior/Staff
            roles &amp; high-stakes systems work
          </p>

          <div className="mb-[72px] flex flex-wrap items-center justify-center gap-3.5">
            <CopyEmailButton email={EMAIL} />
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#bed7ff]/22 bg-surface/55 px-6 py-3.5 text-sm font-medium tracking-[-0.01em] text-accent-soft backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-accent/45 hover:bg-accent/10"
            >
              Connect on LinkedIn ↗
            </a>
          </div>
        </div>

        <footer className="relative z-[1] mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-5 border-t border-[#bed7ff]/12 pt-7 text-[13px] text-faint">
          <div>&copy; 2026 Caleb Palmquist &middot; cpalm.dev</div>
          <div className="flex flex-wrap items-center gap-6">
            <a href={`mailto:${EMAIL}`} className="text-muted transition-colors hover:text-white">
              Email
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-white"
            >
              GitHub
            </a>
            <Link href="/experience" className="text-muted transition-colors hover:text-white">
              Experience
            </Link>
            <Link href="/skills" className="text-muted transition-colors hover:text-white">
              Skills
            </Link>
            <a
              href="https://www.cpalm.dev/resume/Caleb-Palmquist-Resume.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-white"
            >
              Resume
            </a>
            <a
              href={ZENODO_DOI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-white"
            >
              Zenodo DOI
            </a>
          </div>
        </footer>
      </section>
    </div>
  );
}
