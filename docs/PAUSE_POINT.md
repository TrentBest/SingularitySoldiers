# SingularitySoldiers — Pause Point

Last refreshed: 2026-12-19

## Active source and repository state

- Repository: `TrentBest/SingularitySoldiers`
- Active source branch: `development`
- Observed refs: `development` + bootstrap `main`; permanent target remains exactly `development` + `master`. `main` remains the default branch and its current tree contains only `README.md`.
- Latest work in this continuation: CiAi reusable Pages deployment handoff integrated; historical episode schema/template and cross-reference validation added; WebPage's external Experience registration gap refined from source; a preliminary Vindolanda Roman-context research candidate documented; and the Bunnies-to-Soldiers living-system architecture translated into a consumer-owned design note. The episode template remains concept-only, unselected, and non-playable.
- No branch rename/deletion, `master` creation, default-branch change, package publication, Pages dispatch, or Pages deployment was performed.
- Read [Branch Reconciliation](BRANCH_RECONCILIATION.md) before any branch-policy action.

## Product identity

SingularitySoldiers is the Workshop's source-grounded Human Military History Observatory: an explorable record of how military service, institutions, technology, logistics, society, and human consequences changed across time and place. It owns historical research, evidence, reconstruction profiles, visitor presentation, and experience gameplay. It does not own authoritative raWWar operational simulation, SURPS rules/sourcebook authorship, or StoryBuilder fictional canon.

The ambition is broad global history; the current reconstruction catalog remains one source-checked Yuan Southern Song campaign profile. Do not imply comprehensive global coverage.

## Current experience and implementation

The active branch contains:
- historical archive and Soldiers Across Time cinematic;
- Kublai Yuan Host first-person 2D ray-cast reconstruction prototype;
- searchable personnel dossier/archive and explicitly synthetic service fixtures;
- Training Barracks marching/facing lesson;
- Human Military History Observatory entrance and catalog-backed profile/claim/source display;
- Workshop Systems Atlas, Consumer Guide, Field Manual, and SURPS reader preview;
- reconstruction profile schema/catalog, experience declaration, site validator and staging builder;
- architecture, provenance, historical research, StoryBuilder, Pages, Gallery, and UML/use-case documentation.

These are not all live integrations. Consult [Implementation Status](IMPLEMENTATION_STATUS.md) and [Workshop Stack Review](WORKSHOP_STACK_REVIEW.md). The Yuan Host is not a spatial 3D runtime or Renderer/Visualize integration.

## Primary experience direction: The Next Shift

[Issue #4 — The Next Shift](https://github.com/TrentBest/SingularitySoldiers/issues/4) records the new signature experience: begin in the Singularity Lab, experience a failed historical-context experiment, arrive in a historically bounded Roman soldier's circumstances, and make it through the next shift. It is not a combat-first game; ordinary duty, orientation, fatigue, food/water, equipment, trust, care, interruption, and handover are the learning loop.

The concept is not permission to build a generic browser game. The [Workshop Stack Review](WORKSHOP_STACK_REVIEW.md) is the architecture gate. The selected WebPage host integration and generic Experience-owned scene-ingestion path are not yet proven end-to-end. Do not fabricate a Roman date, location, unit, role, shift duration, ration quantity, dialogue, or operational event. The preliminary [Vindolanda candidate dossier](ROMAN_CONTEXT_CANDIDATE_VINDOLANDA.md) identifies primary tablet evidence (154–157), including a promising 7 March construction work-detail report (Tab. Vindol. 156). The site-period/garrison chronology remains under reconciliation, and no individual soldier/worker or shift length is established. Select the episode context only after further source review.

A provider-neutral [historical episode contract](HISTORICAL_EPISODE_CONTRACT.md), [JSON Schema 2020-12](../contracts/historical-episode.v1.schema.json), and [Next Shift concept template](../data/episodes/the-next-shift-roman.v1.json) now separate episode/chapter/player-loop intent from reconstruction profiles, historical claim IDs, StoryBuilder scene revisions, and host/provider proof. The template is intentionally unconfigured and non-playable; it contains no selected Roman context. The site validator checks profile/claim references, unique chapter identity/order, action activation, and the playability gates.

## Living soldier system direction

[Living Soldier Experience](LIVING_SOLDIER_EXPERIENCE.md) applies the useful Bunnies pattern—stable identity, deterministic state observation, snapshots, aggregate telemetry, and observer-relative detail—to the soldier domain without copying rabbit mechanics or moving simulation ownership. raWWar remains authoritative for operational soldier state; SingularitySoldiers remains a read-only consumer. The Roman Next Shift remains a separate source-grounded historical reconstruction, not a raWWar feed. No live population adapter or multi-scale runtime is implemented.

## Workshop stack boundaries

- FSM_API supplies state/transition primitives; the selected host owns the update loop and lifecycle.
- FSM_COS resolves and composes requested MicroBundles; it is not the game loop.
- Renderer owns observer-relative representation, Event Horizon and workload selection.
- Visualize owns supported scene/frame manifestation. Its versioned browser submission path exists, but the current WebGPU backend remains a bounded first slice, not a complete multi-object world host.
- Physics owns physical state and consequences; visual animation is not proof of physics.
- GUI owns semantic interaction; its general execution host and spatial manifestation remain incomplete.
- StoryBuilder owns authored fictional scene/beat identity and continuity, not historical evidence, geometry, or runtime execution.
- WebPage is the strongest browser-host candidate (.NET 10 Blazor WebAssembly), but SingularitySoldiers is not yet a WebPage-hosted Experience.
- AnyApp is a desktop/native host candidate; its RuntimeAssembly-to-FSM_Execution handoff remains incomplete.
- MyVR has Quest 2 OpenXR/Vulkan session foundations but no Vulkan scene draw/projection layer yet.
- ServerApp owns server roles and remote-compute sessions, not visitor-facing scene rendering.

See [Workshop Stack Review](WORKSHOP_STACK_REVIEW.md) for source references and remaining proof obligations.

## Refined WebPage registration finding

A direct source pass on WebPage `development` confirms that `IExperience` currently describes composition metadata rather than owning a generic lifecycle. Its injected `WorkshopExperienceCatalog` currently registers Living GUI only; the separate `WorkshopCompositionCatalog` uses explicit MicroBundle factories; and the heartbeat adapter still delegates to the preserved `PageFSM`. WebPage's Experiences README describes external configured Experiences as an architectural possibility, but the concrete browser-host path for a consumer-owned Experience is not yet demonstrated. See [Workshop Stack Review](WORKSHOP_STACK_REVIEW.md) for the source-level distinction and required extension contract.

## StoryBuilder coordination

StoryBuilder destination ID `singularity-soldiers-archive` is registered, but destination readiness remains unverified, canonical route is null, and source revision is not accepted/frozen. StoryBuilder's authored-scene-beat.v1 read contract exists and can provide stable authored intent/revision references; it does not provide historical facts or a renderer scene graph.

The expanded Human Military History Observatory brief and The Next Shift Roman-episode request are posted to [StoryBuilder issue #39](https://github.com/TrentBest/StoryBuilder/issues/39). The latest fetched comments remain SingularitySoldiers-authored requests; no StoryBuilder-authored response or accepted scene/beat revision has been observed. Do not claim StoryBuilder acceptance or a mapped cinematic.

## CiAi Pages integration

CiAi is assisting with Pages deployment now; ADP enrollment is deliberately deferred. The repository's Pages workflow now builds and validates its own static artifact, uploads `site/`, and calls the pinned CiAi reusable deploy workflow at `1f47f5b2a3e806ba0ab70fcc2d5ca53e48bdabdf`. This is the existing reusable deployment handoff, not the broader planned `WithPages()` declaration/plan API.

The workflow remains `workflow_dispatch` only. No Pages dispatch or deployment was performed. The GitHub Pages policy is not being given a speculative extra environment-approval gate; the manual dispatch remains a distinct owner-controlled operational action. See [CiAi and Workflow Integration](CI_AI_INTEGRATION.md) and [CiAi issue #91](https://github.com/TrentBest/TheSingularityWorkshop.CiAi/issues/91).

`.ciai/repository.json` remains `adp: null` and `observerProfile: null`. Do not create an observer profile or enroll this repository until the owner confirms ADP is operational and explicitly chooses enrollment.

## Verification and release gates

At `13574a711522d186dc549ba2286b1ef99cc029f5`, exact-head Archive Verification [50446173948](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50446173948) and Sith Policy [50446173945](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50446173945) both passed. The Archive Verification job validated HTML/local links/assets/docs, JavaScript syntax, and Pages staging inspection without deployment. The subsequent implementation-ledger refresh is documentation-only and requires its own exact-head checks. No Pages deployment occurred. These checks do not establish browser/device/screen-reader acceptance, completed historical source review, StoryBuilder acceptance, or a public deployment. The repository refs remain `development` + `main`, not the target `development` + `master`.

Before the first Pages dispatch:
- inspect the complete staged `site/` artifact;
- confirm Pages configuration and `github-pages` environment;
- complete desktop/mobile browser, keyboard, screen-reader, and reduced-motion review;
- complete historical-source/reconstruction review;
- recheck StoryBuilder route/readiness and accepted narrative contribution;
- run exact-head checks on the final candidate;
- present the exact SHA, workflow run, artifact, target URL, and known limitations for owner review.

A successful build or artifact upload is not a deployment. After dispatch, verify provider deployment identity, result, URL, and live route separately.

## Immediate sequence

1. Verify the latest exact-head Actions runs after the living-soldier documentation updates.
2. Inspect the workflow diff and confirm the reusable deployer receives the caller's uploaded Pages artifact.
3. Continue the source-backed WebPage/Visualize/Renderer host and scene-ingestion proof; do not invent a local renderer or competing browser runtime.
4. Continue the Vindolanda source review (Tab. Vindol. 154–157 and related records); reconcile site-period/garrison chronology; determine whether a documented work detail can support a bounded shift without inventing a player identity, duration, or handover. The versioned episode contract already exists; keep the Roman template unselected until this review passes.
5. Obtain StoryBuilder's actual narrative pattern/scene response; keep its fictional material separately attributed from historical claims. No authored response or accepted revision has yet been observed.
6. Complete browser/device/accessibility and historical review before any Pages dispatch.
7. Keep the branch mismatch visible; do not mutate refs or default branch without owner authorization.


## Continuation checkpoint — 2026-12-19

- Latest exact-head source checkpoint: `58e138e720963cd24a23846ef274e5dd5fbc030d` on `development`.
- Fixed `assets/atlas.js` escaped-newline syntax defect and expanded CI so all six visitor scripts are syntax-checked and the complete Pages payload (including the atlas, catalog, episode template, and schemas) is inspected.
- Pages dispatch now requires the exact reviewed source SHA through `approved_revision`; the manual workflow repeats syntax and payload checks before the pinned CiAi deploy handoff.
- Exact-head Archive Verification [50447446731](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50447446731) and Sith Policy [50447446761](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50447446761) passed.
- StoryBuilder destination identity remains registered, but no StoryBuilder-authored scene/revision has been accepted. Browser/device/screen-reader review remains pending. No Pages dispatch/deployment, branch mutation, ADP enrollment, or package publication occurred.
