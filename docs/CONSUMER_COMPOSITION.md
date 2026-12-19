# Consumer Composition Guide

**Purpose:** show how a Workshop application consumes and composes capabilities without recreating the domains that own them.

**Evidence status:** this guide is an architecture and integration plan. The current SingularitySoldiers repository is a static browser experience with synthetic fixtures. No live upstream data or package integration is claimed.

## The consumer's job

SingularitySoldiers owns the application boundary:

- Read-only adapters for documented upstream contracts.
- Validation of identity, schema/version, freshness, compatibility, and provenance.
- Application read models that compose facts from multiple owners without changing their meaning.
- Presentation: archive, training lessons, reader surfaces, in-world terminals, and developer education.
- Consumer tests that prove source contracts are used correctly and failure states remain understandable.

It does **not** own soldier simulation, authoritative event creation, reusable behavior primitives, physics, shared roleplaying rules/books, fictional canon, or rendering infrastructure.

## Ownership and composition map

| Capability | Authority / owner | Consumer relationship | Current evidence |
|---|---|---|---|
| Soldier identity, assignment, orders, outcomes, persistent consequences | raWWar | Read authoritative snapshots/events; never synthesize operational facts | Contract requested in [raWWar #18](https://github.com/TrentBest/raWWar/issues/18); no public read contract verified |
| State/context primitives | FSM_API, adopted by the owning runtime | Use only through the runtime's documented dependency boundary | No SingularitySoldiers runtime integration |
| Reusable motion procedures and evaluation | Gestures | Consume supported procedure definitions, named-transform evaluation, variation and lifecycle only through a stable public contract; do not reimplement reusable primitives | Source-checked [motion domain](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/MOTION_DOMAIN_AND_DIVERGENT_RIGS.md), [soldier vertical slice](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/RABBIT_AND_SOLDIER_CONSUMER_VERTICAL_SLICES.md), and the test-backed [Soldier Gesture Catalog](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/SOLDIER_MOVEMENT_GESTURE.md); exact external package/version and provider-controlled multi-rig runtime contract remain open in [Gestures #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44). Local mapping plan: [Gestures Motion Integration](GESTURES_MOTION_INTEGRATION.md) |
| Physical interaction and consequences | Physics / authoritative runtime | Read or present source-backed outcomes; do not create a competing physics model | No integration verified here |
| Shared roleplaying ontology, rules, sourcebooks, registration | SURPS | Discover and present registered material with identity/version/provenance | Reader contract requested in [SURPS #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19) |
| World bible, chronology, characters, campaigns, scenes, canon status | StoryBuilder | Link to accepted/proposed records and multiple perspectives; do not author competing canon | Coordination in [StoryBuilder #39](https://github.com/TrentBest/StoryBuilder/issues/39); no new campaign slice supplied yet |
| Rendering and visual representation | Renderer / Visualize | Use documented presentation capabilities; do not move simulation or source ownership into rendering | No backend integration verified |
| Interface composition / SVG | GUI / GUI.SVG | Use for authored interface assets when the consumer integration contract is known | No package integration verified |
| Audio and authored media | CreatorNetwork | Consume licensed/delivered assets through an explicit media contract | Current outpost is intentionally silent |

## A source-honest composition flow

1. **Discover.** Resolve a source through its documented registry, endpoint, package, or stable reference. Never guess an API, type name, URL, ID, or package version.
2. **Validate.** Check source identity, contract/schema version, compatibility, timestamps, status, and provenance. Reject unknown or unsupported versions rather than silently coercing them.
3. **Adapt.** Convert source-owned records into a narrow read-only application projection. Keep the original source identity and revision alongside every projected fact.
4. **Compose.** Join only through stable references. A soldier dossier may show a raWWar identity, a SURPS reading reference, and a StoryBuilder scene reference, but each retains its own owner and status.
5. **Present.** Choose the appropriate application surface: personnel archive, training lesson, sourcebook reader, first-person terminal, or a visual explanation. Presentation must not upgrade a fixture or proposal into authoritative truth.
6. **Fail visibly.** Represent unavailable, stale, malformed, incompatible, disputed, or missing data as an explicit state. Never substitute fabricated operational data.

## Example: a soldier dossier that composes multiple owners

The target experience is a composed view, not a new soldier database:

- **Operational identity and service events:** fetched from raWWar and shown with source ID, event ordering, and observation/effective time.
- **Rules and learning references:** discovered from SURPS and shown with registered book identity, version, and status.
- **Campaign and personal perspectives:** linked to StoryBuilder records with canon/proposal/dispute status.
- **Behavior and physical context:** supplied by the owning runtime and its supported Gestures/Physics contracts; the archive explains or visualizes the result but does not calculate it independently.
- **Visual and media assets:** delivered by the appropriate Renderer/Visualize, GUI, or CreatorNetwork boundary when those contracts exist.

If one source is absent, the view says which contribution is unavailable. The rest of the dossier remains traceable; it does not fill the gap with invented facts.

## What is implemented today

| Surface | What source proves | What it does not prove |
|---|---|---|
| First-person Archive Outpost | Browser-side ray-cast environment, movement, terminal selection, silent arrival sequence | Live raWWar data, Renderer/Visualize backend, physics, StoryBuilder workspace, or CreatorNetwork audio |
| Personnel Archive | Searchable synthetic dossiers and application presentation | Real soldier identities, qualifications, orders, or events |
| Training Barracks | Local marching/facing lesson and formation visualization | Gestures package use, VR tracking, raWWar state changes, or formal qualification |
| SURPS Reader | Consumer-facing integration preview and explicit ownership boundary | A registered book feed, sourcebook IDs, or SURPS API |
| Systems Atlas | Ownership map and intended composition flow | Executable integration between the listed systems |

## Contract gates before implementation

- **raWWar:** source types, stable IDs, read path, versioning, event order, correction semantics, sample payloads, and tests for valid/missing/stale/malformed/duplicate/corrected records.
- **SURPS:** canonical book schema, registry/discovery path, registration workflow, stable IDs, version/status/provenance, and a minimal consumer example.
- **Gestures:** public types, lifecycle/cancellation, context/constraints, composition/variation, compatibility, tests, and a minimal external consumer.
- **StoryBuilder:** a small proposed campaign slice with a unit, cast, two perspectives, continuity ledger, and explicit canon/proposal status. Operational event IDs remain placeholders until raWWar provides them.
- **Renderer / Visualize / GUI / CreatorNetwork:** documented consumer entry points and testable examples before this repository claims integration.

## Review checklist for every new adapter

- Does the owning repository define the contract and source of truth?
- Is the dependency direction correct?
- Are stable IDs, versions, timestamps, and provenance retained?
- Are unknown fields and unsupported versions handled explicitly?
- Are fixtures isolated from live records?
- Can tests demonstrate both success and failure paths?
- Does the documentation distinguish source-checked, executed, and conceptual behavior?
- Does the Pages experience show the composition without implying an integration that is not there?

The governing rule is simple: **consume the contract, preserve the source, compose the experience.**
