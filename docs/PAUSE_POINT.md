# SingularitySoldiers — Pause Point

Last refreshed: 2026-12-18

## Active source and repository state

- Repository: `TrentBest/SingularitySoldiers`
- Active branch: `development`
- Observed branch set: `development` + bootstrap `main`; permanent target remains exactly `development` + `master`.
- Latest observed development head at checkpoint: `ee9e37fef72f29bf0cd3d98bc465010b6f3cca9d`.
- No branch rename/deletion, `master` creation, default-branch change, package publication, or Pages deployment was performed in this continuation.
- Read [Branch Reconciliation](BRANCH_RECONCILIATION.md) before any branch-policy action.

## Product identity

SingularitySoldiers is the Workshop's soldier-domain consumer and learning experience. It does not own the authoritative war simulation, operational soldier records, roleplaying rules, or fictional canon.

## Current experience

The active branch contains:
- Soldiers Across Time historical cinematic/archive.
- Kublai Yuan Host first-person pseudo-3D reconstruction.
- Archive Outpost and searchable personnel dossier prototype.
- Training Barracks marching/facing lesson.
- Workshop Systems Atlas, Consumer Guide, Field Manual, and SURPS reader preview.
- Domain, architecture, provenance, StoryBuilder, historical research, Pages, Gallery, and UML/use-case documentation.
- Site validator, staging builder, CI, Sith policy, and manual-only Pages workflow.

These are not all live integrations. Consult [Implementation Status](IMPLEMENTATION_STATUS.md) and [Gallery](GALLERY.md) for per-capability evidence.

## Primary next implementation milestone

Continue issue [#2 — provider-backed spatial 3D Yuan Host](https://github.com/TrentBest/SingularitySoldiers/issues/2).

The current 2D ray-cast scene is an explicitly limited prototype. Do not replace it with a generic third-party renderer or a locally copied rendering stack. Coordinate with Visualize to establish a supported browser/WebGPU scene-content ingestion and host-lifecycle contract for Experience-owned semantic scene data. The existing fixed Soldier Field observer-pose API is not proof of generic scene submission.

Preserve a useful non-FPS fallback and accessible keyboard, touch, pause/exit, reduced-motion, and direct-access paths. Keep historical claims source-attributed and separate from StoryBuilder fiction.

## Upstream blockers and coordination

- raWWar authoritative soldier/event read contract: [raWWar issue #18](https://github.com/TrentBest/raWWar/issues/18).
- StoryBuilder destination/cinematic/continuity coordination: [StoryBuilder issue #39](https://github.com/TrentBest/StoryBuilder/issues/39); destination ID `singularity-soldiers-archive` is registered, but canonical route/readiness and candidate acceptance must be rechecked.
- SURPS authoritative sourcebook schema/registry/reader contract: [SURPS issue #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19).
- Gestures public consumer contract: [Gestures issue #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44).
- Branch/Actions administration: [SingularitySoldiers issue #1](https://github.com/TrentBest/SingularitySoldiers/issues/1).

## Verification and deployment gates

The repository's status ledger records a successful Archive Verification and Sith Policy run on the then-current exact head. Re-run exact-head checks after new changes; historical green runs do not validate later commits. Browser/mobile, keyboard, screen-reader, historical-source, and StoryBuilder acceptance remain distinct gates. Pages workflow is manual-only. Do not deploy until all required gates pass and the owner explicitly authorizes dispatch.

## Immediate sequence

1. Read issue #2 and current Visualize provider contracts/tests; ask Visualize for a supported scene-content/host boundary rather than assuming the fixed-scene observer API is sufficient.
2. Build a source-backed consumer adapter only after that contract exists; keep Experience semantic scene content independent of renderer internals.
3. Update Gallery, Pages declaration, architecture, and status alongside the implementation.
4. Add reproducible tests/validation for the adapter and its failure/fallback behavior.
5. Complete browser/device/accessibility and historical review on the exact candidate.
6. Recheck raWWar, StoryBuilder, SURPS, and Gestures contracts before claiming any integration.
7. Resolve the bootstrap branch exception through repository administration with the owner; the target is exactly two branches.
