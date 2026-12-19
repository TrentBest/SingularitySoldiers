# SingularitySoldiers — Pause Point

Last refreshed: 2026-12-18

## Active source and repository state

- Repository: `TrentBest/SingularitySoldiers`
- Active branch: `development`
- Observed branch set: `development` + bootstrap `main`; permanent target remains exactly `development` + `master`. `main` is still the default branch, and its current tree contains only README.md.
- Active development head: follow the live GitHub branch reference rather than pinning a stale SHA in this living checkpoint. The latest source checkpoint before the CiAi documentation clarification was `1c4966916789c2de0778521c472da8a01a4048b6`; its exact-head Archive Verification and Sith Policy runs both passed. The CiAi documentation update is newer and requires its own exact-head checks.
- No branch rename/deletion, `master` creation, default-branch change, package publication, or Pages deployment was performed in this continuation.
- Read [Branch Reconciliation](BRANCH_RECONCILIATION.md) before any branch-policy action.

## Product identity

SingularitySoldiers is the Workshop's Human Military History Observatory: a source-grounded historical archive and time-specific learning/reconstruction experience. It studies people, institutions, service, conflict, material culture, logistics, health, society, geography, technology, consequences, and memory. It does not own the authoritative war simulation, operational soldier records, roleplaying rules, or fictional canon. Its long-term ambition is broad historical coverage, but current catalog coverage remains one source-checked Yuan campaign profile plus six separate source-linked case-study references.

## Current experience

The active branch contains:
- Soldiers Across Time historical cinematic/archive.
- Kublai Yuan Host first-person pseudo-3D reconstruction.
- Archive Outpost and searchable personnel dossier prototype.
- Training Barracks marching/facing lesson.
- Human Military History Observatory visitor entrance with eleven domain lenses and catalog-backed profile/claim/source display.
- Workshop Systems Atlas, Consumer Guide, Field Manual, and SURPS reader preview.
- Domain, architecture, provenance, StoryBuilder, historical research, Pages, Gallery, and UML/use-case documentation.
- Site validator, staging builder, CI, Sith policy, and manual-only Pages workflow.

These are not all live integrations. Consult [Implementation Status](IMPLEMENTATION_STATUS.md) and [Gallery](GALLERY.md) for per-capability evidence.

## Current historical-domain milestone

The new [Human Military History Observatory page](../atlas.html), [domain charter](HUMAN_MILITARY_HISTORY_ATLAS.md), versioned [reconstruction profile schema](../contracts/historical-reconstruction-profile.v1.schema.json), and [catalog](../data/historical-reconstruction-catalog.v1.json) are committed. The page loads the catalog and exposes its six claim records and two sources. The catalog and schema are included in Pages staging; the new visitor page is source-implemented but still requires browser/device/accessibility review. The catalog currently contains one source-checked Yuan Southern Song campaign profile with six claim-level assertions. [Issue #3](https://github.com/TrentBest/SingularitySoldiers/issues/3) tracks the atlas and reconstruction system. A StoryBuilder collaboration expansion is posted to [issue #39](https://github.com/TrentBest/StoryBuilder/issues/39).

The next domain increment is to normalize the existing six history case studies into the profile contract only after claim-level source review, then introduce regional chronology and claim-review workflows. Browser/mobile and assistive-technology review of atlas.html is pending. Do not imply complete global coverage from the observatory title.

## Primary next implementation milestone

Continue issue [#2 — provider-backed spatial 3D Yuan Host](https://github.com/TrentBest/SingularitySoldiers/issues/2).

The current 2D ray-cast scene is an explicitly limited prototype. Do not replace it with a generic third-party renderer or a locally copied rendering stack. Coordinate with Visualize to establish a supported browser/WebGPU scene-content ingestion and host-lifecycle contract for Experience-owned semantic scene data. The existing fixed Soldier Field observer-pose API is not proof of generic scene submission.

Preserve a useful non-FPS fallback and accessible keyboard, touch, pause/exit, reduced-motion, and direct-access paths. Keep historical claims source-attributed and separate from StoryBuilder fiction.

The proposed [Next Shift](EXPERIENCE_THE_NEXT_SHIFT.md) is concept-only. Read the [Workshop Stack Review](WORKSHOP_STACK_REVIEW.md) before implementation. ADP enrollment is deliberately deferred: `.ciai/repository.json` remains `adp: null`. **CiAi can still assist with release preparation, policy/evidence review, and deployment readiness now; ADP participation is not a prerequisite.** See [CiAi and Workflow Integration](CI_AI_INTEGRATION.md). Do not create an observer profile or enroll this repository until the owner confirms ADP is operational and explicitly chooses enrollment.

## Upstream blockers and coordination

- raWWar authoritative soldier/event read contract: [raWWar issue #18](https://github.com/TrentBest/raWWar/issues/18).
- StoryBuilder destination/cinematic/continuity coordination: [StoryBuilder issue #39](https://github.com/TrentBest/StoryBuilder/issues/39); destination ID `singularity-soldiers-archive` is registered, but canonical route/readiness and candidate acceptance must be rechecked.
- SURPS authoritative sourcebook schema/registry/reader contract: [SURPS issue #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19).
- Gestures public consumer contract: [Gestures issue #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44).
- Branch/Actions administration: [SingularitySoldiers issue #1](https://github.com/TrentBest/SingularitySoldiers/issues/1).

## Verification and deployment gates

On source revision `1c4966916789c2de0778521c472da8a01a4048b6`, exact-head Archive Verification [50433744198](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50433744198) and Sith Policy [50433744155](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50433744155) both completed successfully. The subsequent CiAi documentation clarification requires fresh exact-head checks.

The repository's Pages workflow is manual-only. Browser/mobile, keyboard, screen-reader, historical-source, StoryBuilder acceptance, public-content review, Pages settings, and exact-head CI evidence remain distinct gates. Do not dispatch Pages until the final candidate has passed the required gates and the owner explicitly approves the deployment.

## Immediate sequence

1. Continue issue #2 and the source-backed Visualize provider/host boundary; do not assume the fixed-scene observer API is generic scene submission.
2. Build a source-backed consumer adapter only after that contract exists; keep Experience semantic scene content independent of renderer internals.
3. Update Gallery, Pages declaration, architecture, and status alongside implementation.
4. Add reproducible tests/validation for the adapter and its failure/fallback behavior.
5. Complete browser/device/accessibility and historical review on the exact candidate.
6. Recheck raWWar, StoryBuilder, SURPS, and Gestures contracts before claiming any integration.
7. Normalize existing historical case studies into reconstruction profiles after claim-level source review; develop regional chronology without imposing one universal periodization.
8. Complete full JSON Schema 2020-12 validation and catalog tests in CI.
9. Use CiAi to prepare the exact-SHA release evidence and deployment readiness review. Keep ADP null until the owner explicitly chooses later enrollment.
10. Resolve the bootstrap branch exception through repository administration with the owner; the target is exactly two branches.
