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
simulation authority      archive · learning · presentation
world state                soldier-domain explanations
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

### SingularitySoldiers — domain companion

This repository owns the public-facing soldier-domain model, explanatory material, archive experience, fixture data for presentation tests, and mapping from visitor questions to authoritative sources. It may define a read model after raWWar exposes an authoritative contract. It must not write back operational state.

### StoryBuilder — narrative continuity

StoryBuilder owns the fictional world bible, history, characters, campaigns, scenes, and canon/proposal distinctions. It may reference verified raWWar events, but must not fabricate simulation outcomes. SingularitySoldiers may present multiple perspectives while preserving links to the same event identities.

### Shared technology

- FSM_API: finite-state-machine and state/context primitives, if adopted by raWWar.
- Gestures: reusable behavior foundations; not a reason to move soldier ownership.
- Physics: physical interaction and consequences.
- Renderer: rendering responsibilities.
- Visualize: visual examples and representation.
- GUI / GUI.SVG: authored interface and diagram assets when appropriate.
- CiAi: development pipeline, policy, and evidence gates.
- FSM_COS: composition boundary only if the eventual host needs composition; do not add it as a decorative dependency.

## Target data flow

1. raWWar exposes an authoritative soldier/event snapshot with stable IDs and observation time.
2. A read-only adapter validates schema/version and provenance.
3. SingularitySoldiers builds a presentation projection; it does not mutate source records.
4. StoryBuilder links authored scenes to verified event IDs and separately marks interpretation/canon status.
5. The archive renders source identity, last-updated time, and evidence class.
6. If source data is unavailable or stale, the UI says so instead of substituting a fixture.

## Design constraints

One operational truth; explicit stable identities; temporal truth for assignments/qualifications/equipment/readiness; provenance for every live fact; read-only presentation; graceful absence; separate canon; and no premature package coupling.

## Current topology

The browser experience is a static site with local fixture data. Its first-person outpost uses a browser-side ray-cast renderer, a bounded movement controller, and click-to-inspect terminal projections; the searchable dossier archive is the detailed record view. There is no API, database, authentication layer, telemetry feed, or raWWar adapter in the current milestone. GitHub Pages is a future hosting option and is not deployed.

## Required future evidence

Before declaring live integration, add the actual raWWar source contract and stable identity; adapter implementation and version compatibility rules; tests for missing/stale/malformed/duplicate records; event ordering and correction semantics; a source-to-view lineage diagram; and a captured run proving that a displayed record came from raWWar rather than a fixture.
