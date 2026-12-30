# Implementation Status and Evidence

Update this ledger whenever source, tests, or deployment state changes. Last evidence refresh: 2026-12-30 (UTC). Latest published development checkpoint: `8fec0ea5bf375004ccc50cc894e37c75e9519404`; Archive Verification, Sith Policy, development archive build, and CiAi Pages deployment handoff all succeeded. The visitor-flow audit now includes The Quiet Deck route and its source-level stage-focus behavior. These workflow results do not establish browser/device or assistive-technology acceptance.

## Repository revival baseline

- Repository: `TrentBest/SingularitySoldiers`
- Initial GitHub state observed: private repository, empty contents, no commits, no branches.
- Bootstrap: initial README commit on `main`; `development` branch created from that commit. Active work is on `development`.
- Existing source recovery: no committed Unity project or source was found in this repository.
- raWWar baseline (rechecked 2026-12-19): `master` remains a Unity project (`ProjectVersion.txt` reports Unity 6000.1.13f1; `Packages/manifest.json` lists Unity packages); the inspected README and manifest expose no soldier/event read contract. [raWWar issue #18](https://github.com/TrentBest/raWWar/issues/18) remains open with no comments or sample payload.

## Capability ledger

| Capability | Status | Evidence / next proof |
|---|---|---|
| Soldier domain vocabulary | Human-authored domain model | [Domain](DOMAIN.md); validate against raWWar source as it evolves |
| Simulation ownership boundary | Source-checked | [Architecture](ARCHITECTURE.md) |
| Soldier schema/API | Blocked on upstream contract | [raWWar issue #18](https://github.com/TrentBest/raWWar/issues/18); derive consumer adapter from source and tests, never guess |
| Live soldier data | Not implemented | Requires authoritative raWWar read contract and adapter |
| Event provenance | Target contract | [Record provenance](RECORD_PROVENANCE.md) |
| StoryBuilder coordination | Destination ID `singularity-soldiers-archive` is registered; readiness remains unverified, canonical route is null, and no StoryBuilder-authored scene/revision has been accepted | [Story coordination](STORY_COORDINATION.md), [Pages experience declaration](PAGES_EXPERIENCE.md), [StoryBuilder #39](https://github.com/TrentBest/StoryBuilder/issues/39) |
| Soldiers Across Time / historical archive | Local six-era cinematic/timeline prototype with distinct illustrative silhouettes; historical source review and browser QA pending | [History exhibit](../history.html), [research brief](HISTORICAL_EXPERIENCE.md); real-world historical research kept separate from StoryBuilder canon |
| **3D Soldier Arrival cinematic** | Four synthetic 3D situations (muster, watch, sustainment, handover) are serialized as `visualize.browser-submission.v1` frames and rendered by the exact-pinned Visualize WebGPU backend; the browser consumes a Renderer-generated eight-horizon policy manifest to select scene detail. The host owns camera/timing; the four pinned Gestures procedures drive a position-only consumer-owned cuboid rig map (no rotation/root-world/Physics integration). This is a provider-backed WebGPU consumer proof, not the unfinished Renderer observer/frame/bucket batch API, not raWWar, Physics, or historical reconstruction. Pages build/deploy and CI validation passed for all four Visualize frames, four pinned Gestures procedures, position-only rig maps, and the Renderer policy artifact ([run 50569423511](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50569423511); latest development archive publication at `72b54c7094ea148eaf0015c024b8121d4917067b`, [run 52447504929](https://github.com/TrentBest/SingularitySoldiers/actions/runs/52447504929)); browser/device QA pending | [Arrival](../arrival.html), [consumer host](../assets/soldier-cinematic.js), [scene generator](../scripts/build_soldier_cinematic.py), [SingularitySoldiers #6](https://github.com/TrentBest/SingularitySoldiers/issues/6), [Visualize #61](https://github.com/TrentBest/TheSingularityWorkshop.Visualize/issues/61), [Renderer #29](https://github.com/TrentBest/TheSingularityWorkshop.Renderer/issues/29) |
| Kublai Yuan Host first-person reconstruction | Local 2D ray-cast canvas FPS prototype (not the spatial 3D target in StoryBuilder's proposed contract); directly reachable from the archive entrance and historical exhibit; three keyboard-focusable field notes open source-specific research links; closing a note restores focus to its originating Field Notes button or canvas landmark target; the machine-readable declaration and validator assert these behaviors; schematic camp and landmark projections; historical detail review, browser, and screen-reader QA pending | [Imperial Host](../imperial-host.html), [Pages experience](PAGES_EXPERIENCE.md), [research brief](HISTORICAL_EXPERIENCE.md); Kublai Khan's Southern Song campaign (1274–1276); Atwood's reported 100,000-man 1274 levy is explicitly scoped as a campaign figure, not an empire-wide census or “largest ever” claim |
| First-person Archive Outpost | Implemented prototype; browser review pending | [Outpost](../outpost.html), [Gallery](GALLERY.md); no live simulation or Renderer/Visualize integration |
| Searchable dossier archive | Implemented synthetic consumer projection with time-bounded relationship edges, fixture record lineage, service-event evidence, and a supersession example; selection remains synchronized with search/filter results | [Gallery](GALLERY.md), [UC-003 provenance use case](UML/UseCases/UC-003-Trace-Service-Event-Provenance.md); desktop/mobile browser and assistive-technology review pending |
| Training Barracks / marching module | Pinned offline evaluator-trace bridge implemented: Pages builds run the Gestures .NET 10 exporter at `ebf64fb3e4a19479f5b9eda83a017632fa9d8cc1`, validate `soldier.march` samples/tracks/source revision, and publish `data/gesture-motion-trace.v1.json`; browser interpolates evaluated local foot samples for eight CSS stand-ins. No live Gestures package/API adapter, articulated rig, multi-rig provider execution, authoritative formation/maneuver runtime, Physics, raWWar, or VR integration. Gestures upstream exporter/build/test and downstream Pages validation passed; browser/device review pending | [Training architecture](TRAINING_BARRACKS.md), [Gestures Motion Integration](GESTURES_MOTION_INTEGRATION.md), [Formation / Marching / Maneuver Composition](FORMATION_MARCHING_AND_MANEUVER_COMPOSITION.md), [Gestures provider architecture](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/PROVIDER_DRIVEN_CAPABILITY_ACQUISITION_AND_CREWING.md), [Gestures issue #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44); [pinned exporter source](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/tree/ebf64fb3e4a19479f5b9eda83a017632fa9d8cc1/tools/motion-trace-exporter) |
| Systems Atlas / Consumer Guide | Visitor-facing ownership map and composition guide implemented; source-checked only | [Systems Atlas](../integration.html), [Consumer Guide](../consumer-guide.html), [maintainer composition guide](CONSUMER_COMPOSITION.md); no live package/API integrations claimed |
| SURPS consumption | Reader integration preview only; canonical SURPS sourcebook schema/registry/consumer contract not yet verified | [Consumer handoff](SURPS_SOURCEBOOKS.md), [Reader preview](../sourcebooks.html), [SURPS issue #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19); local manuscript is exploratory input, not a registered book |
| The Next Shift historical game direction | Concept only; Vindolanda remains an unselected research candidate and the Roman episode template is non-playable; host and provider gates remain open | [Workshop Stack Review](WORKSHOP_STACK_REVIEW.md), [experience concept](EXPERIENCE_THE_NEXT_SHIFT.md), [Vindolanda dossier](ROMAN_CONTEXT_CANDIDATE_VINDOLANDA.md), [issue #4](https://github.com/TrentBest/SingularitySoldiers/issues/4) |
| Living Soldier Experience | Conceptual architecture direction only; no live raWWar adapter, soldier simulation, multi-scale runtime, or provider-backed scene path | [Living Soldier Experience](LIVING_SOLDIER_EXPERIENCE.md); design reference only, not an implementation claim |
| Automated site validation | Exact-head Archive Verification passed on `fbfa639d76b37db59e6d1609595dbb86ba5dddc6` | [Run 50450957285](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50450957285): current source, documentation, local links/assets, visitor-script syntax, and complete Pages payload validation passed; no deployment occurred |
| Sith Policy | Exact-head read-only policy report passed; expected branch mismatch warning remains | [Run 50450957251](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50450957251): observed refs are `development` + `main`, not `development` + `master`; no mutation performed |
| CiAi declarations | Implemented; validation pending | [Manifest](../.ciai/repository.json), [progress](../.ciai/progress.json), [integration boundary](CI_AI_INTEGRATION.md); ADP remains null/disabled |
| GitHub Pages | Continuous development preview configured; latest deployment confirmed | Commit `8fec0ea5bf375004ccc50cc894e37c75e9519404`: Archive Verification, Sith Policy, build, and pinned CiAi deployment handoff succeeded. This confirms workflow deployment, not independent browser/device acceptance |

## Evidence rules

**Verified** means built or run against a named commit with reproducible steps. **Source-checked** means inspected in source but not executed. **Fixture** means synthetic data used to test or demonstrate the interface. **Conceptual** means authored design, not an implementation claim. **Planned** means accepted next work, not yet present.

A workflow file existing is not proof that it passed. A successful site build is not proof that the page is deployed. A displayed dossier is not proof of live raWWar integration. A first-person browser scene is not proof of Renderer/Visualize integration.

## Immediate next steps

1. Complete desktop/mobile browser QA, keyboard-only and screen-reader review, reduced-motion checks, historical source review, and dossier relationship/provenance/event-correction review against the exact validated revision. The source-level Quiet Deck stage-focus behavior is documented in [Visitor Flow Audit](VISITOR_FLOW_AUDIT.md), but still requires runtime acceptance.
2. Review Soldiers Across Time and the Imperial Host in desktop/mobile browsers; validate historical claims, movement, collision, touch controls, landmark interaction, and reduced-motion behavior.
3. Review the outpost and Barracks in desktop and mobile browsers; verify movement, collision, terminal selection, marching cadence, facing calls, keyboard focus, and reduced-motion behavior.
4. Replace the pseudo-3D Yuan Host with the provider-backed spatial 3D consumer experience tracked in [issue #2](https://github.com/TrentBest/SingularitySoldiers/issues/2). Visualize now exposes a generic Experience scene-snapshot → browser-submission v1 export path in its development source; the Yuan Host consumer adapter still needs to map reviewed semantic landmarks to resolved geometry/material resources and ordered commands, then prove the result in a real browser/WebGPU session. Keep the person/team/unit/force design in [Living Soldier Experience](LIVING_SOLDIER_EXPERIENCE.md) conceptual until raWWar and provider contracts are source-backed.
5. Expand the pinned Gestures trace consumer from foot-height stepping to articulated hand/arm presentation and additional procedures; only add a live provider adapter after Gestures issue #44 supplies stable public types, lifecycle semantics, tests, and a minimal external consumer example.
5. Obtain the canonical SURPS sourcebook discovery/reader contract; keep sourcebook authorship and registration in SURPS, not this consumer repository.
6. Complete the first proposed StoryBuilder campaign record with two perspectives and a continuity ledger.
7. Define a source-derived raWWar soldier/event contract before building a live adapter.
8. Keep the bootstrap branch exception visible; do not mutate refs or enroll in ADP until ADP is operational and the owner explicitly authorizes enrollment.
9. Verify public Pages settings and complete the reviewed-artifact gate before the owner-authorized deployment.

## Coordination and operational follow-up

- StoryBuilder narrative hand-off: [issue #39](https://github.com/TrentBest/StoryBuilder/issues/39); the latest requests ask for a reusable historical narrative pattern and a proposed Lab-to-arrival scene. No StoryBuilder-authored response or accepted scene revision has been observed.
- raWWar authoritative soldier/event read contract: [issue #18](https://github.com/TrentBest/raWWar/issues/18)
- SURPS sourcebook schema/registry/reader contract: [issue #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19)
- Gestures motion-domain and soldier consumer slice: [Motion Domain](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/MOTION_DOMAIN_AND_DIVERGENT_RIGS.md), [Rabbit and Soldier Vertical Slices](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/RABBIT_AND_SOLDIER_CONSUMER_VERTICAL_SLICES.md), [consumer contract issue #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44)
- Actions startup / branch-policy exception: [issue #1](https://github.com/TrentBest/SingularitySoldiers/issues/1)
- Pages workflow: push-triggered on `development`; each push validates the site, checks every visitor script, inspects the complete staged payload, and invokes the pinned CiAi deployment handoff. Manual dispatch still requires exact `approved_revision`.
- Spatial 3D Yuan Host consumer milestone: [issue #2](https://github.com/TrentBest/SingularitySoldiers/issues/2); current pseudo-3D prototype remains the honest fallback until a provider-owned scene-submission contract is available.
- Living-system architecture: [Living Soldier Experience](LIVING_SOLDIER_EXPERIENCE.md) translates the Bunnies pattern into person/team/unit/force observation while preserving raWWar as operational authority.

## Latest observed repository state — 2026-12-19

- Active source branch: `development`; default branch remains `main`; observed refs are `development` + `main`, not the target `development` + `master`. No branch rename, deletion, creation, or default-branch change was performed.
- The latest fully checked documentation checkpoint before the living-soldier design addition was `ab9d2485ff53f78c780008c0a0bcdd0acf37b7dc`; exact-head Archive Verification [50445237668](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50445237668) and Sith Policy [50445237666](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50445237666) both passed. The new documentation commits require fresh exact-head checks.
- The new [Living Soldier Experience](LIVING_SOLDIER_EXPERIENCE.md) is an architecture direction only. It does not add a live raWWar adapter, soldier simulation, Renderer/Visualize integration, or a playable game.
- StoryBuilder destination ID `singularity-soldiers-archive` is registered, but readiness is unverified, `canonicalRoute` is null, and no StoryBuilder-authored response or accepted scene revision has been observed on issue #39.
- The Vindolanda Roman context remains a research candidate; the episode template is unselected and non-playable. Do not infer a player identity, unit, shift duration, duty sequence, or handover.
- CiAi reusable Pages deployment handoff is configured for every `development` push. ADP remains unenrolled (`adp: null`, `observerProfile: null`).
- No package publication or branch-policy mutation occurred. NuGet publication remains owner-controlled.

The next sequence is: complete the historical source review; obtain the raWWar read contract before any live soldier adapter; prove the WebPage and Visualize host/scene-ingestion seams with their owners; obtain an actual StoryBuilder-authored proposal; then complete artifact, browser/device/accessibility, and exact-head checks before requesting deployment approval.


## Continuation update — 2026-12-19

- Current verified source checkpoint: `58e138e720963cd24a23846ef274e5dd5fbc030d` on `development`.
- Corrected a malformed escaped-newline sequence in `assets/atlas.js`; the file now contains valid JavaScript source. The earlier CI syntax list omitted this visitor script, so Archive Verification now runs `node --check assets/atlas.js` as well.
- CI Pages-artifact inspection now requires `atlas.html`, `assets/atlas.css`, `assets/atlas.js`, the historical reconstruction catalog, the Next Shift episode template, and both versioned schemas in addition to the existing visitor pages/assets.
- Push-triggered Pages publication uses the pushed `GITHUB_SHA`; manual dispatch remains exact-SHA gated. Both paths check all visitor scripts and inspect the complete staged payload before the pinned CiAi handoff.
- Exact-head Archive Verification [50447446731](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50447446731) and Sith Policy [50447446761](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50447446761) passed. Branch refs remain `development` + `main`; no branch mutation occurred.
- Browser/device/screen-reader acceptance and StoryBuilder-authored scene acceptance remain outstanding. Pages has not been dispatched or deployed. ADP remains disabled; no NuGet publication occurred.


## Continuation update — Gestures motion integration — 2026-12-19

- Inspected Gestures `development`: [Motion Domain and Divergent Rigs](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/MOTION_DOMAIN_AND_DIVERGENT_RIGS.md), [Rabbit and Soldier Consumer Vertical Slices](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/RABBIT_AND_SOLDIER_CONSUMER_VERTICAL_SLICES.md), and [Spatial Affordance Evaluation](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/SPATIAL_AFFORDANCE_EVALUATION.md).
- Gestures documents the reusable motion domain across segmented, quadruped, humanoid, mechanism, vehicle, and population targets; its soldier vertical-slice plan names the existing rig-independent `soldier.tactical-advance` fixture and proposed procedure examples.
- Added [Gestures Motion Integration](GESTURES_MOTION_INTEGRATION.md) and reconciled the Barracks architecture, main architecture, consumer composition guide, README, documentation index, and capability ledger.
- The local Barracks remains a browser teaching prototype. No Gestures package/API adapter, live motion evaluation, MyVR input, raWWar state integration, Physics outcome, or Renderer/Visualize presentation is claimed.
- Posted a consumer-specific contract refinement to [Gestures issue #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44). The upstream latest comment confirms a small soldier procedure/phase example is next and no new public API/package contract is claimed yet.
- Formation/marching/maneuver composition, Training Barracks cross-link, and Gestures/StoryBuilder collaboration requests are now committed on `fbfa639d76b37db59e6d1609595dbb86ba5dddc6`. Exact-head Archive Verification [50450957285](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50450957285) and Sith Policy [50450957251](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50450957251) passed.
- Branches remain `development` + `main`; no branch mutation, NuGet publication, ADP enrollment, or Pages dispatch/deployment occurred.


## Continuation update — Soldier catalog, cadence, and sound composition — 2026-12-19

- Gestures `development` now documents and tests `SoldierGestureCatalog`: `soldier.tactical-advance`, `soldier.march`, `soldier.controlled-halt`, and `soldier.salute`. The march procedure includes alternating foot phases and reciprocal arm swing; tactical advance includes provider-defined weapon-support/control anchors; tests cover phase intent, return-to-rest, stable identity-seeded variation, and procedure identity. Source documentation: [Soldier Movement Gesture](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/SOLDIER_MOVEMENT_GESTURE.md).
- Reconciled [Gestures Motion Integration](GESTURES_MOTION_INTEGRATION.md), [Formation, Marching, and Maneuver Composition](FORMATION_MARCHING_AND_MANEUVER_COMPOSITION.md), and [Consumer Composition](CONSUMER_COMPOSITION.md) to distinguish the new tested single-rig catalog from the still-unimplemented provider-controlled multi-rig runtime. No guessed API, package version, adapter, or squad coordinator was added.
- Added a cadence/call/audio composition boundary: command timing, procedure phase timing, physical timing, and acoustic delivery are distinct. SingularitySFX is identified as the intended Workshop-owned sound domain for cadence, drums, trumpet calls, and spatial sound, but its currently discoverable README does not expose a usable consumer contract. No SFX dependency or playback is claimed; historical signal conventions remain source-gated and accessibility/silent-mode paths are required.
- StoryBuilder issue #39 has no authored scene response after the formation/maneuver handoff. Existing requests for the reusable historical journey pattern and the proposed Lab-to-arrival scene remain open; no scene IDs, revision, route, or canon acceptance have been invented.
- This update is documentation-only. The local Barracks remains a browser teaching prototype; no Gestures execution, SFX playback, raWWar integration, Physics outcome, Renderer/Visualize runtime, or hardware verification is claimed.
- Branches remain `development` + `main`; no branch mutation, package publication, ADP enrollment, or Pages deployment occurred. Exact-head CI results for this new revision are pending verification.


## Continuation update — current provider and CI evidence — 2026-12-19

- Gestures `development` head observed: `2ccb99b6be56f3531c0572b0d45162e5ab39b56f`. In addition to the four tested `SoldierGestureCatalog` procedures, source inspection confirms `GestureSequencePlayback` sequences single-rig sessions with host-time carryover and pause/resume/cancel; `GesturePhaseSynchronization` measures phase concentration from host-supplied stable-ID observations without creating clocks or coupling participants; and `MarchingCohesionProgression` tightens individual variation at completed-step boundaries while preserving a non-zero floor. These are not a multi-rig execution coordinator.
- Reconciled [Gestures Motion Integration](GESTURES_MOTION_INTEGRATION.md) and [Formation, Marching, and Maneuver Composition](FORMATION_MARCHING_AND_MANEUVER_COMPOSITION.md) to distinguish sequential single-rig playback, observational cohort phase metrics, and actual provider-controlled formation execution.
- A fresh source-tree inspection of [SingularitySFX](https://github.com/TrentBest/TheSingularityWorkshop.SingularitySFX/tree/master) at `b0870d8674ed75cd375fee95fb6f1c3e904d458c` found only a README, license, and two spectrum-analysis test files; no production source or consumer API is present in that snapshot. SFX remains an intended domain owner, not an available integration dependency.
- StoryBuilder issue #39 has no authored response after the formation/maneuver handoff; no scene/revision/beat IDs are accepted.
- Exact-head Archive Verification [50460837827](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50460837827) and Sith Policy [50460837831](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50460837831) both passed for `ee87b2a3466f33a366b228bea7fa26bb2a8e8282`. The subsequent documentation head `d6bd6289c19ec38f9efb1bdb5800a1734ee83fb3` also passed exact-head Archive Verification [50462944889](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50462944889): HTML/local-link/documentation validation, all visitor JavaScript syntax checks, and Pages artifact build/inspection succeeded; no deployment occurred.
- Branches remain `development` + `main`; no branch mutation, package publication, ADP enrollment, Pages dispatch, or deployment occurred.


## Continuation update — Barracks drill correctness — 2026-12-19

- Corrected the local marching lesson in `assets/barracks.js`: each cadence beat now accepts at most one in-window footfall attempt; a wrong foot consumes that beat; repeated taps cannot produce multiple successful steps from one pulse; and a beat with no attempt records one missed step.
- Footwork accuracy now uses successful steps and missed footwork beats only. Missed facing calls are tracked separately so a command-response failure is not silently folded into the footwork percentage.
- Issuing a facing call now changes the displayed command intent without changing the trainee's current facing. The facing indicator changes only after a correct response. An unanswered call is reported as missed rather than incorrectly described as completed.
- Pause and reset cancel the outstanding beat timeout, preventing a pre-pause beat callback from recording a miss after the lesson resumes.
- Updated `barracks.html` and `docs/TRAINING_BARRACKS.md` to describe the corrected command/response distinction and scoring behavior. This remains a local teaching simulation: no Gestures provider, raWWar order, Physics outcome, or qualification is claimed.
- Source commits: `c7b816f3ceddae7a616ffcc281ca1b4d0a8df6e7`, `dbb8c1a05440c206bae382cc4ff70e01e0a7ef24`, `0b57797f48b918e8a28c526c9c884c5af30f93bf`, `8c4029ed1ed957156135879eb3059d941c137160`. Exact-head Archive Verification and Sith Policy checks are pending for the resulting branch head.
- StoryBuilder issue #39 still has no authored scene/revision proposal after the formation/maneuver and Next Shift handoffs. No scene IDs, route, or acceptance are fabricated. Pages deployment remains owner-authorized but not dispatched; the available GitHub actions do not expose workflow dispatch. No branch mutation, NuGet publication, or ADP enrollment occurred.


## Continuation update — Barracks regression guards — 2026-12-19

- Extended `scripts/validate_site.py` so the Archive Verification gate checks for the one-attempt-per-beat guard, beat-timeout cleanup, separate facing-miss tracking, distinct commanded/responded orientation labels, and the footwork-only accuracy denominator.
- Reconciled the Barracks reset instruction with the implemented command/response distinction. The training guide and visitor copy now describe the same behavior as the controller.
- The changes are committed directly to `development`; no feature branch was created. Exact-head Archive Verification and Sith Policy are expected from the push and must pass before this revision is treated as validated.

## Continuation update — historical contract schema enforcement — 2026-12-19

- Archive Verification now installs a pinned jsonschema validator and validates the historical reconstruction profile schema, every catalog profile, the reconstruction catalog envelope, and the Next Shift episode template against JSON Schema 2020-12.
- Existing cross-reference checks remain in place for profile IDs, claim IDs, source IDs, chapter identity/order, StoryBuilder acceptance metadata, and playability gates; schema validation supplements rather than replaces those domain invariants.
- The Next Shift template remains intentionally unselected and non-playable. This change strengthens the contract gate without inventing a Roman context or relaxing any historical, provider, narrative, or accessibility requirement.
- Exact-head Archive Verification [run 50536072034](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50536072034) and Sith Policy [run 50536072012](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50536072012) both passed on `5239c2078939ea94feadcfeab5d5cc72151674d7`. The Archive Verification run installed the pinned validator, passed the full site/schema checks, passed all visitor-script syntax checks, and built/inspected the Pages artifact without deployment. The next documentation-only ledger update requires its own exact-head check.


## Continuation update — continuous development preview and portable Experience handoff — 2026-12-19

- The owner explicitly authorized frequent GitHub Pages publication from `development` so the live prototype can be inspected while it evolves. The Pages workflow now runs on every push to `development`; manual dispatch remains available and exact-SHA gated. No NuGet release, `master` mutation, or ADP enrollment is included.
- Workflow change committed as `30c2efc8f3572f81646ddc27786f57234384d89d`. The first push-triggered Publish Soldier Archive attempt failed during action preparation because the `actions/setup-node` full SHA was mistyped; the runner log explicitly reported `Unable to resolve action`. The pin is corrected to the verified v4.4.0 SHA in commit `a44887a6e60990b0ccb8e30fe248454a0d860f06`. The Pages payload inspection was also tightened to require `outpost.css` and `barracks.css`. Exact-head Actions runs are pending/queued; deployment is not reported as successful until the reusable CiAi deploy job reports success.
- Added [Development Preview and Multi-Host Experience](DEVELOPMENT_PREVIEW.md) and indexed it. The document distinguishes canonical portable Experience ownership from host-specific manifestation and preserves the static Pages preview during migration.
- Reused existing host work rather than creating parallel designs: AnyApp #65/#72, WebApp #14, MyVR #27/#42, ServerApp #5/#29, and FSM_API.ConsoleApp #3.
- Opened [Experiences #84](https://github.com/TrentBest/TheSingularityWorkshop.Experiences/issues/84) for the canonical SingularitySoldiers portable Experience definition and [SingularitySoldiers #5](https://github.com/TrentBest/SingularitySoldiers/issues/5) for this repository's consumer integration. The existing StoryBuilder destination declaration is not being misrepresented as the canonical portable Experience manifest.
- Updated README and documentation index to reflect the continuous preview and shared-host direction. Current work remains consumer-side; no live raWWar soldier feed, StoryBuilder-authored scene, spatial 3D provider integration, or SURPS reader contract is claimed.


## Continuation update — Pages action-pin repair and upstream identity sequencing — 2026-12-19

- Runner logs identified the exact publication blocker: the Pages workflow referenced a nonexistent `actions/setup-node` commit SHA. Corrected to the verified v4.4.0 SHA in `a44887a6e60990b0ccb8e30fe248454a0d860f06`.
- Tightened the Pages payload inspection in `9f45288d39797080833489fb89633d516d69e9b1` to require `assets/outpost.css` and `assets/barracks.css`, matching the full Archive Verification artifact list.
- The resulting exact-head runs are queued; no successful Pages deployment has yet been observed.
- Inspected Experiences' current manifest schema and composition model. Manifest v1 already carries canonical artifact ontology/version/SHA-256 roots and semantic requirements, but the complete Experience immutable identity/hash boundary remains open in Experiences #74; repository-byte/FSM_COS binding remains in #55. Added explicit sequencing notes to Experiences #84 and SingularitySoldiers #5 and coordinated with FSM_COS #51. Do not invent an Experience ID, artifact hash, or local duplicate manifest.
- NuGet remains frozen; no package release, `master` mutation, branch deletion, or ADP enrollment occurred.


## Living formation preview slice — 2026-12-19

The Barracks preview now contains an eight-actor, two-rank formation that marches on the drill's shared beat. Starting the lesson animates the cohort; cadence and facing calls are delivered in an on-stage text callout; pause/reset return the squad to standing by. Reduced-motion preferences suppress articulation animation without hiding command state.

This is a deliberately modest first visual proof: lightweight CSS stand-ins, not rigged soldier models or the Workshop spatial renderer. It does not claim Gestures runtime execution, raWWar operational orders, Physics movement outcomes, Renderer/Visualize integration, or SingularitySFX playback. The existing spatial 3D provider milestone remains issue #2; this slice gives that work a concrete moving formation behavior to replace/host, rather than introducing a parallel renderer.

Next integration seam: preserve the shared cadence/call event vocabulary while replacing stand-ins with a supported Workshop rig/scene submission path; route audio through SingularitySFX only after its production consumer API is available.


## Gestures-backed soldier motion correction — 2026-12-19

The owner clarified that the reusable marching motion already belongs to the Workshop Gestures domain. The authoritative existing consumer vocabulary is [TheSingularityWorkshop.Gestures `docs/SOLDIER_MOVEMENT_GESTURE.md`](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/SOLDIER_MOVEMENT_GESTURE.md): `soldier.march` (alternating foot phases and reciprocal arm swing), `soldier.controlled-halt`, `soldier.tactical-advance`, and `soldier.salute`. Its deterministic CPU evaluator returns named local transforms; concrete rig mapping remains consumer/adapter-owned. [Marching Orders and Cohort Scale](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/MARCHING_ORDERS_AND_COHORT_SCALE.md) explicitly leaves formation membership, orders, command propagation, and readiness with the consumer/command domain.

The eight-actor CSS figures added to the Barracks are therefore only a temporary visual placeholder and **not** a second soldier motion implementation. The next implementation must consume the actual Gestures catalog/evaluator output through the supported .NET 10 consumer path, map the named transforms to a concrete soldier rig, and preserve per-soldier identity/variation while coordinating the cohort's procedure phase. The browser Pages surface must not claim that it runs the C# evaluator until a supported host/runtime bridge exists.

Cross-repository coordination was added to [Gestures #30](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/30) and this repository's [spatial experience milestone #2](https://github.com/TrentBest/SingularitySoldiers/issues/2). No duplicate marching model or third-party renderer is being introduced. Gestures supplies requested motion; the consumer owns formation/orders; Physics owns achieved movement/contact; Renderer/Visualize own manifestation; SingularitySFX is the intended future sound owner once a supported consumer contract is available.


## Gestures trace bridge checkpoint — 2026-12-19

- Upstream source revision: `TrentBest/TheSingularityWorkshop.Gestures@ebf64fb3e4a19479f5b9eda83a017632fa9d8cc1`.
- Exporter source commit: `f389b7e7ae501dee5170ef4b60cb150fe6ac41b7`; documentation commit: `ebf64fb3e4a19479f5b9eda83a017632fa9d8cc1`.
- Upstream exact-head build/test run [50564383287](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/actions/runs/50564383287) and Sith Policy run [50564382924](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/actions/runs/50564382924) passed.
- Downstream Pages workflow now generates and validates `data/gesture-motion-trace.v1.json` before site staging. The source revision is pinned deliberately; updating it requires an explicit reviewed source SHA change.
- The current consumer uses the evaluated local foot-height tracks for CSS stand-in stepping. Hand tracks are included and validated but not yet visibly articulated. This is offline generated data, not live runtime integration or physical movement.


## Experience Constellation portfolio — 2026-12-19

- Added a data-driven proposal catalog with 13 distinct concepts across six era families: ancient, medieval/early modern, sail/industrial, modern, near-future, and far-future science fiction.
- Each proposal carries its own player fantasy, role, repeatable loop, meaningful decisions, replay hooks, session target, readiness, accessibility path, and host targets.
- All 13 remain `concept`. The catalog uses local planning IDs only and is not a canonical Experiences manifest. Historical proposals remain research-gated; fictional/science-fiction proposals are explicitly labeled.
- The visitor portal `experiences.html` now renders from `data/experience-portfolio.v1.json` through `assets/experiences.js`. JSON Schema 2020-12 and site validation enforce unique proposal/family IDs, known era families, valid concept status, and local brief references.
- The Pages staging builder now includes `experiences.html`; Archive Verification and Pages payload inspection include the portfolio data, schema, and renderer script.
- Exact-head CI and Pages deployment evidence for this increment is pending. This does not establish browser/device acceptance or a canonical portable Experience runtime.


## Experience Constellation expansion — 2026-12-20

- Expanded the data-driven portfolio from 13 to 31 proposals across six families, adding ancient administration/survey, medieval harbor/stewardship/travel, industrial dockyard/telegraph/workplace, World War I/II support and archive, Cold War civilian information, modern support/evacuation, near-future network/autonomy, and far-future habitat/expedition concepts.
- Historical proposals remain unselected and research-gated. Educational support proposals require expert review and are not medical or operational instruction. Fictional proposals remain explicitly labeled.
- Distinct loops emphasize records, logistics, communication, stewardship, maintenance, care, mediation, and accountable autonomy—not a reskinned combat loop. All entries remain concepts and use local planning IDs only.

## Publication and portable Experience checkpoint — 2026-12-20

- The 31-concept Experience Constellation is published from `development` commit [`678f48027dd1cedeeaa41f928f902ef4edf13d0f`](https://github.com/TrentBest/SingularitySoldiers/commit/678f48027dd1cedeeaa41f928f902ef4edf13d0f): [open the portfolio](https://trentbest.github.io/SingularitySoldiers/experiences.html).
- Exact-head Archive Verification #618 ([50602269606](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50602269606)), Sith Policy #616 ([50602269576](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50602269576)), and Publish Soldier Archive #95 ([50602269845](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50602269845)) all completed successfully. The Pages run completed the build and CiAi reusable deployment handoff.
- The portfolio remains a planning catalogue: all entries are concepts, local proposal IDs are not canonical Experience identities, and publication does not imply a playable host runtime.
- Canonical authoring remains coordinated in [Experiences #84](https://github.com/TrentBest/TheSingularityWorkshop.Experiences/issues/84); the consumer remains tracked in [SingularitySoldiers #5](https://github.com/TrentBest/SingularitySoldiers/issues/5). Experiences #74 still owns the immutable Experience publication identity/canonical-byte boundary; Experiences #55 owns the verified-byte and FSM_COS binding handoff. Do not create a local manifest copy or guess IDs/digests.
- Existing candidate briefs are ready for upstream selection: fictional **Orbital Rescue** and source-gated historical **The Next Shift**. Historical and educational claims retain their review gates.
- NuGet remains frozen. No `master` mutation, branch administration, or package publication occurred. The repository still has the known `development` + bootstrap `main` discrepancy; it is reported, not changed.


## Quiet Deck prototype publication checkpoint — 2026-12-20

- `development` now exposes **The Quiet Deck**, a deterministic, fictional six-stage habitat-rescue coordination prototype at `orbital-rescue.html`. It uses synthetic reports and local decision state; it is not real spacecraft guidance, live telemetry, an authoritative simulation, or a canonical portable Experiences artifact.
- Found and corrected a Pages packaging gap: the portfolio linked to the prototype, but the explicit staging allowlist omitted it. Added `orbital-rescue.html` to `scripts/build_site.py`, Archive Verification's staged-file assertions, and the Pages workflow's final payload assertions.
- Fix commits: `6df61cac7498a1a291087e9f5c70ecafdc680f5a`, `ee027efde0c6526461a204c38a34d9a60ec3c0fb`, and `dc1fa131946c014fe484f7b497fe2aa636f8c639`. Exact-head Archive Verification, Sith Policy, and Pages publication runs are pending/in progress; deployment must not be claimed until the final deploy job succeeds.
- The prototype remains a static browser proof. No shared AnyApp/WebApp/MyVR host execution, Experience identity, artifact digest, or cross-host composition is claimed. Experiences #74/#55 remain the upstream contract gates; local consumer tracking remains #5.
- NuGet remains frozen; no `master` mutation, branch administration, or package publication.


## Quiet Deck evidence-led debrief — 2026-12-20

- Added a decision debrief to the final stage of the fictional Quiet Deck prototype. It reports the player's selected uncertainty label, the two priorities and specialist coverage, the crew check-in update and remaining unknown, and the route rationale/status.
- The debrief is descriptive rather than a fabricated score: it makes the scenario's evidence and unresolved items visible without pretending there is one universally correct operational answer.
- Source change: [4f9bbfac70c3398cb87ea521a6e2104cfb40bf53](https://github.com/TrentBest/SingularitySoldiers/commit/4f9bbfac70c3398cb87ea521a6e2104cfb40bf53). Exact-head Archive Verification, Sith Policy, and Pages deployment evidence is pending.
- Still a deterministic, fictional browser prototype; no live telemetry, spacecraft procedure, authoritative simulation, canonical Experiences artifact, or shared AnyApp/WebApp/MyVR runtime is claimed. NuGet remains frozen; no `master` mutation or branch administration.


## Quiet Deck alternate-run comparison — 2026-12-20

- Added an in-session replay loop to **The Quiet Deck**. After recording a transparent handover, the visitor can replay the six-stage scenario with different decisions without reloading the page.
- Completed runs are retained in the current page session and summarized side by side at the next debrief: uncertainty label, selected priorities, route decision, and the remaining unresolved crew/panel facts. The comparison is descriptive, not a score or claim that one choice is universally correct. Reloading the page intentionally starts a fresh session.
- Source change: [f2bf23ed7c6d59f400f8d2932d00d3c8658562a5](https://github.com/TrentBest/SingularitySoldiers/commit/f2bf23ed7c6d59f400f8d2932d00d3c8658562a5). Exact-head validation and Pages deployment are pending; no browser acceptance is claimed.
- The prototype remains fictional and local. It does not provide real spacecraft procedures, live telemetry, authoritative simulation, canonical Experiences identity, or shared AnyApp/WebApp/MyVR host execution. NuGet remains frozen; no master mutation or branch administration.


## Quiet Deck replay and interaction checkpoint — 2026-12-21

- `development` head [`708c45c57879b6641589d7864750889ad18b5564`](https://github.com/TrentBest/SingularitySoldiers/commit/708c45c57879b6641589d7864750889ad18b5564) includes the alternate-run comparison increment and a follow-up interaction fix: specialist assignment now updates coverage/confirmation in place so changing a select does not replace the focused control.
- Exact-head Archive Verification [50728857666](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50728857666), Sith Policy [50728857718](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50728857718), and Publish Soldier Archive [50728857933](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50728857933) all succeeded. The Pages run completed its build/staging and pinned CiAi deployment handoff.
- [The Quiet Deck prototype](https://trentbest.github.io/SingularitySoldiers/orbital-rescue.html) remains a deterministic, fictional, local browser experience. Workflow deployment is verified; independent browser/device/screen-reader acceptance is not claimed.
- Canonical multi-host authoring remains owned by [Experiences #84](https://github.com/TrentBest/TheSingularityWorkshop.Experiences/issues/84), with consumer integration in [SingularitySoldiers #5](https://github.com/TrentBest/SingularitySoldiers/issues/5). Experiences #74/#55 remain the immutable identity and Repository/FSM_COS binding contracts. No local manifest, Experience identity, digest, host slot, or repository handle is invented.
- NuGet remains frozen. No `master` mutation, branch administration, or package publication occurred. The known `development` + bootstrap `main` discrepancy remains unchanged.

## Arrival rig-mapping checkpoint — 2026-12-24

- Arrival's consumer-owned cuboid rig now derives limb orientation and segment length from the pinned Gestures endpoint positions. Arms align shoulder-to-hand; legs align hip-to-foot. This is a visual mapping over requested local pose samples, not a second gait evaluator or Physics result.
- The Visualize provider pin remains `8aa0f83c78fbdc9e03df7de69c8e2e1704e79c6e`; the Gestures evaluator/trace pin remains `ebf64fb3e4a19479f5b9eda83a017632fa9d8cc1`. Current catalog rotations/scales are identity, so provider rotation/scale channels remain unused. No root/world integration, collision, contact, or physical locomotion is claimed.
- Updated `arrival.html`, `assets/soldier-cinematic.js`, `scripts/build_soldier_cinematic.py`, and `scripts/validate_site.py` to implement, disclose, and guard the mapping.
- Archive Verification passed on the intermediate `1aad1cb` head; final exact-head policy, archive, and Pages workflow results are pending. Do not infer deployment from an earlier run.
- This does not satisfy the remaining real-device/browser acceptance in issue #6 or the canonical portable Experience consumer acceptance in issue #5. Experiences #74/#55/#84 remain upstream dependencies.
- NuGet remains frozen; no `master` mutation or branch administration. The bootstrap `main` exception remains unchanged.


## Arrival rig-mapping publication confirmation — 2026-12-26

- Published source revision: `db9aac85d7859632c3c9144d462558b99ba76816` on `development`.
- Publish Soldier Archive [run 51702177646](https://github.com/TrentBest/SingularitySoldiers/actions/runs/51702177646) succeeded. Archive build job `159826479279` validated pinned Gestures/Visualize inputs, Renderer policy artifact, Visualize browser decoder scenes, visitor-script syntax, and the complete staged Pages payload; CiAi deployment job `159826795616` succeeded.
- [Arrival preview](https://trentbest.github.io/SingularitySoldiers/arrival.html) now contains the endpoint-derived consumer rig mapping. Arms and legs align to Gestures shoulder/hand and hip/foot endpoint pairs; this remains a visual mapping of requested local poses, not physical skeleton or Physics-backed locomotion.
- Real browser/device WebGPU acceptance and keyboard/screen-reader review remain unverified. CI proves build/decoder validation and deployment, not a visitor's GPU session.
- No NuGet publication, `master` mutation, branch administration, or portable Experience identity/schema invention occurred.


## Visitor-flow audit publication — 2026-12-30

- Commit [8fec0ea5bf375004ccc50cc894e37c75e9519404](https://github.com/TrentBest/SingularitySoldiers/commit/8fec0ea5bf375004ccc50cc894e37c75e9519404) updates `docs/VISITOR_FLOW_AUDIT.md` with the Quiet Deck visitor route, replay/return paths, and source-level keyboard focus behavior.
- Exact-head Archive Verification [run 52645688111](https://github.com/TrentBest/SingularitySoldiers/actions/runs/52645688111), Sith Policy [run 52645688108](https://github.com/TrentBest/SingularitySoldiers/actions/runs/52645688108), and Publish Soldier Archive [run 52645688625](https://github.com/TrentBest/SingularitySoldiers/actions/runs/52645688625) succeeded. The publish run's build job `162918252548` and CiAi Pages deployment handoff job `162918572551` both completed successfully.
- The Quiet Deck remains a deterministic fictional scenario; its source-level focus behavior is not a claim of screen-reader compatibility. Desktop/mobile browser, keyboard-only, and assistive-technology acceptance remain open.
- The Pages preview continues to publish from `development`. The bootstrap branch discrepancy remains reported and unmodified; no NuGet publication, `master` mutation, branch administration, or ADP enrollment occurred.
