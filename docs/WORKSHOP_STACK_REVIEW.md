# Workshop Stack Review — SingularitySoldiers Experience

**Status:** Source-checked architecture review, 2026-12-18. This is not an implementation claim, an integration approval, or a Pages deployment request.

## Why this review exists

The Next Shift is a product direction, not permission to build a conventional browser game. The implementation must emerge from the Workshop's actual ownership contracts. This review records what the inspected repositories say, what SingularitySoldiers currently has, and which seams remain unresolved.

## Current SingularitySoldiers reality

- The current visitor experience is a static Pages artifact composed from HTML, CSS, JavaScript, local data, and a build/staging script.
- The Yuan Host is a browser-side 2D ray-cast canvas prototype with a small set of schematic landmarks. It is not a spatial 3D runtime and is not a Renderer/Visualize integration.
- experience.declaration.json is draft; the StoryBuilder destination ID is registered, but sourceRevision is null and canonical route/readiness remain unaccepted/unverified.
- .github/workflows/pages.yml is workflow_dispatch only. It builds and validates a static artifact, then deploys it. No deployment is claimed or performed here.
- docs/ARCHITECTURE.md explicitly says there is no API, database, authentication layer, telemetry feed, or raWWar adapter in the current milestone.

The static Pages work is useful as an archive/learning shell and evidence catalogue. It is not the foundation to assume for the finished immersive game.

## Ownership map — source checked

| Concern | Workshop owner | What SingularitySoldiers should consume or author |
|---|---|---|
| Historical truth and evidence | SingularitySoldiers | Versioned reconstruction profiles, claim/source provenance, confidence, unknowns, and limits. |
| Fictional narrative canon, authored scene/beat identity, continuity, destination identity | StoryBuilder | Read-only authored-scene/beat manifests and stable scene/beat references; local mapping to experience moments. |
| Operational soldier identities, authoritative orders/events/outcomes | raWWar | Only a verified read contract and provenance-bound consumer adapter. Until then, local teaching data must be labelled fixture/synthetic. |
| State machines, state contexts, update/process groups, explicit transitions | FSM_API | Host-owned state machines for experience lifecycle, episode progression, interaction state, simulation coordination, and bounded workflows where appropriate. FSM_API is not the graphics engine or the entire game loop. |
| Capability discovery, dependency resolution, validation, loading, composition, RuntimeAssembly lifecycle | FSM_COS + MicroBundleDomain | Compose capabilities when the host genuinely needs dynamic MicroBundle composition. FSM_COS is not the application loop, renderer, game engine, or default dependency for every page. |
| Observer-relative representation, Event Horizons, representation selection, visual workload/frame description | Renderer | Observer context, horizon policy, representation and work selection. Keep authoritative gameplay/simulation cadence separate from visual refresh cadence. |
| Scene/environment image manifestation and visual backend execution | Visualize | Consume supported scene/content and render-work contracts. Visualize is not historical authority, game logic, physics, or narrative orchestration. |
| Physical interaction and consequences | Physics | Forces, collisions, material/physical state, and physical models through verified contracts. Physics is not a visual effect layer. |
| Semantic GUI and interaction intent | GUI | Domain-neutral controls, status, inspectable information, menus, in-world interfaces, and portable interaction semantics. The platform host manifests them. |
| Browser Pages host, manifest loading, Experience discovery, browser presentation | WebPage | Best current browser-host candidate: .NET 10 Blazor WebAssembly, manifest-driven FSM_COS composition, browser presentation, and a manual deploy=true Pages workflow. Prove a SingularitySoldiers Experience/artifact integration; do not copy WebPage runtime code into this repo. |
| Desktop/native host and optional delegated computation | AnyApp | .NET 10 WPF desktop host with Experience manifest selection and FSM_COS composition. It is a candidate for desktop compute/offload, but the RuntimeAssembly-to-FSM_Execution handoff is explicitly still an integration task. |
| VR device/session and spatial input/display | MyVR | .NET 10 Android ARM64 OpenXR/Vulkan host plus portable core; session/frame pacing/stereo swapchains exist, but there is no Vulkan scene draw or projection layer yet and live controller/hand acquisition is not connected. It is not yet a playable VR host. |
| Server roles, persistence, governance, remote-compute sessions | ServerApp | Server-side role and remote-compute host; not the visitor-facing scene renderer. Use only through its actual role/session contracts. |
| CI evidence, repository policy, bounded development coordination | CiAi and owner-approved repository configuration | Exact-SHA build/test/policy/artifact evidence and approved workflow coordination. CiAi does not replace GitHub Actions as evidence authority or grant publication approval. |

### Important distinctions

**FSM_API vs FSM_COS vs GUI:** FSM_API provides state and transition primitives; the concrete host owns the application update loop and decides when to advance machines. FSM_COS resolves and composes requested MicroBundles into a runtime assembly; it does not run the experience. GUI's intended execution-host role is a separate architectural direction, but its own status ledger says that host contract is not yet implemented.

**Renderer vs Visualize vs Physics:** Renderer decides what representation and computational detail are justified for an observer. Visualize turns supported scene/render data into images. Physics determines physical state and consequences. A visually animated object is not proof of a physical simulation, and a Renderer refresh cadence must not throttle authoritative gameplay.

**GUI is larger than its current implementation:** GUI.Core's recursive semantic tree and GuiHub root are implemented; Blazor and WPF manifestations are partial. The GUI Execution Model describes GUI as the eventual outer execution host for runnable experiences, nested experiences, lifecycle, input routing, capability resolution, and manifestation—but GUI's own Implementation Status explicitly says GUI execution host, Gui.Execute, cross-host lifecycle, and a published GUI MicroBundle contract are not yet established. So we must not treat GUI as an available game execution host today. In-world computer screens, terminals, diegetic panels, and overlays should be authored as semantic GUI subjects with explicit view/surface/interaction relationships, then manifested through a proven host. GUI's spatial contracts still mark camera/projection, hit testing, focus, input routing, transforms, and accessibility as proposed.

**StoryBuilder vs the experience:** StoryBuilder's authored scene/beat manifest supplies stable authored intent, ordering, text alternatives, attribution, source references, and asset revision references. It does not supply geometry, game simulation, input handling, local scene composition, playback execution, or proof that a scene was run. SingularitySoldiers owns the historical profile and its evidence mapping; StoryBuilder must not become a source of historical fact.

## What this means for The Next Shift

The experience should be authored as a Workshop composition, not as a standalone game engine embedded in atlas.js.

The Singularity Lab is the visitor's persistent experience environment. Its experiment, transition, historical episode, playable shift, and evidence debrief are separate but connected experience states. FSM_API can express those state transitions and bounded process responsibilities, while the host remains responsible for ticking and lifecycle. The historical episode data stays renderer-neutral and evidence-linked.

A candidate composition, subject to source/API verification, is:

```text
SingularitySoldiers Experience / episode model
  ├── historical reconstruction profile + evidence graph
  ├── StoryBuilder scene/beat references (authored intent only)
  ├── FSM_API experience / episode / interaction state machines
  ├── GUI semantic controls and diegetic interfaces
  ├── Physics-owned physical consequences
  ├── Renderer observer context + Event Horizon/bucket policy
  ├── Visualize scene/image manifestation
  ├── optional Audio / Haptics capabilities
  └── selected host + lifecycle + device/input adapter
          │
          └── FSM_COS / MicroBundle composition only where needed
```

This is a responsibility map, not a claim that these connections currently exist. The actual composition must be derived from the current public contracts, development source, and tests. No guessed APIs, copied provider code, third-party renderer, or locally invented WebGPU adapter.


## Additional source-level proof discovered in Visualize

The first pass understated the amount of browser/WebGPU infrastructure already present. Source inspection found a meaningful but bounded chain:

1. Renderer defines source-owned immutable scene snapshots and observer-relative frames. Its snapshot contract preserves source identity/revision, semantic entity identity, draw parts, transforms, and resource references.
2. Visualize's C# VisualizerSceneSnapshot models a complete immutable scene revision with stable entity IDs, layers, visibility, and ordered draw commands. Its tests cover deterministic scene composition.
3. The Visualize RendererFrameAdapter maps a Renderer RenderFrame into a backend-neutral VisualizerFrame, with explicit resource/image ID mapping.
4. VisualizerFrameSubmissionExporter exports visualize.browser-submission.v1, including source provenance, observer matrices, draw commands, and resolved geometry/material/instance resource snapshots.
5. The browser browser-submission.mjs validates the envelope and returns a detached immutable CPU snapshot. The WebGPU backend consumes it using a GPU device and configured canvas context supplied by the host.

That is a real generic frame-transport foundation—not merely a fixed scene API. However, the current browser WebGPU backend is explicitly a first slice for one indexed, non-instanced draw. The ArrayFirstWorkload sample demonstrates a policy-to-upload bridge from deterministic Renderer traces to near/far GPU cohorts, but it does not provide a live cross-process Renderer instance or a general world runtime.

The existing Visualize samples also clarify what not to claim:

- **SoldierField** has a 38-part semantic soldier blockout, a fixed scene identity, and a same-origin observer API for pose/projection/viewport updates. Its own README says the geometry is a silhouette blockout; the observer API does not accept arbitrary Experience-owned scene content. Its research simulation is a local sample loop, not raWWar.
- **Starbase01** has deterministic procedural station/hangar geometry and a bounded first-person camera walkabout. Its README explicitly says the walkabout is camera navigation, not Physics locomotion or collision, and that the sample is not a live Renderer-to-WebGPU frame path or a full simulation.
- **GUI** has a semantic Hub root and partial Blazor/WPF manifestations, but its own status document says the GUI execution host and Gui.Execute are not yet implemented.

### Revised provider gap

The gap is therefore more precise than “there is no browser/WebGPU path.” A browser frame envelope and one-draw WebGPU backend exist. The remaining proof is to connect SingularitySoldiers-owned semantic historical scene content and live revisioned world state through the Renderer snapshot/frame and Visualize resource contracts into a multi-object browser host, with correct resource lifetime, multiple draw/instance support, observer updates, input/lifecycle ownership, and Physics-backed interaction. The existing fixed SoldierField observer API and hand-authored Starbase geometry are useful references, not substitutes for that consumer-owned path.

The source-level existence of a class or sample does not establish that this full end-to-end path is integrated or verified for SingularitySoldiers. The existing issue #2 should be read with this refined boundary.


## Host reconnaissance — source checked on development branches

The host question is no longer “which repository might do this?” The repositories have distinct, source-backed roles:

- **WebPage is the strongest Pages/browser candidate.** Its development README identifies it as the Workshop browser host, built as .NET 10 Blazor WebAssembly. Its Pages workflow builds/validates the artifact and requires a manual owner-controlled dispatch with deploy=true. Its host manifest requests MicroBundles; FSM_COS composes them; WebPage presents the result. Its README explicitly says the public route is not verified until an authorized deployment succeeds and the live experience is inspected. SingularitySoldiers is not currently a WebPage-hosted Experience.
- **AnyApp is the desktop/native counterpart.** Its development branch targets net10.0-windows/WPF and selects Experience manifests, composes through FSM_COS, and presents through GUI.WPF. The README explicitly tracks the RuntimeAssembly-to-FSM_Execution handoff as incomplete. It is a plausible desktop compute/offload host, not the GitHub Pages host.
- **MyVR is the VR-device manifestation.** Its development README documents a .NET 10 Android ARM64 OpenXR/Vulkan host and a portable core, with Quest 2 Android build/package evidence. It has session lifecycle, runtime-paced frames, stereo view location, and swapchain image acquisition/wait/release. However, it explicitly has no Vulkan draw path or submitted projection layer yet; live controller/hand acquisition and canonical Experience resolution are also not connected. It is not yet a playable VR rendering host.
- **ServerApp is a server-role/remote-compute host.** Its development README describes host-side role policy, persistence, governance, and remote-compute sessions. It is not the visitor's scene renderer.
- **TheSingularityWorkshop.WebApp** has only a minimal README in the inspected repository; the concrete browser-host implementation is in WebPage.
- **GUI.Core's GuiHub** and **WebPage's SingularityHub/HubRuntime** are distinct concepts and implementations. Do not conflate them. WebPage's current host architecture describes its Hub as the runtime owner, while GUI's own status ledger says its general GUI execution host / Gui.Execute contract is not implemented.

### WebPage host source inspection — concrete integration boundary

A follow-up inspection of WebPage's development source narrows the host question further:

- `WorkshopExperienceService` loads a relative host manifest from `Workshop/Forge/StreamingAssets/Experiences/webpage-host.manifest.json`, requires at least one startup and one running entry, and selects the first of each.
- The primary manifest entry's declared MicroBundle IDs are matched against the injected `WorkshopExperienceCatalog.Experiences` collection. Activation requires exactly one registered `IExperience` match; a manifest entry by itself does not register new executable behavior.
- The service constructs FSM_COS with WebPage's `WorkshopCompositionCatalog`. That catalog uses explicit factories for the current Moniker, Living GUI, Rendering, ProtocolAi, GrammarAi, and AI Exchange bundles. It is not a general arbitrary-content or third-party plugin loader.
- `ExperienceExecutionRuntime` remains a compatibility adapter that delegates ticking and lifecycle calls to the preserved `PageFSM`. The source explicitly describes this as transitional; it is not yet a direct FSM_Execution runtime.
- The WebPage project references the Workshop's current packages and optional sibling source projects, including Renderer and Visualize in repository-source mode. It does not currently reference or register a SingularitySoldiers Experience/MicroBundle.

**Result:** WebPage is still the strongest browser host candidate, but the integration is not “drop an episode JSON into Pages.” A SingularitySoldiers-owned executable Experience must be represented through a supported MicroBundle/Experience registration and lifecycle contract in the host, with its semantic content delivered through the existing Renderer/Visualize path. The exact package/registration boundary and any required WebPage catalog extension remain to be designed and tested. Do not modify WebPage's catalog or add a speculative package reference until that contract is agreed.

### Registration contract refinement — exact source findings

A second pass checked the concrete WebPage source files on its `development` branch, including the portable Hub contracts, catalog, composition factories, bootstrap DI, service activation, and execution adapter. This resolves part of the earlier ambiguity:

- The portable `IExperience` contract is descriptive composition metadata: stable ID/name/version, ontology, MicroBundle IDs, capabilities, sensory systems, and processing groups. It does not itself define a per-Experience start/stop/tick/input/render lifecycle.
- `WorkshopExperienceCatalog` is registered as a singleton in `Program.cs`, but its current constructor creates and registers only `LivingGuiExperience`. The host does not currently expose a general registration API or provider discovery hook in this catalog.
- `WorkshopExperienceService` matches the primary manifest's MicroBundle IDs to exactly one catalog Experience, then asks `FSMManagerService.PrepareManifestExecution` to bind it to the composed `RuntimeAssembly`. The service is transactional about activation/rollback, but that does not create a general external Experience loader.
- `WorkshopCompositionCatalog` is a separate allowlist of factories. It currently creates Moniker, Moniker sway, Moniker Experience, Living GUI, Rendering, ProtocolAi, GrammarAi, and AI Exchange MicroBundles. A bundle ID in a JSON manifest is not enough: the corresponding trusted factory must resolve it.
- `FSMManagerService` currently routes its heartbeat through `IExperienceExecutionRuntime`, whose implementation is `PageFsmExecutionRuntime` delegating to the preserved `PageFSM`. Its own comments call this a compatibility facade; it is not a generic Experience lifecycle host.
- `TheSingularityWorkshop.csproj` has opt-in sibling-source references for Renderer, Visualize, and the Renderer adapter, plus a specific optional LogicPuzzles Experience project. It contains no SingularitySoldiers Experience project/reference. The default NuGet mode also pins existing packages rather than discovering arbitrary consumer code.
- There is a meaningful documentation/implementation distinction in WebPage itself: `Experiences/README.md` says externally configured Experiences need not be solution-native and describes a Hub/registry discovery path, while the currently inspected `WorkshopExperienceCatalog` constructor and DI wiring only instantiate Living GUI. The documented architectural direction is broader than this concrete browser-host registration slice.

**Corrected integration conclusion:** an external Experience is an intended architectural possibility, but the current WebPage browser host does not yet provide a demonstrated, supported consumer-owned registration + MicroBundle factory + execution lifecycle path for SingularitySoldiers. Do not treat the README statement as proof that this specific runtime path is implemented. The smallest responsible next step is for WebPage's owner to define/test that extension seam (or explicitly identify an existing supported provider path), including trusted bundle resolution, catalog registration, host-owned lifecycle/input, and how the Experience's semantic scene enters Renderer → Visualize. SingularitySoldiers should remain a consumer and must not fork or hard-code its own copy of WebPage's host.

### Implication for SingularitySoldiers Pages

The likely architecture to investigate is a SingularitySoldiers-owned Experience/artifact consumed by the existing WebPage browser host, with the current SingularitySoldiers GitHub Pages site serving as its domain/evidence destination or launch surface only if the WebPage artifact/host contract supports that handoff. The Lab, historical episodes, and debrief must remain Experience-owned content/state, not hard-coded into a duplicate browser runtime.

This is a candidate direction, not a chosen integration. Before changing repositories, prove the WebPage manifest/registry/Experience artifact contract and how its browser host can load the SingularitySoldiers-owned Experience. Also prove how a WebPage-hosted Experience consumes Visualize's versioned browser submission and how input/lifecycle are routed. Do not assume that a static GitHub Pages site can simply host the current WebPage runtime without checking the actual artifact and routing requirements.

## Required technical reconnaissance before implementation

1. **Host decision:** prove the WebPage manifest/registry/Experience artifact contract for a SingularitySoldiers Experience. Keep AnyApp as a possible desktop offload host and MyVR as a future VR manifestation only after its Vulkan draw/projection and Experience handoff gaps close; ServerApp remains remote compute, not the scene host.
2. **Scene ingestion:** resolve issue #2 against the actual visualize.browser-submission.v1 exporter/decoder and WebGPU backend. Extend/consume the existing transport rather than inventing a second one. Prove Experience-owned scene snapshots, resource resolution/lifetime, multiple draws/instances, dynamic revisions, and host lifecycle; the current one-draw backend and fixed observer-pose sample are not a complete game scene runtime.
3. **Renderer path:** trace source/tests from semantic scene entities through observer context, Event Horizon/bucket admission, neutral frame/workload, and the Visualize handoff. Record which stages are implemented, proposed, or missing.
4. **Physics path:** identify the exact physical models and interfaces needed for camp/world contact, movement, collision, materials, weather, and object handling. Do not turn visual animation into simulated physics.
5. **GUI path:** establish how semantic GUI trees become in-world screens and panels in the selected host; keep input focus, hit testing, keyboard/touch/controller alternatives, and accessible text representations explicit.
6. **FSM path:** define the experience lifecycle and machine ownership; distinguish deterministic state transitions from host scheduling and simulation cadence.
7. **StoryBuilder path:** map exact authored scene and beat revisions to the Lab cinematic and episode transitions. Keep historical claims and authored fiction separately attributed.
8. **Evidence path:** every episode interaction maps back to a historical claim/source or is labelled as reconstruction/gameplay abstraction. No unsupported dialogue, exact shift duration, ration quantities, unit identity, or event is invented.
9. **CiAi enrollment:** inspect and update the repository's CiAi observer/ADP declaration only through the owner-approved integration path. Current .ciai/repository.json has observerProfile: null, empty dependencies/relationships/extensions, and adp: null; this repository is not currently declared as an ADP participant. Do not assume CiAi is orchestrating it.
10. **Publication:** keep Pages manual-only. Static artifact validation, browser/device/accessibility acceptance, historical review, StoryBuilder acceptance, and explicit owner authorization remain separate gates. A successful build is not deployment.

## Source references inspected

- SingularitySoldiers: AGENTS.md, Architecture, Pages Experience, Pause Point, .ciai/repository.json, experience.declaration.json, .github/workflows/pages.yml.
- Hosts: WebPage development README/runtime/Program, AnyApp development README/project, MyVR development README/Quest 2 host record, and ServerApp development README.
- FSM_API: README and FSM_APILLM.md.
- FSM_COS: README, Documentation Standard, and Workshop Repositories guide.
- Renderer: Architecture, Event Horizon Buckets, and Coordination.
- Visualize: Architecture, Environment and Scene Composition, Bucketed Image Assembly, VisualizerSceneSnapshot, RendererFrameAdapter, VisualizerFrameSubmissionExporter, browser submission decoder/backend, SoldierField, Starbase01, and ArrayFirstWorkload samples.
- GUI: README, Implementation Status, GuiHub/IGuiHub source, GUI Execution Model, Spatial GUI Contracts, and Nested Experiences.
- StoryBuilder: Authored Scene/Beat Contract and Cinematic Pages Contract.
- CiAi: README and current implementation boundary; current repository registration in SingularitySoldiers is not ADP-enabled.

## Review conclusion

The Next Shift is a strong experience direction. The previous initial spec was written before this stack review and must be treated as a product concept only—not as an implementation architecture. The next engineering increment is a source-backed host/scene-ingestion/experience-lifecycle integration map and provider coordination, not a browser-game build or Pages deployment.
