# SingularitySoldiers Pages Experience Declaration

**Status: implemented prototype / StoryBuilder destination ID registered; declaration acceptance and publication readiness pending.** The companion [machine-readable declaration draft](../experience.declaration.json) records the registered destinationId; sourceRevision remains null until StoryBuilder accepts and freezes a reviewed source revision.  
**Shared contract:** StoryBuilder's [proposed Cinematic Pages Experience Contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/CINEMATIC_PAGES_EXPERIENCE_CONTRACT.md); destination identity `singularity-soldiers-archive` is registered; declaration/schema acceptance and canonical route remain pending.

## Purpose

Introduce SingularitySoldiers as a soldier-domain consumer/integration archive, then let visitors explore historically grounded soldier eras and a first-person Yuan campaign reconstruction. This destination demonstrates the consumer's own presentation and teaching responsibilities. Its root Arrival is a bounded Visualize WebGPU consumer using a Renderer-generated policy artifact; it does not claim live raWWar, SURPS, StoryBuilder-authored canon, the Renderer observer/frame/bucket batch handoff, GUI, Physics, Gestures rig execution, or CreatorNetwork integration.

## Provider-backed 3D soldier arrival — development vertical slice

The root URL and explicit [Arrival](../arrival.html) route now open directly into the cinematic. The former personnel index is preserved at [archive.html](../archive.html). It presents four explicitly synthetic soldier situations: muster, observation/watch, sustainment, and handover. Each scene is generated as an immutable `visualize.browser-submission.v1` snapshot with stable entity/part IDs, a named right-handed metre coordinate frame, indexed geometry, material resources, world transforms, and observer matrices. The page imports the Visualize parser and WebGPU backend from the exact pinned provider revision `8aa0f83c78fbdc9e03df7de69c8e2e1704e79c6e`; it does not copy or fork renderer/backend code. The host owns canvas/device acquisition, camera motion, cinematic timing, accessibility, and scene transitions. The four situations also select the pinned Gestures procedures `soldier.march`, `soldier.controlled-halt`, `soldier.tactical-advance`, and `soldier.salute`. A consumer-owned, position-only box-rig map interpolates the named local transforms and updates the matching Visualize part transforms. It subtracts the provider's local root pose and does not apply root/world displacement, rotations, scale channels, collision, or physical contact; this is a presentation adapter, not a complete articulated rig or Physics result.

A Renderer-generated policy manifest is taken from that same reviewed Visualize source revision. The visitor host looks up the nearest deterministic selection probe and maps the returned representation class to the scene's detail groups. This is a consumer of a generated Renderer policy artifact, not execution of Renderer inside the browser and not the still-unpublished atomic observer/frame/bucket envelope tracked by Renderer #29. Visualize v1 currently supports ordered indexed non-instanced commands; this first scene intentionally stays inside that subset. No physical-GPU benchmark, live raWWar state, Physics movement, Gestures rig, historical reconstruction, or StoryBuilder-authored canon is claimed. The page falls back to direct archive links when WebGPU or the pinned provider modules are unavailable.

The four situations are visual teaching prompts, not factual reconstructions of a particular unit, date, conflict, camp, or duty roster. They must remain labeled synthetic until a source-reviewed episode or StoryBuilder-authored scene is accepted.

## Shared cinematic grammar

The current StoryBuilder proposal recommends a repository-specific 20–45 second opening with five beats: **Arrival → Purpose → Composition → Proof → Handoff**. This supersedes the earlier local Threshold/Reveal/Demonstration/Identity/Invitation labels. SingularitySoldiers maps its silent 27.5-second sequence (five 5.5-second intervals when motion is permitted) as follows:

1. **Arrival:** the ancient-world establishing image identifies the Service Archive and places the soldier's record across human time.
2. **Purpose:** the classical-era beat explains why the archive studies people, institutions, capabilities, and consequences rather than uniforms alone.
3. **Composition:** the medieval-era beat shows how campaigns depend on interacting capabilities and states that historical research, fictional canon, and operational simulation remain distinct.
4. **Proof:** the powder-to-industry transition introduces six source-linked case studies; illustrative silhouettes are not treated as historical evidence.
5. **Handoff:** the contemporary-era beat invites visitors to inspect the archive and enter the Yuan Host field reconstruction.

This is a local implementation mapping to StoryBuilder's proposed contract, not evidence of contract acceptance, source-revision approval, or publication readiness. Six distinct era silhouettes appear together; the active figure changes with the sequence. They are illustrative silhouettes, not uniform or equipment references. The archive then presents six source-linked case studies: Neo-Assyrian siege infantry, a first-century Roman legionary, a Yuan campaign participant, Turkman-style armored cavalry, British infantry in 1914, and a 2014 British Army equipment comparison.

The opening keeps **Skip / Explore now**, a manual next-beat control, pause/resume, and a replay control available throughout. It advances automatically only when the visitor has not requested reduced motion. There is no audible playback or forced full-screen/pointer lock.

## Destination declaration mapping

| Shared contract field | SingularitySoldiers implementation |
|---|---|
| destinationId | `singularity-soldiers-archive` — assigned and present in StoryBuilder's destination register. |
| repository | TrentBest/SingularitySoldiers |
| sourceRevision | `null` until StoryBuilder completes declaration/schema acceptance and an owner-reviewed exact source SHA is accepted and frozen. Destination identity registration alone does not freeze source content. |
| purpose | Soldier-domain consumer/integration archive and historical teaching experience. |
| ownership | SingularitySoldiers owns visitor presentation, historical research display, source notes, local training/consumer examples, and adapter boundaries. Upstream packages retain their domains. |
| beats | Arrival → Purpose → Composition → Proof → Handoff; captions are in history.html and assets/history.js. |
| proof | Source-checked local Pages prototypes, synthetic archive fixtures, historical references, and explicit reconstruction caveats. No live package integration is claimed. |
| interactionMode | first-person for Kublai's Yuan Host exhibit; the archive itself is browse/scroll. |
| controls | Cinematic: next, skip, replay. Field exhibit: WASD/arrows, click highlighted landmarks, or use the persistent keyboard-focusable Field Notes buttons for direct inspection; Escape closes a note and restores focus to its originating Field Notes button or canvas landmark target, or pauses when no note is open; on-screen touch controls. Each field note opens its supporting research source in a separate tab. |
| audio | Silent; no media dependency. |
| accessibility | Skip/replay, reduced-motion fallback, keyboard controls, visible control hints, mobile touch controls, no required audio. Desktop/mobile browser QA remains pending. |
| handoffs | Personnel archive, Systems Atlas, Consumer Guide, historical source notes, and Kublai's Yuan Host field reconstruction. |

## Spatial baseline and implementation boundary

StoryBuilder's proposed target is a navigable spatial 3D environment, with FPS movement where it adds learning value. The current Yuan Host is an interim **2D ray-cast canvas / pseudo-3D first-person prototype**. It is not a spatial 3D scene, and it does not yet consume the provider scene-submission path. This repository will not duplicate those rendering domains: the 3D upgrade must use source-backed contracts and runtime paths owned by the appropriate provider/host repositories. Visualize development now provides a generic Experience scene-snapshot → browser-submission v1 path: an Experience adapter maps stable scene/entity identities and resolved resources into `VisualizerSceneSnapshot` / `VisualizerSceneObject`; Visualize creates the observer-specific frame, exports provenance-stamped ordered commands, and the browser parser/runtime validates and submits the immutable envelope. The provider added an Experience-shaped export/fail-closed test and [browser runtime contract](https://github.com/TrentBest/TheSingularityWorkshop.Visualize/blob/development/docs/BROWSER_LIVE_FRAME_HOST_V1.md) at revision `5e8a5e9ceffb95d17b12342aa5f43320a12b4343`; its [Build and test run](https://github.com/TrentBest/TheSingularityWorkshop.Visualize/actions/runs/52447401023) passed. This closes the previously described generic ingestion-bridge gap, not the Yuan Host consumer integration. The remaining work is to map reviewed semantic landmarks to provider-resolved geometry/material resources and ordered commands, connect the authoritative host observer, and verify the resulting scene in a real browser/WebGPU session. The provider bridge does not supply camp geometry, historical evidence, FPS locomotion, collision, or GUI interaction. The provider-backed spatial 3D consumer milestone remains tracked in [SingularitySoldiers issue #2](https://github.com/TrentBest/SingularitySoldiers/issues/2).

## Evidence and historical integrity

The field reconstruction uses the opening phase of Kublai Khan's Southern Song conquest (1274–1276; completed in 1279) as its first research window. Christopher P. Atwood reports a 100,000-man levy in 1274; the exhibit identifies this as a source-attributed campaign figure, not an empire-wide census or a proof of the largest army ever assembled. The page distinguishes historical context from schematic visual reconstruction.

The historical source list and uncertainty policy live in [Historical Experience](HISTORICAL_EXPERIENCE.md). StoryBuilder owns fictional canon, authored scene/beat identity, scene grammar, and narrative continuity; SingularitySoldiers owns real-world historical research and must not use fictional canon as historical evidence. StoryBuilder now publishes the read-only `storybuilder.authored-scene-beat.v1` manifest contract ([contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/AUTHORED_SCENE_BEAT_CONTRACT.md), [schema](https://github.com/TrentBest/StoryBuilder/blob/development/contracts/authored-scene-beat.v1.schema.json)). It is authored narrative input, not a renderer scene graph or geometry format. No StoryBuilder-authored fictional scene is currently mapped into this real-world historical exhibit; any future framing beat must be explicitly fictional, pinned to an exact exported revision, and kept separate from historical claims.

## Registration blockers

- StoryBuilder has assigned and registered `singularity-soldiers-archive`; the current register still marks readiness `unverified` and `canonicalRoute: null`. Declaration/schema acceptance and source-revision freeze remain pending.
- The exact source revision must be frozen and registered only after the prototype is reviewed.
- Desktop/mobile browser QA, reduced-motion interaction review, and historical source review remain outstanding. The field exhibit now provides direct-access landmark buttons, source-specific links, and source-level focus restoration when a note closes. Keyboard and screen-reader behavior still require browser acceptance.
- Exact-head Archive Verification passed on `1e2554ad1075caebc4ea0624233b947a848b75c5` (run [49043490127](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49043490127)): the validator, JavaScript syntax checks, and Pages staging inspection all passed. This does not replace desktop/mobile browser QA or screen-reader review.
- After the keyboard-focus and StoryBuilder grammar reconciliation, exact-head Archive Verification [49073294144](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073294144) passed on [37821bd](https://github.com/TrentBest/SingularitySoldiers/commit/37821bdc4c6c225247dca2f65e7a21826efa0bf1); Sith Policy [49073294150](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073294150) completed with a deviation warning because the branch inventory remains development + main rather than development + master. The checks validate source structure, JS syntax, and Pages staging; they do not replace browser/mobile/screen-reader QA.
- The subsequent declaration/documentation checkpoint [3dac480](https://github.com/TrentBest/SingularitySoldiers/commit/3dac4808dac1c3c0e722d9bf8a8ea6edb4092441) passed exact-head Archive Verification [49073359388](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073359388) and Sith Policy [49073359381](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073359381) completed with the same branch-policy deviation warning.
- The repository owner has authorized a first Pages deployment once the readiness gates are satisfied. No dispatch or deployment has occurred; browser/accessibility QA, historical source review, and StoryBuilder declaration acceptance and source-revision freeze remain open.

See [StoryBuilder issue #39](https://github.com/TrentBest/StoryBuilder/issues/39) for coordination. The source is on development. The owner has authorized a future Pages deployment after review; no release, deployment, or branch mutation is claimed. The destination ID is registered, but no canonical route or published destination is claimed.

- The subsequent documentation-only checkpoint [cb88530](https://github.com/TrentBest/SingularitySoldiers/commit/cb8853087452f289c1519a133bba8760ffc2e725) passed exact-head Archive Verification [49073449366](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073449366). Sith Policy [49073449359](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49073449359) ran successfully but reported the expected development + main branch-set deviation; the permanent target remains development + master.


## Latest exact-head evidence — 2026-12-14 UTC

The current source [\`22c1fd98f83983c9e6f7f9df4b6c80283664fac4\`](https://github.com/TrentBest/SingularitySoldiers/commit/22c1fd98f83983c9e6f7f9df4b6c80283664fac4) passed exact-head Archive Verification [#384](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49183559419), including static archive/documentation validation, JavaScript syntax checks, and Pages artifact staging/inspection without deployment. Sith Policy [#382](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49183559406) completed successfully as a read-only report and still identifies the `development` + `main` branch deviation. StoryBuilder's existing destination and roster evidence now point to this candidate. Readiness remains unverified; the canonical route remains null; sourceRevision remains unfrozen. Browser/device/screen-reader acceptance, historical source review, and provider-backed spatial 3D remain open. No Pages deployment occurred.


## Latest exact-head evidence — 2026-12-14 UTC

Source [\`3f00348c2734df0fa7ef19da465a78bb78767895\`](https://github.com/TrentBest/SingularitySoldiers/commit/3f00348c2734df0fa7ef19da465a78bb78767895) passed exact-head Archive Verification [#49209257891](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49209257891) and Sith Policy [#49209257903](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49209257903). The static validator, JavaScript syntax checks, and Pages artifact staging/inspection passed. Sith Policy is a read-only report and still identifies the `development` + `main` deviation. StoryBuilder's evidence candidate was refreshed to this source SHA. Readiness remains unverified; canonical route remains null; sourceRevision remains unfrozen. Browser/device/screen-reader acceptance, historical source review, and provider-backed spatial 3D remain open. No deployment occurred.


## Historical Observatory visitor handoff

The visitor journey now includes the [Human Military History Observatory](../atlas.html) as the primary entry to the historical domain. The page presents eleven research lenses and loads the versioned reconstruction catalog, exposing claim-level sources, learning objectives, uncertainty, and reconstruction limits. The catalog currently contains one source-checked Yuan Southern Song campaign profile; this is not comprehensive global coverage. The catalog and profile schema are staged with the Pages artifact. The atlas is source-implemented, but desktop/mobile browser, keyboard, and screen-reader acceptance remain outstanding. This is a SingularitySoldiers historical research interface, not a StoryBuilder-authored fictional scene or a live raWWar/Renderer/Visualize integration.
