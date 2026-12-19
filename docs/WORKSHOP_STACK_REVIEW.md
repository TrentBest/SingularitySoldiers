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
| Host lifecycle, device access, permissions, desktop/VR/browser integration | Actual host capability (to be established) | Select a proven host and its supported lifecycle/device contracts; do not assume ServerApp, AnyApp, MyVR, or a browser path has a capability merely because a repository exists. |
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

## Required technical reconnaissance before implementation

1. **Host decision:** inspect actual ServerApp, AnyApp/ConsoleApp, MyVR, and browser-host capabilities. Prove launch, lifecycle, device input, resource ownership, and deployment fit before choosing the host.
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
- FSM_API: README and FSM_APILLM.md.
- FSM_COS: README, Documentation Standard, and Workshop Repositories guide.
- Renderer: Architecture, Event Horizon Buckets, and Coordination.
- Visualize: Architecture, Environment and Scene Composition, Bucketed Image Assembly, VisualizerSceneSnapshot, RendererFrameAdapter, VisualizerFrameSubmissionExporter, browser submission decoder/backend, SoldierField, Starbase01, and ArrayFirstWorkload samples.
- GUI: README, Implementation Status, GuiHub/IGuiHub source, GUI Execution Model, Spatial GUI Contracts, and Nested Experiences.
- StoryBuilder: Authored Scene/Beat Contract and Cinematic Pages Contract.
- CiAi: README and current implementation boundary; current repository registration in SingularitySoldiers is not ADP-enabled.

## Review conclusion

The Next Shift is a strong experience direction. The previous initial spec was written before this stack review and must be treated as a product concept only—not as an implementation architecture. The next engineering increment is a source-backed host/scene-ingestion/experience-lifecycle integration map and provider coordination, not a browser-game build or Pages deployment.
