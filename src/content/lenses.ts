// Discovery write-up sent to the chat model as part of its system prompt.
export const LENSES = `21 New Strong Gravitational Lens Candidates (Space Discovery)
Archive: https://doi.org/10.5281/zenodo.25670586 (CERN Zenodo)
Co-researchers: Caleb Palmquist & Logan Palmquist (his son), Independent Researchers
Data: ESA Euclid DR1 & ESA Gaia DR4 (300M+ space-telescope records)
Status: Publicly archived on CERN Zenodo; write-up queued for Research Notes of the AAS (RNAAS)

What it is:
Over a holiday break, Caleb and his son Logan discovered 21 previously uncatalogued strong gravitational lens candidates by mining 300M+ records from the European Space Agency's Euclid DR1 and Gaia DR4 space-telescope releases. Strong gravitational lenses occur when a massive foreground galaxy or cluster bends spacetime enough to warp background light into glowing arcs, Einstein rings, or multiple images of a single quasar.

How they built and validated it:
- Hardware & runtime: ~6.5 hours of active runtime on a single laptop RTX 3070 Ti GPU — no supercomputer or institutional cluster.
- Multi-agent swarm with adversarial Skeptic: A 6-agent AI swarm coordinated discovery, cross-matching, and red-teaming. An adversarial Skeptic agent challenged every candidate against 89,629 previously published gravitational lenses and common impostors (artifacts, blends, foreground stars) before anything survived.
- Blind validation (paired controls):
  - 0 / 140 false positives (0.00%) on blind control stars.
  - 17 / 18 known lenses still caught (94.4% — zero false alarms without rejecting everything).
  - Why both numbers matter together: achieving zero false positives is trivial if a filter rejects everything. Still catching 17 of 18 real known lenses proves the pipeline didn't cheat with overly strict thresholds.

4 flagship candidates featured on this site:
- Complete 360° Einstein Ring — EUCL J153743.51+700218.1: Subtracting the bright foreground quasar glare reveals a full circle of warped background light.
- 150° Warped Gravitational Arc — EUCL J021410.73-325744.0: Background light bent into a glowing crescent around a distant quasar after glare removal.
- Twin Blue Arcs Around an Infrared Galaxy — EUCL J051030.00-231033.0: A massive galaxy invisible in optical light bends blue arcs onto opposite sides.
- One Quasar Split Into Twin Images (0.78") — EUCL J053216.79-375137.5: Cataloged as one dot, warped spacetime splits a single quasar into twin images (Image A and Image B) separated by 0.78 arcseconds.

Why it matters for engineering & AI work:
The same discipline Caleb applies to legacy SaaS QA and AI agent evaluation harnesses — automate the search, add an adversarial critic, validate against blind controls so you don't fool yourself — produced novel, Zenodo-archived astrophysics results on consumer hardware.

Not specified:
Caleb has not disclosed exact publication dates, referee feedback, or telescope follow-up schedules for the candidates beyond the CERN Zenodo archive and queued RNAAS note. Do not invent spectroscopic confirmation or peer-review acceptance; describe them accurately as strong gravitational lens candidates.`;
