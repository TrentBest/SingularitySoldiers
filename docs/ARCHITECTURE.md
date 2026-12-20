# Architecture and Ownership

**Status: conceptual architecture checked against current repository boundaries.** No runtime data contract between raWWar and SingularitySoldiers is implemented.

## System boundary

```text
                    StoryBuilder
       world bible · chronology · campaign · scenes
                         │
             links to verified event identities
                         │
                         ▼
raWWar ───────────────► SingularitySoldiers
simulation authority      consumer adapters · archive · learning
world state                integration examples · presentation
soldier lifecycle          dossier / organization / history
orders & outcomes          static first-person browser outpost and searchable dossier archive
       │                         │
       ├── FSM_API               ├── Renderer / Visualize
       ├── Gestures              │   (visual representation only)
       └── Physics               │
                                 ▼
                          visitor / researcher
```

Arrows show intended information/presentation flow, not a verified API or current live integration.

## Ownership rules

### raWWar — simulation authority

raWWar owns authoritative soldier entities and runtime behavior: identity as used by the simulation, state transitions, orders, equipment/resource state, combat outcomes, and persistent consequences. The inspected raWWar GitHub tree is a Unity project starter with a sample scene and an FSM_API plugin; no soldier implementation was found in that tree. This is an integration gap, not permission for this repository to invent a competing runtime.

### SingularitySoldiers — consumer and integration example

This repository owns application-side composition: read-only adapters, presentation projections, archive/training experiences, fixture data for consumer tests, and developer explanations showing how to use ecosystem capabilities together. It does not own soldier simulation, behavior primitives, physics, SURPS rules/books, or narrative canon. It may define a consumer read model only after the authoritative raWWar and dependency contracts exist. It must not write back operational state or recreate an upstream domain because an integration is missing.

### StoryBuilder — narrative continuity

StoryBuilder owns the fictional world bible, history, characters, campaigns, scenes, and canon/proposal distinctions. It may reference verified raWWar events, but must not fabricate simulation outcomes. SingularitySoldiers may present multiple perspectives while preserving links to the same event identities.

### Shared technology

- SURPS: shared roleplaying ontology, accepted rules, sourcebook registry/content, and composition. SingularitySoldiers consumes it; it does not author a parallel rules layer.
- FSM_API: finite-state-machine and state/context primitives, if adopted by raWWar.
- Gestures: reusable motion procedures, named-transform evaluation, supported variation, and articulated-motion domain contracts. Soldier intent/formation/tactical state remain raWWar / Experience-owned; see [Gestures Motion Integration](GESTURES_MOTION_INTEGRATION.md). No executable consumer adapter is present yet.
- Physics: physical interaction and consequences.
- Renderer: rendering responsibilities.
- Visualize: visual examples and representation.
- GUI / GUI.SVG: authored interface and diagram assets when appropriate.
- CiAi: development pipeline, policy, and evidence gates.
- FSM_COS: composition boundary only if the eventual host needs composition; do not add it as a decorative dependency.

## Target data flow

1. raWWar exposes an authoritative soldier/event snapshot with stable IDs and observation time.
2. Read-only consumer adapters validate schema/version and provenance for each owning system.
3. SingularitySoldiers composes presentation projections from those contracts; it does not mutate source records or implement their underlying domain behavior.
4. StoryBuilder links authored scenes to verified event IDs and separately marks interpretation/canon status.
5. The archive renders source identity, last-updated time, and evidence class.
6. If source data is unavailable or stale, the UI says so instead of substituting a fixture.

## Design constraints

One operational truth; explicit stable identities; temporal truth for assignments/qualifications/equipment/readiness; provenance for every live fact; read-only presentation; graceful absence; separate canon; and no premature package coupling.

## Current topology

The browser experience is a static Pages site with local, explicitly labeled fixture data. Its new Arrival entry sequence consumes the pinned Visualize `visualize.browser-submission.v1` parser/backend and a Renderer-generated policy manifest to present four synthetic soldier situations as depth-tested WebGPU geometry. The page host owns the canvas, camera, timing, and visitor controls; Visualize owns frame validation and WebGPU resource/draw execution; Renderer owns the generated observer representation policy. This proves a narrow provider-backed presentation path, not the still-unpublished atomic Renderer observer/frame/bucket batch envelope, a live Renderer runtime, physical-GPU performance, Physics locomotion, or authoritative raWWar state. The older Archive Outpost and Yuan Host remain local 2D ray-cast prototypes. There is no API, database, authentication layer, telemetry feed, or raWWar adapter in the current milestone. GitHub Pages publishes development previews from `development`.

## Required future evidence

Before declaring live integration, add the actual raWWar source contract and stable identity; adapter implementation and version compatibility rules; tests for missing/stale/malformed/duplicate records; event ordering and correction semantics; a source-to-view lineage diagram; and a captured run proving that a displayed record came from raWWar rather than a fixture.
