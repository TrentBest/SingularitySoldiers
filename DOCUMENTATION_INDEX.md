# SingularitySoldiers Documentation

SingularitySoldiers is a consumer/integration example and learning companion for raWWar and the wider Workshop. Read the ownership boundary before treating any sample record as authoritative data.

## Start with the experience

- [Experience Constellation](experiences.html) — data-driven portfolio of 31 distinct proposed experiences across six era families, with player roles, decision loops, replay hooks, readiness, and accessibility paths; all remain concepts.
- [Experience Constellation design](docs/EXPERIENCE_CONSTELLATION.md) — portfolio principles, candidate player loops, evidence boundaries, and shared Workshop ownership.
- [Orbital Rescue](docs/EXPERIENCE_ORBITAL_RESCUE.md) — explicitly fictional rescue scenario, coordination loop, accessibility requirements, and provider ownership boundaries; concept only.
- [Portfolio data contract](contracts/experience-portfolio.v1.schema.json) and [proposal catalog](data/experience-portfolio.v1.json) — local planning catalog only; not canonical portable Experience manifests.

- [Workshop Stack Review](docs/WORKSHOP_STACK_REVIEW.md) — source-checked ownership map and required provider/host integration gates for the next immersive experience.
- [The Next Shift](docs/EXPERIENCE_THE_NEXT_SHIFT.md) — playable historical immersion concept; implementation is explicitly gated on the stack review.
- [Leap Across Time](docs/EXPERIENCE_LEAP_ACROSS_TIME.md) — first-person, cross-era soldier dilemma journey intended for Pages, desktop, and MyVR; product direction and acceptance gates, not yet a playable release.
- [Living Soldier Experience](docs/LIVING_SOLDIER_EXPERIENCE.md) — applies the Bunnies living-system pattern to soldiers without duplicating raWWar simulation ownership.
- [Development Preview and Multi-Host Experience](docs/DEVELOPMENT_PREVIEW.md) — continuous `development` Pages preview and the portable Experience → AnyApp/WebApp/MyVR host model.
- [Canonical portable Experience work](https://github.com/TrentBest/TheSingularityWorkshop.Experiences/issues/84) — Experiences-owned identity, manifest, and immutable artifact handoff.
- [Historical reconstruction and episode contracts](contracts/historical-reconstruction-profile.v1.schema.json) and [Next Shift episode contract](contracts/historical-episode.v1.schema.json) — versioned JSON Schema 2020-12 contracts, catalog/profile validation, and playability gates enforced by Archive Verification.
- [Formation, Marching, and Maneuver Composition](docs/FORMATION_MARCHING_AND_MANEUVER_COMPOSITION.md) — formation semantics, maneuver vocabulary, Gestures crowd/provider coordination requirements, and honest implementation boundaries.
- [Vindolanda Roman context candidate](docs/ROMAN_CONTEXT_CANDIDATE_VINDOLANDA.md) — preliminary primary-source research; not a selected or playable episode context.

0. [Human Military History Observatory](atlas.html) — interactive entry to the historical domain and source-grounded reconstruction catalog.

0. [3D Soldier Arrival](arrival.html) — four synthetic soldier situations manifested through the pinned Visualize WebGPU provider and Renderer-generated representation policy.
1. [Soldiers Across Time](history.html) — opening cinematic and source-aware historical archive.
2. [Kublai's Yuan Host](imperial-host.html) — first-person Kublai Yuan riverine campaign reconstruction (1274–1276).
3. [Open the Soldier Archive](archive.html) — static browser experience; displayed people are illustrative fixtures until live provenance is implemented.
4. [Gallery](docs/GALLERY.md) — what each exhibit demonstrates and how to verify it.
5. [Training Barracks](barracks.html) — practice marching cadence, facing calls, and formation alignment.
6. [Training architecture](docs/TRAINING_BARRACKS.md) — module boundaries and the Gestures/VR integration path.
7. [Systems Atlas](integration.html) — how Workshop domains compose into a consumer experience.
8. [Consumer Guide](consumer-guide.html) — the visitor-facing read-only adapter and provenance pattern.
9. [Consumer composition guide](docs/CONSUMER_COMPOSITION.md) — full maintainer reference.
10. [SURPS Reader integration preview](sourcebooks.html) — how this application will consume authoritative SURPS material.
11. [SURPS ownership and consumer handoff](docs/SURPS_SOURCEBOOKS.md) — repository boundaries and the open sourcebook contract.
12. [Domain model](docs/DOMAIN.md) — the concepts a complete soldier record must represent.
13. [Yuan Host semantic scene model](docs/YUAN_HOST_SCENE_MODEL.md) — source-attributed scene meaning, evidence boundaries, and the unimplemented spatial/provider seam.

## Understand the system

- [Pause point](docs/PAUSE_POINT.md) — current continuation checkpoint, active milestone, upstream blockers, and verification gates.
- [Branch reconciliation](docs/BRANCH_RECONCILIATION.md) — canonical branch policy and the documented bootstrap exception.
- [Training Barracks architecture](docs/TRAINING_BARRACKS.md) — training modules, gestures, and VR ownership boundaries.
- [SURPS sourcebook contract](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19) — authoritative schema, registration, ownership, and consumer questions.
- [Architecture and ownership](docs/ARCHITECTURE.md) — which repository owns simulation, presentation, narrative, and shared capabilities.
- [Record and event provenance](docs/RECORD_PROVENANCE.md) — identity, event lineage, and the difference between live data, fixtures, and canon.
- [Machine-readable Pages declaration draft](experience.declaration.json) — registered StoryBuilder destinationId; sourceRevision remains null until review and acceptance.
- [Pages experience declaration](docs/PAGES_EXPERIENCE.md) — mapping to StoryBuilder's cinematic contract and current registration blockers.
- [Human Military History Observatory](docs/HUMAN_MILITARY_HISTORY_ATLAS.md) — full domain vision, global/regional chronology, evidence model, reconstruction pipeline, and historical coverage strategy.
- [Historical reconstruction profile schema](contracts/historical-reconstruction-profile.v1.schema.json) — versioned contract for source-grounded, time-specific experiences.
- [Historical reconstruction catalog](data/historical-reconstruction-catalog.v1.json) — first source-checked Yuan campaign profile with six claim-level assertions.
- [Historical episode contract](docs/HISTORICAL_EPISODE_CONTRACT.md) — versioned episode/chapter/player-loop contract, evidence links, StoryBuilder boundary, and playability gates.
- [Next Shift episode template](data/episodes/the-next-shift-roman.v1.json) — concept-only template with no selected Roman context or asserted historical details.
- [Historical episode schema](contracts/historical-episode.v1.schema.json) — JSON Schema 2020-12 contract for episode definitions.
- [Historical experience and evidence policy](docs/HISTORICAL_EXPERIENCE.md) — sources, scope, uncertainty, and reconstruction boundaries.
- [Story and campaign coordination](docs/STORY_COORDINATION.md) — StoryBuilder boundaries, historical scale, and continuity workflow.
- [CiAi integration](docs/CI_AI_INTEGRATION.md) — repository checks, policy reporting, and the reusable deployment handoff.
- [Implementation status](docs/IMPLEMENTATION_STATUS.md) — verified, source-checked, planned, and blocked work.
- [Visitor flow and accessibility source audit](docs/VISITOR_FLOW_AUDIT.md) — route map, skip paths, keyboard access, and remaining browser/device acceptance.
- [UML and use-case inventory](docs/UML/README.md) — view coverage, provenance, and visitor goals.
- [UML inventory matrix](docs/UML/INVENTORY.md) — trace domain concepts to current views and evidence.
- [Use cases](docs/UML/USE_CASES.md) — visitor goals and evidence.
- [UC-004 — Build a Time-Specific Historical Experience](docs/UML/UseCases/UC-004-Build-Time-Specific-Historical-Experience.md) — research-to-reconstruction workflow and failure paths.

## Evidence classes

- **Verified** — built/run against a named revision, with reproducible steps.
- **Source-checked** — inspected in source, but not executed.
- **Conceptual** — an illustrative model or design proposal, not a claim about current behavior.
- **Fixture** — synthetic data used to demonstrate presentation or schema.

## Documentation policy

The source is authoritative for implementation claims. raWWar owns soldier behavior and consequences; StoryBuilder owns fictional continuity and campaign composition; this repository owns consumer adapters, integration examples, archive/training presentation, and developer-facing explanation—not the underlying domain implementation. Diagrams and visuals state whether they are source-derived, runtime-captured, human-authored, or conceptual.

The shared [FSM_COS Documentation Standard](https://github.com/TrentBest/TheSingularityWorkshop.FSM_COS/blob/master/DOCUMENTATION_STANDARD.md) is normative for the Workshop reader journey, evidence discipline, UML inventory, and verification expectations.
