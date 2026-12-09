# SingularitySoldiers Documentation

SingularitySoldiers is a soldier-domain archive and learning companion for raWWar. Read the domain and ownership boundary before treating any sample record as simulation data.

## Start with the experience

1. [Open the Soldier Archive](index.html) — static browser experience; displayed people are illustrative fixtures until live provenance is implemented.
2. [Gallery](docs/GALLERY.md) — what each exhibit demonstrates and how to verify it.
3. [Training Barracks](barracks.html) — practice marching cadence, facing calls, and formation alignment.
4. [Training architecture](docs/TRAINING_BARRACKS.md) — module boundaries and the Gestures/VR integration path.
5. [SURPS sourcebook library](sourcebooks.html) — soldier and warfare books for tabletop and digital play.
6. [SURPS sourcebook contribution plan](docs/SURPS_SOURCEBOOKS.md) — book portfolio, LOD hierarchy, paper/digital equivalence, and acceptance gates.
7. [The Soldier: Identity, Service & Readiness](docs/sourcebooks/THE_SOLDIER.md) — first rules-neutral sourcebook draft.
8. [Read The Soldier](soldier-sourcebook.html) — visitor-facing sourcebook presentation.
8. [Domain model](docs/DOMAIN.md) — the concepts a complete soldier record must represent.

## Understand the system

- [Training Barracks architecture](docs/TRAINING_BARRACKS.md) — training modules, gestures, and VR ownership boundaries.
- [SURPS sourcebook plan](docs/SURPS_SOURCEBOOKS.md) — local contribution proposal; SURPS registration remains pending.
- [The Soldier sourcebook draft](docs/sourcebooks/THE_SOLDIER.md) — soldier-domain reference with tabletop/digital equivalence.
- [Architecture and ownership](docs/ARCHITECTURE.md) — which repository owns simulation, presentation, narrative, and shared capabilities.
- [Record and event provenance](docs/RECORD_PROVENANCE.md) — identity, event lineage, and the difference between live data, fixtures, and canon.
- [Story and campaign coordination](docs/STORY_COORDINATION.md) — StoryBuilder boundaries, historical scale, and continuity workflow.
- [CiAi integration](docs/CI_AI_INTEGRATION.md) — repository checks, policy reporting, and the deployment gate.
- [Implementation status](docs/IMPLEMENTATION_STATUS.md) — verified, source-checked, planned, and blocked work.
- [UML and use-case inventory](docs/UML/README.md) — view coverage, provenance, and visitor goals.
- [Use cases](docs/UML/USE_CASES.md) — visitor goals and evidence.

## Evidence classes

- **Verified** — built/run against a named revision, with reproducible steps.
- **Source-checked** — inspected in source, but not executed.
- **Conceptual** — an illustrative model or design proposal, not a claim about current behavior.
- **Fixture** — synthetic data used to demonstrate presentation or schema.

## Documentation policy

The source is authoritative for implementation claims. raWWar owns soldier behavior and consequences; StoryBuilder owns fictional continuity and campaign composition; this repository owns soldier-domain explanation and archive presentation. Diagrams and visuals state whether they are source-derived, runtime-captured, human-authored, or conceptual.

The shared [FSM_COS Documentation Standard](https://github.com/TrentBest/TheSingularityWorkshop.FSM_COS/blob/master/DOCUMENTATION_STANDARD.md) is normative for the Workshop reader journey, evidence discipline, UML inventory, and verification expectations.
