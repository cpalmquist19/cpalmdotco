const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Find Blind Spot",
    space: "Bright quasar glare masking faint lensed arcs behind it.",
    saas: "Brittle monoliths, slow setups, and silent LLM failure modes.",
    nodeClass: "border-accent/40 bg-[#0a0f1d] text-accent-soft shadow-[0_0_24px_rgba(102,217,255,0.14)]",
  },
  {
    step: "02",
    title: "Build Automation",
    space: "6-agent swarm & GPU subtraction over 300M+ catalog records.",
    saas: "Playwright E2E suites, self-hosted CI, and 11-task eval harnesses.",
    nodeClass: "border-accent/40 bg-[#0a0f1d] text-accent-soft shadow-[0_0_24px_rgba(102,217,255,0.14)]",
  },
  {
    step: "03",
    title: "Adversarial Skeptic",
    space: "Cross-checked against 89,629 published lenses & 140 blind stars.",
    saas: "200+ scorer tests, unauthorized-read traps & injection gates.",
    nodeClass: "border-gold/55 bg-[#0a0f1d] text-gold shadow-[0_0_24px_rgba(255,209,102,0.16)]",
  },
  {
    step: "04",
    title: "Verified Result",
    space: "21 new candidates, 0 / 140 FP, archived at CERN Zenodo.",
    saas: "90% faster setup, ~4 hrs saved/run, tool errors cut 6 → 0.",
    nodeClass: "border-accent bg-accent/12 text-accent shadow-[0_0_24px_rgba(102,217,255,0.2)]",
  },
] as const;

/** Beat 03: 4-step pipeline tying the space-lens method directly to SaaS & AI engineering */
export function PipelineFlow() {
  return (
    <>
      <div className="relative mt-16">
        <div
          aria-hidden="true"
          className="pd-signal-beam pointer-events-none absolute left-6 right-6 top-6 z-0 hidden h-px overflow-hidden bg-[linear-gradient(90deg,rgba(102,217,255,0.35),rgba(255,209,102,0.6),rgba(102,217,255,0.45))] lg:block"
        />
        <div className="relative z-[1] grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_STEPS.map((item) => (
            <div key={item.step} className="flex flex-col gap-4">
              <div
                className={`grid size-12 place-items-center rounded-full border font-mono text-[13px] font-medium ${item.nodeClass}`}
              >
                {item.step}
              </div>
              <h3 className="text-[20px] font-bold tracking-[-0.025em] text-accent-soft">
                {item.title}
              </h3>
              <div className="flex flex-col gap-3">
                <p className="border-l border-[#bed7ff]/15 pl-3 text-[13.5px] leading-[1.5] text-muted">
                  <strong className="mb-0.5 block font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-gold">
                    Euclid / Gaia
                  </strong>
                  {item.space}
                </p>
                <p className="border-l border-[#bed7ff]/15 pl-3 text-[13.5px] leading-[1.5] text-muted">
                  <strong className="mb-0.5 block font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-accent">
                    SaaS &amp; AI
                  </strong>
                  {item.saas}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[#bed7ff]/12 bg-surface/45 px-6 py-5 text-[13.5px] text-muted">
        <div>
          <strong className="font-semibold text-accent-soft">eRSP Healthcare SaaS</strong> &middot;
          14+ years across support, QA &amp; dev (May 2024&ndash;Oct 2026 Sr. SDET)
        </div>
        <div className="font-mono text-xs tracking-[0.02em] text-accent">
          Support &rarr; Web Dev &rarr; QA Lead &rarr; Sr. SDET
        </div>
      </div>
    </>
  );
}
