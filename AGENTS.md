<!-- The Singularity Workshop moniker -->
<p align="center"><a href="https://github.com/TrentBest"><img src="https://raw.githubusercontent.com/TrentBest/TheSingularityWorkshop.Visualize/development/docs/assets/moniker.svg" alt="The Singularity Workshop animated moniker" width="720" /></a></p>

# Repository Instructions for AI Agents

## Branch policy — mandatory

The permanent branch model is exactly:
- `development` — active source of truth.
- `master` — owner-approved published/release baseline.

Work directly on `development`. Do not create persistent feature, documentation, experiment, or handoff branches. Do not publish packages, replace `master`, delete branches, rename branches, or change the default branch without the owner's explicit authorization. The observed `main` bootstrap branch is a known administrative exception; preserve it until the owner resolves the GitHub default-branch/rename constraint. Do not create `master` while doing so would increase the branch count or bypass owner administration.

## Integration before cleanup

Preserve useful work. Before proposing branch cleanup, compare commits and files, inspect tests/workflows/docs, identify already-integrated and still-useful work, and record the disposition in `docs/BRANCH_RECONCILIATION.md`. The owner performs branch deletion. Never delete or recommend deleting a branch based only on its name or divergence.

## Before starting

1. Read `docs/PAUSE_POINT.md`, `docs/BRANCH_RECONCILIATION.md`, and `docs/IMPLEMENTATION_STATUS.md`.
2. Inspect current branch heads, recent commits, open issues, and exact-head workflow results.
3. Read the [FSM_COS Documentation Standard](https://github.com/TrentBest/TheSingularityWorkshop.FSM_COS/blob/master/DOCUMENTATION_STANDARD.md). It is normative for reader journey, evidence classes, UML/use-case coverage, visual quality, documentation inventory, and verification.
4. Update the implementation ledger and documentation index when source or evidence changes.

## Domain ownership — do not cross these boundaries

- **SingularitySoldiers** owns the soldier-focused consumer experience: archive and training presentation, consumer adapters, integration examples, historical research exhibits, source/evidence explanations, accessibility, and experience-owned semantic scene meaning.
- **raWWar** owns authoritative soldier identities, simulation behavior, operational orders/events, combat outcomes, and persistent operational consequences.
- **StoryBuilder** owns fictional canon, world/campaign continuity, characters, narrative rules, and shared experience/navigation contracts.
- **SURPS** owns roleplaying ontology, rules, sourcebook schema/registry, and authoritative book content.
- **Gestures** owns shared gesture/behavior contracts.
- **Renderer** owns observer-relative representation policy; **Visualize** owns rendering execution and supported scene/backend contracts.
- **Physics** owns physical interaction and consequences.

A link, proposed contract, fixture, or sourcebook preview is not an executable integration. Derive adapters from authoritative upstream source/contracts and tests. Do not invent package APIs, scene submission APIs, event schemas, historical facts, or canon. Do not copy upstream renderer or simulation implementations.

## Evidence and documentation

Follow the FSM_COS standard. Distinguish **Verified**, **Source-checked**, **Fixture**, **Conceptual**, **Planned**, and **Blocked** claims. Every diagram and exhibit must state what its evidence proves and does not prove. Keep README as the reader's entry point; maintain the documentation index, domain/architecture/contracts, Gallery recipes, provenance, use cases, and implementation-status ledger. Never claim browser QA, screen-reader acceptance, live data, provider integration, or deployment without exact evidence.

## Pages and release safety

Pages deployment remains manual and review-gated. Do not dispatch deployment until the exact candidate revision passes the declared validation, browser/device/accessibility, historical-source, StoryBuilder, and artifact checks and the owner authorizes the dispatch. Do not publish packages or release artifacts without specific owner authorization.

## Working style

Prefer coherent, domain-complete increments over cosmetic scaffolding. Make implementation, docs, examples, tests, declarations, and validation agree. Coordinate with the owning upstream repository before consuming an unresolved contract. Keep the visitor experience accessible and useful without requiring FPS controls or fabricated data.

---
<!-- THE SINGULARITY WORKSHOP FOOTER -->
<p align="center"><img src="https://raw.githubusercontent.com/TrentBest/FSM_API/master/Documentation/Branding/TheSingularityWorkshop.png" alt="The Singularity Workshop avatar" width="200" /></p>
