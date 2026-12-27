# SingularitySoldiers — Pause Point

Last refreshed: 2026-12-19

## Active source and repository state

- Repository: `TrentBest/SingularitySoldiers`
- Active source branch: `development`
- Observed refs: `development` + bootstrap `main`; permanent target remains exactly `development` + `master`. `main` remains the default branch and its current tree contains only `README.md`.
- Latest work in this continuation: historical profile/catalog/episode schemas are enforced in CI; the Pages workflow now publishes on every `development` push; a development-preview architecture note is indexed; and the portable multi-host Experience handoff is opened in Experiences #84 and SingularitySoldiers #5. The episode template remains concept-only, unselected, and non-playable.
- No branch rename/deletion, `master` creation, default-branch change, NuGet publication, or ADP enrollment was performed. Push-triggered Pages publication is now active; each run's deploy result is verified separately.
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

The workflow now runs on every push to `development`; manual dispatch remains available and requires an exact reviewed SHA. Each push validates and stages the site before calling the pinned CiAi deployer. This is a continuously published development preview, not a production release. See [Development Preview](DEVELOPMENT_PREVIEW.md), [CiAi and Workflow Integration](CI_AI_INTEGRATION.md), and [CiAi issue #91](https://github.com/TrentBest/TheSingularityWorkshop.CiAi/issues/91).

`.ciai/repository.json` remains `adp: null` and `observerProfile: null`. Do not create an observer profile or enroll this repository until the owner confirms ADP is operational and explicitly chooses enrollment.

## Verification and release gates

At `13574a711522d186dc549ba2286b1ef99cc029f5`, exact-head Archive Verification [50446173948](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50446173948) and Sith Policy [50446173945](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50446173945) both passed. The Archive Verification job validated HTML/local links/assets/docs, JavaScript syntax, and Pages staging inspection without deployment. The subsequent implementation-ledger refresh is documentation-only and requires its own exact-head checks. No Pages deployment occurred. These checks do not establish browser/device/screen-reader acceptance, completed historical source review, StoryBuilder acceptance, or a public deployment. The repository refs remain `development` + `main`, not the target `development` + `master`.

For every development preview publication:
- inspect the complete staged `site/` artifact (automated in CI and again in the Pages workflow);
- confirm Pages configuration and `github-pages` environment;
- continue desktop/mobile browser, keyboard, screen-reader, and reduced-motion review;
- continue historical-source/reconstruction review;
- recheck StoryBuilder route/readiness and accepted narrative contribution;
- run exact-head checks on each source candidate;
- publish the evolving preview with exact SHA/run evidence and keep known limitations visible.

A successful build or artifact upload is not a deployment. Verify provider deployment identity, result, URL, and live route separately for every attempted publication. The preview is allowed to be incomplete; it is not allowed to misrepresent what is implemented.

## Immediate sequence

1. Verify the latest exact-head Archive Verification, Sith Policy, and Pages publication runs after each push.
2. Inspect the workflow diff and confirm the reusable deployer receives the caller's uploaded Pages artifact.
3. Continue the source-backed WebPage/Visualize/Renderer host and scene-ingestion proof; do not invent a local renderer or competing browser runtime.
4. Continue the Vindolanda source review (Tab. Vindol. 154–157 and related records); reconcile site-period/garrison chronology; determine whether a documented work detail can support a bounded shift without inventing a player identity, duration, or handover. The versioned episode contract already exists; keep the Roman template unselected until this review passes.
5. Obtain StoryBuilder's actual narrative pattern/scene response; keep its fictional material separately attributed from historical claims. No authored response or accepted revision has yet been observed.
6. Continue browser/device/accessibility and historical review while the development preview is published.
7. Keep the branch mismatch visible; do not mutate refs or default branch without owner authorization.


## Continuation checkpoint — 2026-12-19

- Latest exact-head source checkpoint: `58e138e720963cd24a23846ef274e5dd5fbc030d` on `development`.
- Fixed `assets/atlas.js` escaped-newline syntax defect and expanded CI so all six visitor scripts are syntax-checked and the complete Pages payload (including the atlas, catalog, episode template, and schemas) is inspected.
- Pages dispatch now requires the exact reviewed source SHA through `approved_revision`; the manual workflow repeats syntax and payload checks before the pinned CiAi deploy handoff.
- Exact-head Archive Verification [50447446731](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50447446731) and Sith Policy [50447446761](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50447446761) passed.
- StoryBuilder destination identity remains registered, but no StoryBuilder-authored scene/revision has been accepted. Browser/device/screen-reader review remains pending. No Pages dispatch/deployment, branch mutation, ADP enrollment, or package publication occurred.


## Continuation checkpoint — continuous preview and portable multi-host Experience — 2026-12-19

- The owner authorized frequent GitHub Pages publication from `development`. `.github/workflows/pages.yml` now triggers on every push to `development`; manual dispatch remains exact-SHA gated. The pinned CiAi reusable deployer remains the deployment authority.
- The first push-triggered publish attempt failed during action preparation because the `actions/setup-node` SHA was mistyped; the runner log reported `Unable to resolve action`. The pin was corrected to the verified v4.4.0 commit in `a44887a6e60990b0ccb8e30fe248454a0d860f06`. The Pages artifact inspector was tightened to include both outpost and barracks stylesheets in `9f45288d39797080833489fb89633d516d69e9b1`. Exact-head runs remain queued; do not claim a successful deployment until the latest run's deploy job and live URL are verified.
- Latest code/documentation commits: `30c2efc8f3572f81646ddc27786f57234384d89d` (push-triggered Pages), `cfd75262f260f7f0ecf53158b549e497ff2514f5` (development preview/host architecture), `0e2ce13071a44985118fc89f3183cf0f3d74d9e2` (documentation index), `10c5ed8eb5215cb5f00a3203ccc7cfed43797694` (README), and `d41587f831dd2119ceda5b4243ffb81de5519db3` (implementation ledger).
- Canonical portable Experience definition is owned by [Experiences #84](https://github.com/TrentBest/TheSingularityWorkshop.Experiences/issues/84); SingularitySoldiers consumer integration is tracked in [issue #5](https://github.com/TrentBest/SingularitySoldiers/issues/5). Existing AnyApp #65/#72, WebApp #14, MyVR #27/#42, ServerApp #5/#29, and ConsoleApp #3 are reused.
- The current `experience.declaration.json` remains the StoryBuilder destination declaration; it is not a replacement for the canonical portable Experience manifest. No host-local numeric IDs or repository-local handles are to be embedded in the portable artifact.
- NuGet remains frozen; no package release, `master` mutation, branch deletion, or ADP enrollment occurred. The observed bootstrap branch discrepancy remains `development` + `main`; do not silently rename or delete either branch.


## Continuation checkpoint — action-pin repair and upstream manifest contract — 2026-12-19

- Exact Pages blocker found in runner logs: invalid `actions/setup-node` SHA. Corrected to the verified v4.4.0 commit at `a44887a6e60990b0ccb8e30fe248454a0d860f06`.
- Pages payload inspection now explicitly requires `assets/outpost.css` and `assets/barracks.css` as well as the other visitor assets at `9f45288d39797080833489fb89633d516d69e9b1`.
- Current exact-head workflow runs were queued when last inspected. Deployment is not confirmed.
- Experiences manifest v1 schema exists, but the Experience-level immutable publication identity/hash-byte boundary remains unresolved in Experiences #74. Portable Repository closure/FSM_COS binding remains in Experiences #55 and FSM_COS #51. SingularitySoldiers #5 is sequenced behind those upstream contracts; do not author a local duplicate or invent an Experience ID/hash.
- NuGet remains frozen. No `master` mutation, branch cleanup, or ADP enrollment. Branch discrepancy remains `development` + `main`.


## Experience Constellation continuation — 2026-12-19

- The portfolio is now data-driven: 13 proposed experiences across six families are rendered from a versioned local catalog and checked against a JSON Schema 2020-12 contract.
- Local proposal IDs are planning keys only; they are not canonical Experiences identities, bundle handles, versions, or digests.
- The portal is included in the Pages staging builder and deployment artifact checks. Verify exact-head CI and the push-triggered deployment for the latest source before claiming publication.
- All entries remain concepts. No historical context is approved by catalog inclusion; no fictional setting is presented as real history.


## Portfolio expansion checkpoint — 2026-12-20

- Expanded proposal catalog to 31 concepts across six era families, with non-combat historical service, logistics, communications, stewardship, civilian support, and speculative habitat loops.
- Historical contexts remain unselected and source-gated; support-training concepts remain expert-review-gated; fictional futures are labeled. No proposal is a playable release or canonical Experiences manifest entry.
- Exact-head Archive Verification, Sith Policy, and push-triggered Pages deployment must pass before calling this revision published.
- NuGet remains frozen; no branch administration or `master` mutation.

## Current published checkpoint — 2026-12-20

- `development` is at [`678f48027dd1cedeeaa41f928f902ef4edf13d0f`](https://github.com/TrentBest/SingularitySoldiers/commit/678f48027dd1cedeeaa41f928f902ef4edf13d0f). The 31-concept Experience Constellation is published at https://trentbest.github.io/SingularitySoldiers/experiences.html.
- Exact-head Archive Verification #618, Sith Policy #616, and Publish Soldier Archive #95 all passed: [Archive](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50602269606), [Sith](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50602269576), [Pages](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50602269845). The Pages workflow completed its CiAi reusable deployment handoff.
- This proves the static proposal portfolio was deployed; it does not prove browser/device/accessibility acceptance, historical approval, canonical Experience publication, or runtime playability.
- Continue the portable Experience handoff through Experiences #84 and SingularitySoldiers #5. Experiences #74 (immutable identity/canonical bytes) and #55 (verified Repository closure/FSM_COS binding) remain upstream gates. Reuse the existing canonical schema and host work; do not add a parallel manifest or invent identity/digests.
- Candidate selection: Orbital Rescue is explicitly fictional; The Next Shift remains source-gated. No historical episode is promoted to playable until its evidence and narrative gates pass.
- NuGet remains frozen; no `master` mutation, branch administration, or package publication. The known `development` + `main` branch discrepancy remains unchanged.


## Quiet Deck prototype continuation — 2026-12-20

- New fictional six-stage coordination prototype: `orbital-rescue.html` (The Quiet Deck), linked from `experiences.html`. Synthetic scenario only; not spacecraft guidance, live telemetry, or a canonical Experiences artifact.
- Corrected the Pages staging omission by adding the prototype to `scripts/build_site.py` and both Archive Verification and Pages artifact required-file lists. Commits: `6df61cac7498a1a291087e9f5c70ecafdc680f5a`, `ee027efde0c6526461a204c38a34d9a60ec3c0fb`, `dc1fa131946c014fe484f7b497fe2aa636f8c639`.
- Exact-head workflows are still in progress; confirm the final Pages deploy job before claiming this prototype is live.
- NuGet remains frozen. No `master` mutation or branch administration.


## Current Quiet Deck continuation point — 2026-12-21

- Latest `development` head: `708c45c57879b6641589d7864750889ad18b5564`; exact-head Archive Verification, Sith Policy, and Pages publication all succeeded (runs `50728857666`, `50728857718`, and `50728857933`).
- The Quiet Deck now includes evidence-labelled decisions, specialist coverage, a transparent handover, in-session alternate-run comparison, and focus-preserving specialist assignment. It remains a fictional static browser prototype, not a live simulation or canonical portable Experience.
- Next architectural step is consumer-side work under SingularitySoldiers #5, sequenced behind Experiences #84 and the existing Experiences #74/#55 identity/binding contracts. Reuse AnyApp/WebApp/MyVR host work; ServerApp and ConsoleApp remain optional. Do not fork manifest schemas or invent portable IDs/digests.
- Keep the Pages preview current on `development`; do not claim browser/device acceptance without testing it. NuGet remains frozen; do not mutate `master` or administer branches. Bootstrap `main` remains a known, untouched exception.

## Arrival skip-path correction — 2026-12-21

- Fixed the Arrival cinematic's “Skip to archive” control: it now navigates directly to `archive.html` instead of returning to `index.html`.
- Added a source-level regression assertion in `scripts/validate_site.py` and added `assets/soldier-cinematic.js` to the Archive Verification Node syntax-check list.
- These checks protect the visitor-flow contract and ensure the arrival controller is syntax-checked; they do not establish browser/device acceptance or WebGPU availability.
- NuGet remains frozen. No `master` mutation or branch administration.


## Portable Experience handoff recheck — 2026-12-21

- Re-read Experiences `development` at `62dd6527a9e2907410e6358ce3c02b691ba8c00d`. Its newest commit documents Model Railway track asset resolution; it does not change the Soldier Experience identity or runtime-binding contract.
- Experiences #74 remains open. The canonical-byte/content-inventory and cross-language `experienceId` proposals are still review-only; no normative Experience publication identity, package digest, or pointer has been adopted.
- Experiences #55 remains open. Repository-backed exact-revision byte closure is implemented upstream, but the platform/FSM_COS local-slot and Domain materialization binding plus typed FSM_Execution handoff are not established as a complete consumer path.
- Experiences #84 remains the canonical Soldier definition owner. SingularitySoldiers #5 remains the downstream consumer work item. AnyApp's source-mode adapter and ConsoleApp's read-only inspector are useful peer evidence, not proof that this repository can activate the Experience; MyVR's source-mode path still lacks verified-byte retrieval/activation.
- No local manifest, identity, digest, Repository handle, or FSM_COS slot was added. The existing StoryBuilder `experience.declaration.json` remains a destination declaration only.
- Next consumer step remains gated on upstream #74/#55 and #84. Continue preserving the independently useful static Pages preview; no browser/device acceptance is inferred from CI.
- NuGet remains frozen. No `master` mutation, branch administration, package publication, or publication-pointer movement.

## Arrival rig-mapping continuation — 2026-12-24

- Extended the provider-backed Arrival consumer so Gestures endpoint positions now drive both limb-box centers and their orientation/length. The consumer derives each arm/leg box basis from shoulder/hand or hip/foot endpoints; it does not add a second gait evaluator or claim a physical skeleton.
- The source-backed Gestures trace remains pinned at `ebf64fb3e4a19479f5b9eda83a017632fa9d8cc1`; Visualize remains pinned at `8aa0f83c78fbdc9e03df7de69c8e2e1704e79c6e`. Provider rotation/scale channels are still unused because the current soldier catalog supplies identity rotations/scales; root/world integration, collision, and contact remain out of scope.
- Updated the generated scene provenance description, visible Arrival disclosure, and site validator to require the endpoint-derived rig mapping. Archive Verification passed for the intermediate source head; final exact-head Sith Policy, Archive Verification, and Pages deployment must be checked before calling this checkpoint published.
- This is a consumer-side visual rig improvement only. It does not close SingularitySoldiers #6 browser/device acceptance or #5 canonical portable Experience integration. Experiences #74/#55/#84 remain the identity/binding/definition dependencies.
- No NuGet publication, `master` mutation, or branch administration. The bootstrap `main` branch remains untouched.


## Arrival rig-mapping publication confirmation — 2026-12-26

- Exact `development` head `db9aac85d7859632c3c9144d462558b99ba76816` completed Publish Soldier Archive run [51702177646](https://github.com/TrentBest/SingularitySoldiers/actions/runs/51702177646) successfully.
- The development archive build job `159826479279` passed provider checkout, Gestures trace export, Renderer policy validation, Visualize browser-decoder validation, visitor-script syntax checks, full Pages payload inspection, and artifact upload. The CiAi reusable Pages deployment job `159826795616` also succeeded.
- The deployed Arrival preview is [arrival.html](https://trentbest.github.io/SingularitySoldiers/arrival.html). Issue [#6](https://github.com/TrentBest/SingularitySoldiers/issues/6) records the exact-head publication evidence.
- Publication does not establish real-device WebGPU success, browser compatibility, keyboard/screen-reader acceptance, live Renderer frame/bucket integration, Physics-backed motion/contact, raWWar data, historical reconstruction, or portable Experience activation. Keep these as separate proof obligations.
- Next practical acceptance step is a supported desktop browser/device pass with recorded adapter/backend outcome and direct-access fallback review. Do not claim that pass from CI.
- Canonical portable Experience consumer work remains gated by Experiences #74/#55/#84 and SingularitySoldiers #5. No local identity, digest, manifest, or host slot is to be invented.
- NuGet remains frozen. No `master` mutation, branch administration, package publication, or bootstrap-`main` cleanup occurred.
