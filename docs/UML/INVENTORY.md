# UML Coverage Inventory

**Target:** SingularitySoldiers repository  
**Revision basis:** initial revival implementation on `development`  
**Analysis scope:** repository documentation and static browser assets; no C# source, compiled runtime, or simulation trace.

| View / artifact | Status | Evidence class | Notes / next step |
|---|---|---|---|
| Domain model | Required | Human-authored / conceptual | [Domain](../DOMAIN.md); validate vocabulary against raWWar source |
| Architecture / component boundaries | Required | Human-authored / conceptual | [Architecture](../ARCHITECTURE.md); arrows are intended flow, not API calls |
| Data model / dossier projection | Required | Planned | Define only after raWWar source contract; current JS records are UI fixtures |
| Data lineage / provenance | Required | Human-authored target contract | [Record provenance](../RECORD_PROVENANCE.md) |
| State / lifecycle | Required | Planned | Requires source-backed soldier lifecycle and transition owners |
| Sequence diagrams | Planned | Not yet applicable | No implemented raWWar-to-archive integration sequence |
| Activity / control flow | Planned | Not yet applicable | No nontrivial soldier runtime algorithm in this repository |
| Use cases | Required | Human-authored | Add actor/goal/preconditions/outcome/failure evidence per use case |
| Deployment / runtime topology | Not applicable for current slice | Reason recorded | Static site has no server, database, API, or service nodes; Pages topology only after deployment |
| Per-type class/UML neighborhoods | Not applicable for current slice | Reason recorded | No declared C# types or compiled contracts in this repository |
| MicroBundle inventory | Not applicable for current slice | Reason recorded | No locally defined or consumed MicroBundles |
| Requirements / test traceability | Required | Planned | Map domain requirements to fixture tests and future raWWar integration tests |
| Decision / constraint records | Required | Human-authored | Ownership, evidence, and canon constraints are recorded in architecture/provenance docs |

## Provenance and regeneration

- **Source-derived:** none currently.
- **Reflection-derived:** none currently.
- **Runtime-captured:** none currently.
- **Human-authored:** domain, architecture, provenance, and story coordination documents.
- **Conceptual:** hierarchy and intended system-boundary illustration.

No UML generator or repository-wide source inventory is currently implemented. This inventory is itself the record of deliberate scope; it must be updated when C# source, data contracts, MicroBundles, or runtime integration are introduced.
