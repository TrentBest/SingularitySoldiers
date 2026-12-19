# Implementation Status and Evidence

Update this ledger whenever source, tests, or deployment state changes. Last evidence refresh: 2026-12-13 (UTC).

## Repository revival baseline

- Repository: `TrentBest/SingularitySoldiers`
- Initial GitHub state observed: private repository, empty contents, no commits, no branches.
- Bootstrap: initial README commit on `main`; `development` branch created from that commit. Active work is on `development`.
- Existing source recovery: no committed Unity project or source was found in this repository.
- raWWar baseline: the inspected project is a Unity starter; the current `Packages/manifest.json` lists Unity packages but no documented soldier/event read API was found in the inspected README or manifest. Upstream contract tracked in [raWWar issue #18](https://github.com/TrentBest/raWWar/issues/18).

## Capability ledger

| Capability | Status | Evidence / next proof |
|---|---|---|
| Soldier domain vocabulary | Human-authored domain model | [Domain](DOMAIN.md); validate against raWWar source as it evolves |
| Simulation ownership boundary | Source-checked | [Architecture](ARCHITECTURE.md) |
| Soldier schema/API | Blocked on upstream contract | [raWWar issue #18](https://github.com/TrentBest/raWWar/issues/18); derive consumer adapter from source and tests, never guess |
| Live soldier data | Not implemented | Requires authoritative raWWar read contract and adapter |
| Event provenance | Target contract | [Record provenance](RECORD_PROVENANCE.md) |
| StoryBuilder coordination | Proposed workflow; cinematic contract mapped; stable destination registration pending | [Story coordination](STORY_COORDINATION.md), [Pages experience declaration](PAGES_EXPERIENCE.md); StoryBuilder has not assigned a destinationId |
| Soldiers Across Time / historical archive | Local six-era cinematic/timeline prototype with distinct illustrative silhouettes; historical source review and browser QA pending | [History exhibit](../history.html), [research brief](HISTORICAL_EXPERIENCE.md); real-world historical research kept separate from StoryBuilder canon |
| Kublai Yuan Host first-person reconstruction | Local 2D ray-cast canvas FPS prototype (not the spatial 3D target in StoryBuilder's proposed contract); directly reachable from the archive entrance and historical exhibit; three keyboard-focusable field notes open source-specific research links; closing a note restores focus to its originating Field Notes button or canvas landmark target; the machine-readable declaration and validator assert these behaviors; schematic camp and landmark projections; historical detail review, browser, and screen-reader QA pending | [Imperial Host](../imperial-host.html), [Pages experience](PAGES_EXPERIENCE.md), [research brief](HISTORICAL_EXPERIENCE.md); Kublai Khan's Southern Song campaign (1274–1276); Atwood's reported 100,000-man 1274 levy is explicitly scoped as a campaign figure, not an empire-wide census or “largest ever” claim |
| First-person Archive Outpost | Implemented prototype; browser review pending | [Outpost](../outpost.html), [Gallery](GALLERY.md); no live simulation or Renderer/Visualize integration |
| Searchable dossier archive | Implemented synthetic consumer projection with time-bounded relationship edges, fixture record lineage, service-event evidence, and a supersession example; selection remains synchronized with search/filter results | [Gallery](GALLERY.md), [UC-003 provenance use case](UML/UseCases/UC-003-Trace-Service-Event-Provenance.md); desktop/mobile browser and assistive-technology review pending |
| Training Barracks / marching module | Local browser lesson prototype; real Gestures/VR integration blocked on upstream contract | [Training architecture](TRAINING_BARRACKS.md), [Barracks](../barracks.html), [Gestures issue #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44); browser review and interaction verification pending |
| Systems Atlas / Consumer Guide | Visitor-facing ownership map and composition guide implemented; source-checked only | [Systems Atlas](../integration.html), [Consumer Guide](../consumer-guide.html), [maintainer composition guide](CONSUMER_COMPOSITION.md); no live package/API integrations claimed |
| SURPS consumption | Reader integration preview only; canonical SURPS sourcebook schema/registry/consumer contract not yet verified | [Consumer handoff](SURPS_SOURCEBOOKS.md), [Reader preview](../sourcebooks.html), [SURPS issue #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19); local manuscript is exploratory input, not a registered book |
| The Next Shift historical game direction | Concept only; Workshop stack review source-checked and implementation explicitly gated on host, scene-ingestion, FSM, GUI, Physics, Renderer/Visualize, StoryBuilder, and CiAi integration evidence | [Workshop Stack Review](WORKSHOP_STACK_REVIEW.md), [experience concept](EXPERIENCE_THE_NEXT_SHIFT.md), [issue #4](https://github.com/TrentBest/SingularitySoldiers/issues/4); no game implementation or Pages deployment claimed |
| Automated site validation | Exact-head workflow passed | Archive Verification [49043490127](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49043490127) passed HTML/link/assets/docs validation, JavaScript syntax checks, and Pages staging inspection on `1e2554ad1075caebc4ea0624233b947a848b75c5` |
| CiAi declarations | Implemented; validation pending | [Manifest](../.ciai/repository.json), [progress](../.ciai/progress.json), [integration boundary](CI_AI_INTEGRATION.md); ADP remains null/disabled |
| GitHub Pages | Not deployed | Manual-only staging/deployment workflow prepared; no dispatch performed |

## Evidence rules

**Verified** means built or run against a named commit with reproducible steps. **Source-checked** means inspected in source but not executed. **Fixture** means synthetic data used to test or demonstrate the interface. **Conceptual** means authored design, not an implementation claim. **Planned** means accepted next work, not yet present.

A workflow file existing is not proof that it passed. A successful site build is not proof that the page is deployed. A displayed dossier is not proof of live raWWar integration. A first-person browser scene is not proof of Renderer/Visualize integration.

## Immediate next steps

1. Complete desktop/mobile browser QA, screen-reader review, historical source review, and dossier relationship/provenance/event-correction review against the exact validated revision.
2. Review Soldiers Across Time and the Imperial Host in desktop/mobile browsers; validate historical claims, movement, collision, touch controls, landmark interaction, and reduced-motion behavior.
3. Review the outpost and Barracks in desktop and mobile browsers; verify movement, collision, terminal selection, marching cadence, facing calls, keyboard focus, and reduced-motion behavior.
4. Replace the pseudo-3D Yuan Host with the provider-backed spatial 3D consumer experience tracked in [issue #2](https://github.com/TrentBest/SingularitySoldiers/issues/2), coordinating the scene-submission seam with Visualize and the destination contract with StoryBuilder.
5. Obtain the canonical SURPS sourcebook discovery/reader contract; keep sourcebook authorship and registration in SURPS, not this consumer repository.
6. Complete the first proposed StoryBuilder campaign record with two perspectives and a continuity ledger.
7. Define a source-derived raWWar soldier/event contract before building a live adapter.
8. Resolve the bootstrap branch exception and register the repo with CiAi ADP.
9. Verify public Pages settings and complete the reviewed-artifact gate before the owner-authorized deployment.

## Coordination and operational follow-up

- StoryBuilder narrative hand-off: [issue #39](https://github.com/TrentBest/StoryBuilder/issues/39); latest comment clarifies SURPS book ownership and keeps this repo on consumer/presentation duty.
- raWWar authoritative soldier/event read contract: [issue #18](https://github.com/TrentBest/raWWar/issues/18)
- SURPS sourcebook schema/registry/reader contract: [issue #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19)
- Gestures public consumer contract: [issue #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44)
- Actions startup / branch-policy exception: [issue #1](https://github.com/TrentBest/SingularitySoldiers/issues/1)
- Pages workflow: manual-only; the owner authorized deployment after readiness gates, but no deployment dispatch has occurred.
- Spatial 3D Yuan Host consumer milestone: [issue #2](https://github.com/TrentBest/SingularitySoldiers/issues/2); current pseudo-3D prototype remains the honest fallback until a provider-owned scene-submission contract is available.

## Latest observed repository state at this checkpoint

- Active branch: development; default branch remains main; observed branch set remains main + development, not the desired development + master. No branch mutation was attempted.
- Repository visibility is public by owner action.
- Latest functional source checkpoint before this ledger refresh: c3f43f4b771ff7095e3321ab9e93cbb11125d3cc on development.
- Latest inspected Archive Verification run: [run 48460481523](https://github.com/TrentBest/SingularitySoldiers/actions/runs/48460481523), on the source checkpoint above. Raw job 148859291184 reports runner_id 0, an empty runner name, ubuntu-24.04 label, and steps: []. GitHub did not assign a hosted runner; no checkout, Python validator, Node syntax checks, or artifact staging ran.
- Latest inspected Sith Policy run: [run 48460481378](https://github.com/TrentBest/SingularitySoldiers/actions/runs/48460481378), on the same source checkpoint. Raw job 148859295940 also reports runner_id 0, an empty runner name, ubuntu-24.04 label, and steps: []. No policy step executed. The workflow remains read-only and checks the required development + master branch set.
- The public GitHub Status page reported Actions operational when checked; no Dec 10 incident was listed. The available GitHub connector does not expose repository Actions settings/billing/runner administration endpoints, so the account/repository-specific runner-assignment cause remains unknown.
- Archive Verification now checks archive.js, outpost.js, barracks.js, history.js, and imperial-host.js, validates the new historical pages and Pages declaration, and stages history.html plus imperial-host.html with their assets. This is source-checked, not GitHub Actions-verified.
- Local Node syntax checks and mocked startup/interaction smoke tests for the new cinematic and first-person controllers passed in a temporary local harness. This does not replace full browser QA, full repository validator execution, or Pages artifact inspection.
- Pages workflow remains manual-only. No deployment dispatch or deployment has occurred.
- The Pages staging script includes the personnel archive, outpost, barracks, field manual, SURPS reader preview, Systems Atlas, Consumer Guide, Soldiers Across Time, and Kublai's Yuan Host.
- The Yuan Host field exhibit now offers direct-access keyboard-focusable controls for its three field notes; each note opens its own supporting research source. Structural validator checks the controls and focus styling. This is source-checked only; browser and assistive-technology acceptance remain outstanding. The canonical SURPS sourcebook contract remains tracked in [SURPS issue #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19).
- StoryBuilder issue #39 has the cinematic contract mapping and request for a stable destinationId; no StoryBuilder response has been observed. The historical experience declaration explicitly leaves destinationId unassigned rather than inventing one.
- Historical checkpoint: repository was private at the time of this evidence refresh. It is now public by owner action; confirm Pages settings independently.

The Soldiers Across Time five-beat cinematic, six source-linked soldier case studies, Kublai Yuan Host FPS reconstruction, machine-readable experience declaration draft, first-person outpost, searchable archive, Barracks marching/facing prototype, Systems Atlas, Consumer Guide, and SURPS consumer-reader preview are committed to development. Browser execution and responsive review remain outstanding. No release, deployment, visibility, or branch changes were made.

See [issue #1](https://github.com/TrentBest/SingularitySoldiers/issues/1) for runner-assignment diagnostics. A documentation-only commit can itself trigger another run; do not keep changing this ledger to chase every run.

### Training and Gestures evidence note

The connected public repository TrentBest/TheSingularityWorkshop.Gestures was inspected on its master branch. Its current tree contains a README, license, policy assets, and policy workflow only; no implementation source or public API contract was present to integrate. The Barracks therefore demonstrates the intended training interaction locally and explicitly does not claim to call Gestures. Revisit package integration when Gestures exposes source, tests, and a documented contract.


### Historical experience checkpoint

The [Soldiers Across Time](../history.html) page is a silent five-beat, approximately 27.5-second opening aligned to StoryBuilder's Arrival/Purpose/Composition/Proof/Handoff grammar. Six illustrative era silhouettes represent the ancient Near East, classical Mediterranean, medieval Eurasia, early modern, industrial, and contemporary periods. The chronological archive then presents six source-linked case studies: Neo-Assyrian siege infantry, a first-century Roman legionary, a Yuan campaign participant, Turkman-style armored cavalry, British infantry in 1914, and a 2014 British Army equipment comparison. Persistent Skip / Explore now, Next beat, Replay, Pause / Resume, and reduced-motion no-autoplay behavior are implemented.
The [Kublai's Yuan Host](../imperial-host.html) first-person exhibit focuses on the opening phase of Kublai Khan's Southern Song conquest (1274–1276; completed in 1279). Christopher P. Atwood reports a 100,000-man levy in 1274; the interface and research brief label this as a source-attributed campaign figure, not an empire-wide military census or proof of the largest army ever assembled. The scene emphasizes mixed contingents, river fleets, shipbuilding, siege logistics, supply, and distant illustrative formation massing. It is a schematic reconstruction with three inspectable landmarks, not a surveyed camp plan or headcount. It does not claim live raWWar data or StoryBuilder canon.

The companion experience.declaration.json is a machine-readable draft with destinationId and sourceRevision explicitly null until StoryBuilder registers the destination. Local Node syntax checks and mocked controller startup, pause, landmark inspection, and Escape-pause smoke tests passed in a temporary harness. Full browser QA, desktop/mobile review, historical source review, GitHub Actions execution, and Pages artifact inspection remain outstanding. StoryBuilder issues #26 and #39 contain the cinematic contract mapping, destination registration request, and optional fictional framing request; no response has been observed.


### 2026-12-12 implementation and coordination checkpoint

- Latest development source checkpoint: [9b2e246306eb34f19e870bae302417adf6608c7d](https://github.com/TrentBest/SingularitySoldiers/commit/9b2e246306eb34f19e870bae302417adf6608c7d).
- The machine-readable Pages declaration now records the three direct-access Field Notes controls, Escape-close focus restoration, and corresponding accessibility flags. The Pages experience document describes the same behavior. The site validator now fails if those declaration fields drift from the implementation contract.
- The validator's HTML/JS/CSS checks already require the three Field Notes controls, source-link wiring, focus-restoration code, visible focus styling, and bounded panel layout. These are source-level assertions only; they have not yet run in GitHub Actions on this revision.
- Exact-head push runs: [Archive Verification #287](https://github.com/TrentBest/SingularitySoldiers/actions/runs/48946772223) and [Sith Policy #285](https://github.com/TrentBest/SingularitySoldiers/actions/runs/48946772224) both completed with failure and expose `steps: null`. No validator, JavaScript syntax, Pages artifact, or policy step execution is evidenced. Do not classify this as a validator failure or success.
- StoryBuilder issue [#26](https://github.com/TrentBest/StoryBuilder/issues/26) remains open. The latest comments are from the repository owner, not a StoryBuilder response; no stable destinationId or canonical route has been assigned. The declaration correctly keeps destinationId and sourceRevision null.
- Upstream contracts remain unavailable in the tracked handoffs: [raWWar #18](https://github.com/TrentBest/raWWar/issues/18), [SURPS #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19), and [Gestures #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44) have no maintainer comments in the inspected threads. No local substitute API or sourcebook registry has been invented.
- Repository remains private; active work remains on development. No deployment, release, branch mutation, visibility change, or master modification was performed.


### 2026-12-12 visitor-path increment

- Added a direct **Yuan Host** destination to the archive primary navigation and a landing-page action to enter the field reconstruction. The visitor no longer has to discover the exhibit only by completing or skipping the Soldiers Across Time journey.
- Expanded the Gallery with Exhibit 09, documenting the Yuan Host interaction, source-linked Field Notes, focus restoration, and explicit illustrative/live-data boundaries.
- Extended `scripts/validate_site.py` to require direct landing-page links to both `history.html` and `imperial-host.html`; this is a source-level validator assertion and has not yet executed in GitHub Actions.
- Source commits: [57bb8b7](https://github.com/TrentBest/SingularitySoldiers/commit/57bb8b7e814630bfe15ddf5c89b8c1ca7868db90), [6dc7494](https://github.com/TrentBest/SingularitySoldiers/commit/6dc7494c39b3cb1f73a57a1a4f52a84890967b27), [d3c4698](https://github.com/TrentBest/SingularitySoldiers/commit/d3c469862fc7337e79503caa08bf09359f1ca352).
- No StoryBuilder destination identity or canonical route was invented; `destinationId` and `sourceRevision` remain null pending StoryBuilder registration. No deployment, release, branch mutation, visibility change, or `master` modification occurred.


## 2026-12-12 — Public repository and deployment authorization checkpoint

- The repository is now public. The connected GitHub integration reports repository-level `admin`, `maintain`, `push`, and `pull` permissions on `TrentBest/SingularitySoldiers`. Active work remains on `development`; the observed refs are `development` and `main`. No branch rename, deletion, default-branch change, or promotion was performed.
- The owner explicitly authorized a first GitHub Pages deployment once the candidate is ready. This is authorization subject to the existing review gates, not evidence that a deployment has occurred. The Pages workflow remains `workflow_dispatch` only; no deployment dispatch has been made.
- Latest exact-head Archive Verification run [49015835573](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49015835573) and Sith Policy run [49015835566](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49015835566), both on `d59f9114c9ef22d235e00b73077e4122e2f85953`, completed with failure before any steps. Their jobs report `runner_id: 0` and `steps: []`; this is a runner-assignment failure, not a validator or policy-step result.
- StoryBuilder's current `site/destinations.json` register and `docs/REPOSITORY_EXPERIENCE_ROSTER.md` do not yet contain SingularitySoldiers. StoryBuilder issue [#39](https://github.com/TrentBest/StoryBuilder/issues/39) still contains the destination registration request; no StoryBuilder-authored response, stable `destinationId`, or canonical route has been observed. The local declaration correctly leaves `destinationId` and `sourceRevision` null.
- The site and source-level accessibility checks are implemented. Exact-head CI and Pages staging inspection now pass; desktop/mobile browser acceptance, screen-reader review, historical source review, StoryBuilder destination registration, and review of the public artifact remain outstanding. No deployment has been dispatched.
- Documentation was reconciled with the new public visibility and deployment authorization. This checkpoint does not claim ADP enrollment, live raWWar/SURPS/StoryBuilder integration, successful CI, or a deployed public route.

### 2026-12-13 exact-head validation checkpoint

- Current validated development revision: `1e2554ad1075caebc4ea0624233b947a848b75c5`.
- Archive Verification [49043490127](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49043490127) passed: site validator, Node syntax checks for the configured scripts, and complete Pages staging inspection.
- Sith Policy [49043490302](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49043490302) passed. Its read-only inventory still observes `development` and `main`; no branch mutation was performed.
- Four validator findings were resolved without weakening the gate: added an explicit StoryBuilder handoff from the Outpost; corrected the validator's expected SURPS issue URL from the incorrect singular `issue/19` to the actual `/issues/19`; added the missing UML inventory to the documentation index; and aligned the declaration wording with the implemented Field Notes focus restoration behavior.
- The repository is public and the owner has authorized a first Pages deployment after readiness gates. No Pages workflow dispatch or deployment has occurred. Browser/mobile/screen-reader acceptance, historical-source review, StoryBuilder destination registration, and review of the public artifact remain open.


### 2026-12-13 Yuan Host keyboard-focus refinement

- The Yuan Host canvas is now keyboard-focusable; Enter/Space opens the currently targeted landmark, while the persistent Field Notes buttons remain the direct-access route to all three notes.
- Closing a note returns focus to the actual initiating element: the Field Notes button or the canvas landmark surface. This avoids stale focus restoration when visitors switch between direct notes and canvas inspection.
- Added visible `:focus-visible` treatment for the canvas. Updated the machine-readable experience declaration, Pages contract notes, Gallery, and structural validator together.
- Source checkpoint: [50b4816](https://github.com/TrentBest/SingularitySoldiers/commit/50b481686e6e1423b7f44b95696f6f756f84b61d).
- Exact-head Archive Verification [49073056571](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073056571) passed the Python site validator, JavaScript syntax checks, and Pages staging inspection. Sith Policy [49073056442](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073056442) completed its read-only check with a deviation warning: the branch set is development + main, not development + master.
- These checks are automated source/staging evidence, not desktop/mobile browser, screen-reader, or public Pages deployment acceptance. No deployment, release, branch mutation, or StoryBuilder registration occurred.


### 2026-12-13 StoryBuilder contract reconciliation

- Re-mapped the five-beat Soldiers Across Time opening to StoryBuilder's current proposed sequence: Threshold → Reveal → Demonstration → Identity → Invitation. The local sequence remains silent, skippable, replayable, and reduced-motion aware.
- Replaced the stale Pages contract link with StoryBuilder's current [Repository Cinematic and Navigation Contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/REPOSITORY_CINEMATIC_AND_NAVIGATION_CONTRACT.md).
- The StoryBuilder proposal sets spatial 3D as the target. The Yuan Host is currently a 2D ray-cast canvas prototype; visitor copy, Gallery, declaration, and validator now state this explicitly. No Renderer/Visualize runtime integration is claimed. A future 3D path must use provider-owned contracts rather than duplicate those domains here.
- StoryBuilder's current site/destinations.json and repository experience roster were inspected on development; neither currently contains a SingularitySoldiers entry. destinationId, canonical route, and sourceRevision remain unassigned pending StoryBuilder ownership/acceptance.
- Source commits: [d40d827](https://github.com/TrentBest/SingularitySoldiers/commit/d40d827bf8c5c79cd802b33c7902eee3671070e9), [42b5e95](https://github.com/TrentBest/SingularitySoldiers/commit/42b5e95af61cb1b5d15137148ec8938a529ba111), [96200ca](https://github.com/TrentBest/SingularitySoldiers/commit/96200cafb3b9a8841c6019ea693771da8fae03ca), [d9dfd0b](https://github.com/TrentBest/SingularitySoldiers/commit/d9dfd0bdc2499b3e0212508e8331072e9b780359).
- Exact-head Archive Verification [49073294144](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073294144) passed the Python validator, JavaScript syntax checks, and Pages staging inspection on source checkpoint [37821bd](https://github.com/TrentBest/SingularitySoldiers/commit/37821bdc4c6c225247dca2f65e7a21826efa0bf1). Sith Policy [49073294150](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073294150) completed its read-only check with the same development + main deviation. Browser/mobile/screen-reader QA and historical source review remain open. No Pages dispatch/deployment, branch mutation, or release occurred.
- The subsequent declaration/documentation checkpoint [3dac480](https://github.com/TrentBest/SingularitySoldiers/commit/3dac4808dac1c3c0e722d9bf8a8ea6edb4092441) also passed exact-head [Archive Verification #330](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073359388) and [Sith Policy #328](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073359381).

- Latest documentation checkpoint [cb88530](https://github.com/TrentBest/SingularitySoldiers/commit/cb8853087452f289c1519a133bba8760ffc2e725) passed exact-head [Archive Verification #332](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073449366). [Sith Policy #330](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073449359) executed its read-only check and emitted the expected deviation warning because the refs remain development + main and default branch main. No branch administration was performed.


### 2026-12-13 Dossier provenance and verification-report refinement

- Expanded the three synthetic personnel dossiers with typed, time-bounded relationship edges; a visible fixture record-lineage envelope; and service-event evidence carrying stable fixture IDs, source labels, status, and optional supersession links. The Orin Vale example retains an earlier maintenance assertion and shows the later review superseding it rather than erasing it.
- Added dossier presentation for those fields, UC-003, and aligned the domain model, provenance policy, UML coverage inventory, and Gallery. These are consumer teaching fixtures only; no raWWar schema, operational event, or live integration is claimed.
- Implementation/documentation commit: [694176b](https://github.com/TrentBest/SingularitySoldiers/commit/694176bd08676e6d90df8a65968e8403938396f0). Exact-head [Archive Verification](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073793458) passed the site validator, JavaScript syntax checks, and 20-file Pages staging inspection. [Sith Policy](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073793467) executed successfully but reported the expected development + main / default main deviation.
- Fixed unescaped Markdown backticks in the Archive Verification and Sith Policy evidence-summary scripts. The follow-up formatting correction is [6237b7f](https://github.com/TrentBest/SingularitySoldiers/commit/6237b7f98f7a63fc70887274968412289da3351b); exact-head [Archive Verification](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073929773) and [Sith Policy](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073929754) both completed successfully, and the job logs contain no shell command-substitution errors. Sith Policy still emits the expected branch-set warning; no branch administration was performed.
- StoryBuilder issue [#39](https://github.com/TrentBest/StoryBuilder/issues/39) now has a current consumer-evidence update. The proposed campaign slice and canonical destination identity remain pending StoryBuilder; no destination ID, canonical route, or raWWar event ID has been invented.
- The current Yuan Host remains a 2D ray-cast prototype, not the proposed spatial 3D experience. Renderer/Visualize integration, desktop/mobile browser QA, screen-reader review, historical source review, StoryBuilder registration, and Pages deployment remain open. The Pages workflow remains manual-only; no dispatch or deployment occurred.

### 2026-12-13 final exact-head verification and spatial-3D handoff

- Documentation/roadmap alignment checkpoint: [abb0f88](https://github.com/TrentBest/SingularitySoldiers/commit/abb0f88d289b907ecb9b7a2920971c9696b375b5). The Pages declaration and implementation status now identify the provider-backed spatial 3D Yuan Host as the next milestone and explicitly retain the current ray-cast scene as an interim prototype.
- Exact-head Archive Verification [49074045204](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49074045204) completed successfully on this checkpoint. Its executed steps include checkout, Python site validation, Node JavaScript syntax checks, Pages artifact build/staging inspection, and evidence recording.
- Exact-head Sith Policy [49074045273](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49074045273) completed successfully. The read-only inventory still reports the observed `development` + `main` branch set; this is a policy deviation, not an automated branch mutation.
- Opened the provider seam question in [Visualize issue #52](https://github.com/TrentBest/TheSingularityWorkshop.Visualize/issues/52): can its published rendering/observer contract accept Experience-owned scene data, or is a separate browser-host scene-submission seam required? The Soldier Field sample is not treated as a drop-in Yuan Host renderer. No Visualize response has yet been observed.
- [SingularitySoldiers issue #2](https://github.com/TrentBest/SingularitySoldiers/issues/2) tracks the spatial 3D acceptance criteria and ownership split. [StoryBuilder issue #39](https://github.com/TrentBest/StoryBuilder/issues/39) remains the narrative/registration handoff; no StoryBuilder-authored response, destination ID, or canonical route has yet been observed.
- Current readiness remains unchanged: browser/mobile and screen-reader acceptance, historical source review, StoryBuilder registration, and the manual Pages deployment gate are open. No Pages dispatch/deployment, release, merge, or branch mutation occurred.

### Yuan Host semantic scene-model checkpoint — 2026-12-13

- Added [Yuan Host Semantic Scene Model](YUAN_HOST_SCENE_MODEL.md) as an Experience-owned, source-attributed content foundation for the spatial replacement. It defines the historical concepts and explanatory relationships the visitor should understand without inventing camp coordinates, dimensions, shoreline geometry, formation positions, or a renderer-specific scene payload.
- The model distinguishes the 1274 source-attributed levy from camp population/geometry, and keeps command, mixed contingents, riverine mobility, shipbuilding specialists, and campaign sustainment as semantic topics with explicit evidence limitations. Historical source review remains open.
- Rechecked Visualize issue #52 and its published Soldier Field observer README/API. The same-origin v1 observer API is real and tested, but its scene identity is fixed to `soldier-field.exoskeleton`; it accepts observer snapshots, not Experience-owned scene graphs or historical landmark content. It is not a generic Yuan Host scene-submission contract.
- StoryBuilder issue #39 still has no response from a StoryBuilder maintainer in the fetched comment history. No destination ID, canonical route, or accepted source revision has been assigned. The local declaration remains pending.
- This semantic model is documentation/design groundwork, not a spatial 3D implementation and not a provider integration. The current 2D ray-cast prototype remains the honest visitor fallback.
- Existing readiness gates remain open: claim-level historical review, desktop/mobile and screen-reader QA, a supported spatial scene-content path, StoryBuilder registration, and manual Pages deployment review. No deployment, release, merge, or branch mutation occurred.

### Yuan Host exhibit/declaration reconciliation — 2026-12-13

- Reconciled `docs/GALLERY.md` with the current `assets/imperial-host.js` implementation: one Yuan Host exhibit entry, exactly three inspectable field-note landmarks (command/mixed contingents, river fleet/shipwrights, and supply/siege/transport), and accurate control/fallback language. Removed the duplicate Exhibit 09 entry that incorrectly described a fourth “mixed command” landmark.
- Reconciled `experience.declaration.json` with the same three-landmark implementation and the semantic scene model. The 1274 levy remains source-attributed, but its classification now explicitly leaves passage-level historical review pending rather than implying publication-ready verification.
- The semantic scene model is implemented documentation; spatial geometry, generic provider scene submission, StoryBuilder destination registration, and browser/accessibility acceptance remain unimplemented or pending.
- Exact-head Archive Verification and Sith Policy both passed on source revision `514d4d23ddc022152bede1b63fe57c987a136190` (runs 49074714034 and 49074714037). These runs precede the current Gallery/declaration documentation edits; the new edits require their own exact-head workflow runs.
- Branch inventory remains `development` + `main`; Sith Policy is read-only and no branch mutation was performed. No Pages deployment, release, or merge occurred.

### Yuan Host source passage review — 2026-12-13

- Checked Christopher P. Atwood, *Encyclopedia of Mongolia and the Mongol Empire* (2004), “Song dynasty,” printed p. 511, against the digitized source. The passage explicitly reports Qubilai's March 1274 offensive with 100,000 men, names Bayan Chingsang as commander, records Aju's intelligence report, identifies Uighur general Ariq-Qaya, and states that Korean and Jurchen shipwrights built the Yuan navy. The Korea entry (printed p. 320) separately supports the Korean shipwright role.
- Corrected the Yuan Host command and fleet field-note copy and source links to cite Atwood directly. The language now distinguishes campaign command, an Uighur general, and Korean/Jurchen shipwrights rather than presenting an unsupported complete ethnic roster or equal-sized contingents.
- Updated `docs/HISTORICAL_EXPERIENCE.md`, `docs/YUAN_HOST_SCENE_MODEL.md`, and `experience.declaration.json` with the exact source scope. The 100,000 figure remains a source-attributed campaign estimate—not an empire-wide census, camp population, or independent headcount. Broader historical source criticism, other claims, and the Ha dissertation's institutional arguments still need review.
- The Archive Verification attempt on `35eddc2` failed because the validator's allowed proof-class set did not include the new pending-source-review label. The validator was corrected in `8f58dd9`; the declaration now uses `verified` only for the checked Atwood passage, explicitly meaning that the reference's wording was verified, not that the figure is an independently established census.
- StoryBuilder #39 and Visualize #61 received updated consumer handoff comments linking the semantic model and asking for their respective destination-registration and scene-content-contract decisions. No maintainer responses have been received in the fetched discussion.
- Latest source revision at this checkpoint: `2b5ea505d299f1d89684b49a120b3c59553bd7ae`. Exact-head Archive Verification and Sith Policy runs are pending; do not treat either as passed until they complete.
- No Pages deployment, release, merge, or branch mutation occurred.

### Yuan naval construction roles — 2026-12-13

- Extended the Yuan Host semantic model to distinguish Liu Zheng's initiative in Mongol navy construction from the Korean and Jurchen shipwrights' documented construction role.
- Checked Atwood's “Aju” entry (printed p. 6) for Liu Zheng's role, alongside the previously reviewed “Song dynasty” entry (printed p. 511) and “Korea and the Mongol Empire” entry (printed p. 320). Updated `docs/YUAN_HOST_SCENE_MODEL.md`, `docs/HISTORICAL_EXPERIENCE.md`, and `experience.declaration.json` with the distinct roles and evidence.
- This is a semantic/documentation refinement; it does not add a new implemented 3D landmark or change the three-landmark prototype.
- Archive Verification run 49075207622 and Sith Policy run 49075207628 for revision `f98766a` were still queued when last inspected. The subsequent source-model and declaration commits require fresh exact-head validation; do not infer a pass from the earlier queued runs.
- Visualize #61 and StoryBuilder #39 still have no maintainer response in the fetched discussions. No provider contract, destination ID, or canonical route has been assigned.
- No Pages deployment, release, merge, or branch mutation occurred.

### StoryBuilder destination identity registered — 2026-12-13

- StoryBuilder `development` destination register and repository experience roster now contain `singularity-soldiers-archive` for TrentBest/SingularitySoldiers. The canonical route is explicitly null and readiness is unverified.
- Synced `experience.declaration.json` and `docs/PAGES_EXPERIENCE.md`: destination identity is registered; declaration/schema acceptance is still pending; `sourceRevision` remains null until a reviewed revision is accepted and frozen.
- StoryBuilder's roster still cited the older candidate `f68f45d754412eff1e74a267b093ca241196ce9e`; refresh that candidate pointer only after the current repository documentation/metadata commits settle.
- Archive Verification #356 passed on `94f87a61a34fa58d5c4a977d7d8405d144a1209f`, including static archive/docs, JavaScript syntax, and Pages artifact staging. Sith Policy #354 was still queued at last inspection; no pass is claimed.
- The destination's readiness remains unverified: spatial 3D/provider integration, desktop/mobile/screen-reader acceptance, historical review, and canonical route publication remain open. No deployment, release, merge, or branch mutation occurred.

### Visualize scene-content contract inspection — 2026-12-13

- Source inspection found Visualize's generic C# `VisualizerSceneSnapshot` / `VisualizerSceneObject` abstraction: stable scene identity, complete increasing revisions, persistent entity identities, layers, visibility, manifestation commands, and observer-specific `VisualizerFrame` creation. `VisualizerSceneSnapshotTests` covers deterministic composition, revision identity, ordering, and filtering.
- This corrects the earlier broad wording that Visualize lacked a generic scene-content abstraction. The remaining gap for this Pages consumer is narrower: the inspected Soldier Field JavaScript API is a fixed-scene observer-pose contract, and the CityWorld browser adapter consumes a City-specific district schema. Neither inspected path proves a generic browser/WebGPU ingestion seam for Experience-owned scene content.
- Updated SingularitySoldiers issue #2 and Visualize issue #61 to record the existing C# capability and ask whether it has a supported browser/WebGPU bridge or needs a separate versioned browser input. The consumer will not duplicate the C# abstraction, serialize provider internals, or implement a parallel renderer.
- The Yuan Host remains a 2D ray-cast prototype until a provider-supported spatial path is established.


### StoryBuilder contract and consumer-boundary reconciliation — 2026-12-14

- Rechecked StoryBuilder's current proposed [Cinematic Pages Experience Contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/CINEMATIC_PAGES_EXPERIENCE_CONTRACT.md). Its current five-beat sequence is Arrival → Purpose → Composition → Proof → Handoff; this supersedes the earlier local Threshold/Reveal/Demonstration/Identity/Invitation labels. Updated the local cinematic, machine-readable declaration, validator, and Pages documentation to use the current vocabulary while retaining repository-owned historical content.
- StoryBuilder's read-only `storybuilder.authored-scene-beat.v1` contract and JSON schema are now published. This is neutral authored narrative input, not geometry, renderer scene content, or evidence that Visualize consumed a scene. No fictional StoryBuilder scene is mapped into the Yuan Host historical exhibit; any future fictional transition must remain explicitly separate from real-world historical claims.
- Confirmed StoryBuilder destination ID `singularity-soldiers-archive` is registered. StoryBuilder's current register still records `readiness: unverified` and `canonicalRoute: null`; the roster's checked revision remains older than this repository's current development head. The source revision is intentionally not frozen until declaration/schema review and source acceptance.
- Corrected the Yuan Host provider-boundary record: Visualize has a generic C# `VisualizerSceneSnapshot` / `VisualizerSceneObject` model and deterministic tests. The unresolved consumer gap is a supported generic browser/WebGPU ingestion and host lifecycle for Experience-owned content. The fixed Soldier Field observer API is not scene submission.
- Current source at the start of this checkpoint was `47cf59193a0cd2d4bc7aeb8e3f90c34840bc8b5b`; exact-head Archive Verification #361 and Sith Policy #359 both passed. This entry records the next documentation/validator changes; their exact-head checks must run before treating the new revision as verified.
- Browser/device/screen-reader acceptance, broader historical source review, provider-backed spatial 3D, declaration acceptance/source freeze, canonical route publication, and manual Pages deployment review remain open. No deployment, release, merge, or branch mutation occurred.


### Cross-exhibit visitor-flow and keyboard access review — 2026-12-14

- Reviewed the nine primary visitor routes: Archive, Soldiers Across Time, Yuan Host, Archive Outpost, Training Barracks, Field Manual, Systems Atlas, Consumer Guide, and SURPS Reader. Recorded their purposes, onward paths, return routes, and evidence boundaries in `docs/VISITOR_FLOW_AUDIT.md`.
- Added visible-on-focus skip links to the Archive, Training Barracks, SURPS Reader, Systems Atlas, Consumer Guide, and Yuan Host. The Yuan Host skip path goes directly to the focusable Field Notes chooser, preserving access to all three landmarks without requiring canvas locomotion.
- Added reduced-motion-aware skip-link transitions and validator coverage for each skip target and visible focus treatment. The cinematic's Arrival → Purpose → Composition → Proof → Handoff labels are also validator-checked against the current StoryBuilder proposal.
- These are source-level improvements only. Browser focus order, mobile/touch behavior, screen-reader announcements, and assistive-technology acceptance remain unverified. No Pages deployment was performed.


### Exact-head archive validation and StoryBuilder evidence refresh — 2026-12-14 UTC

- Current SingularitySoldiers `development` head: [`22c1fd98f83983c9e6f7f9df4b6c80283664fac4`](https://github.com/TrentBest/SingularitySoldiers/commit/22c1fd98f83983c9e6f7f9df4b6c80283664fac4).
- Exact-head Archive Verification [#384](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49183559419) **passed**. Its job executed checkout, Python setup, static archive/documentation validation, Node setup, JavaScript syntax checks, Pages artifact build/inspection without deployment, and evidence recording. Every listed step completed successfully.
- Exact-head Sith Policy [#382](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49183559406) **completed successfully** as a read-only branch inventory report. It still reports `development` + `main`, not the required `development` + `master`; no branch mutation was attempted.
- StoryBuilder's existing `singularity-soldiers-archive` destination and roster candidate were refreshed to this exact source revision and these run links. Readiness remains `unverified`, `canonicalRoute` remains null, and the source revision is not accepted/frozen. This is an evidence refresh, not StoryBuilder's declaration/schema acceptance.
- The Archive Verification artifact was built and inspected, not deployed. Browser/device/screen-reader acceptance, broader historical source review, provider-backed spatial 3D, canonical route publication, and owner-authorized manual Pages review remain open.
- No Pages deployment, release, merge, branch rename/deletion, or `main`/`master` mutation occurred.


### Final candidate checkpoint — 2026-12-14 UTC

The current source revision [\`3f00348c2734df0fa7ef19da465a78bb78767895\`](https://github.com/TrentBest/SingularitySoldiers/commit/3f00348c2734df0fa7ef19da465a78bb78767895) passed exact-head Archive Verification [#49209257891](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49209257891) and Sith Policy [#49209257903](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49209257903). Archive Verification executed the static archive/documentation validator, JavaScript syntax checks, and Pages artifact staging/inspection; all listed steps passed. Sith Policy completed successfully as a read-only inventory report, with the expected `development` + `main` deviation. StoryBuilder's existing destination and roster now cite this candidate and these exact runs. Destination readiness remains unverified, canonical route null, and source revision unfrozen. No Pages deployment occurred.


### Human Military History Observatory domain foundation — 2026-12-18

- Defined the repository's expanded mission as a source-grounded Human Military History Observatory: people, institutions, service, conflict, material culture, logistics, health, society, geography, technology, consequences, and memory. The design explicitly rejects one universal chronology; global orientation is linked to independent regional and institutional timelines.
- Added `docs/HUMAN_MILITARY_HISTORY_ATLAS.md` with the domain dimensions, claim-level evidence model, reconstruction pipeline, modes (evidence exhibit, interpretive reconstruction, operational model, educational scenario, counterfactual), ownership boundaries, and exhibit acceptance criteria.
- Added `contracts/historical-reconstruction-profile.v1.schema.json`, a versioned JSON Schema contract that keeps temporal/geographic scope, claims, sources, actors, reconstruction confidence, learning objectives, StoryBuilder references, and provenance distinct from renderer scene data.
- Added `data/historical-reconstruction-catalog.v1.json` with one source-checked Yuan Southern Song campaign profile and six claim-level assertions tied to Atwood source locators. The profile explicitly excludes invented camp geometry, measured formations, vessel dimensions, force rosters, and unsupported personal biographies.
- Added UC-004 for the research-to-reconstruction workflow. Updated README, documentation index, UML inventory, Gallery, StoryBuilder coordination, and static validator.
- Opened [issue #3 — Human Military History Observatory and time-specific reconstruction system](https://github.com/TrentBest/SingularitySoldiers/issues/3). Expanded the spatial 3D issue #2 with the historical semantics/provider boundary. Posted an expanded collaboration brief to [StoryBuilder issue #39](https://github.com/TrentBest/StoryBuilder/issues/39).
- Current evidence class: **implemented contract and catalog; source-checked first profile; visitor atlas and authoring tools planned**. The static validator now checks JSON validity, schema version identity, profile/claim uniqueness, claim-to-source references, and that an un-designed scene does not claim geometry evidence. It does not yet execute a full JSON Schema 2020-12 validator.
- Exact-head CI and full schema validation remain pending for the latest commits. No Pages deployment, package release, branch mutation, or live integration claim was made.


### Human Military History Observatory visitor entrance — 2026-12-18

- Added `atlas.html` as the visitor-facing entrance to the historical observatory. It introduces eleven domain lenses, explains why regional chronologies must not be collapsed into one universal timeline, and presents the evidence-before-spectacle methodology.
- Added `assets/atlas.css` and `assets/atlas.js`. The page loads the versioned reconstruction catalog and renders its claim ledger, source links, learning objectives, and prohibited reconstruction inferences. Search and lens filters operate on catalog data; an empty result is identified as a research gap, not a historical absence.
- Updated the Personnel Archive and Soldiers Across Time navigation to expose the observatory. Added the page to Pages staging and included the catalog/schema directories in the staged artifact.
- Extended static validation for atlas metadata, IDs, links, assets, catalog/schema JSON validity, unique IDs, claim/source references, and reconstruction geometry invariants.
- Evidence class: **source-implemented visitor UI and catalog rendering; browser/device/accessibility review pending**. This is not a comprehensive world-history catalog or a live simulation. No Pages deployment was performed.


### Exact-head historical atlas validation — 2026-12-18

- Exact-head Archive Verification [run 50429376883](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50429376883) **passed** on `280ab93aeadba395cf842618d86c4588c62ba255`. It executed the static archive/documentation validator, JavaScript syntax checks, and Pages artifact staging/inspection without deployment.
- Exact-head Sith Policy [run 50429376842](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50429376842) **completed successfully** as a read-only branch inventory. The expected `development` + `main` exception remains; the required permanent target is `development` + `master`.
- The atlas page, catalog JSON, schema JSON, JavaScript, and CSS are staged as part of the visitor artifact. Browser/device/screen-reader review remains outstanding. Full JSON Schema 2020-12 validation is not yet part of CI; the repository validator currently checks structural invariants and claim/source links.
- Two temporary files were inadvertently written to `main` during an update and immediately deleted. The current `main` tree contains only README.md; see [Branch Reconciliation](BRANCH_RECONCILIATION.md). No branch was created, renamed, or deleted.
