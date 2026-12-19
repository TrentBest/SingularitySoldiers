# Living Soldier Experience — the Bunnies Pattern, Applied Correctly

**Status:** architecture direction and consumer design; not an implementation or live integration claim.  
**Owner:** SingularitySoldiers for historical interpretation, consumer composition, and visitor experience.  
**Operational authority:** raWWar, only through a documented and tested read contract.

## The design cue

“Singularity Bunnies, but soldiers” is a useful product analogy: visitors should encounter a living, inspectable system rather than a static gallery of character models. The analogy is not permission to copy the rabbit simulation or transfer its domain ownership.

SingularityBunnies is a native, deterministic population-simulation proving ground. Its current development source includes stable identities, fixed-tick advancement, seeded movement, age and energy lifecycle, Wandering/Resting behavior, optional reproduction, immutable snapshots, and aggregate telemetry. Its observer-computation note describes a Renderer Event Horizon adapter that classifies snapshots across all five representation values and carries preferred update frequency as metadata. That adapter does **not** yet throttle simulation work or emit a Renderer frame. The Bunnies browser exhibit remains a separate small simulation; its O(N²) separation is not the native population-scale path. Its 100/1,000/10,000/100,000 benchmark ladder is opt-in, and no 100k performance claim should be repeated until an actual benchmark artifact has been produced and reviewed.

Useful source checkpoints:
- [SingularityBunnies domain charter and current progress](https://github.com/TrentBest/SingularityBunnies/issues/1)
- [Bunnies observer-relative computation design](https://github.com/TrentBest/SingularityBunnies/blob/development/docs/OBSERVER_COMPUTATION.md)
- [Bunnies deterministic movement implementation](https://github.com/TrentBest/SingularityBunnies/blob/development/src/SingularityBunnies.Core/RabbitPopulation.cs)
- Bunnies development checkpoint reviewed for this design: `6c8737d9430675a7c87ab62861068827971cc848`.

## The critical ownership distinction

A soldier population is not a second Bunnies population.

- **raWWar** owns operational soldier identity, organization, assignment, orders, behavior, authoritative world state, simulation time, events, and persistent consequences.
- **SingularitySoldiers** consumes documented source records, validates provenance and freshness, composes read-only application views, explains the human and institutional meaning, and presents the experience.
- **Renderer** owns observer-relative relevance, Event Horizon selection, representation policy, and visual-work selection.
- **Visualize** owns supported scene/frame manifestation and backend execution.
- **Physics** owns physical state and consequences in the simulation that uses it.
- **FSM_API / FSM_COS / Gestures** are consumed only where their actual public contracts are adopted by the owning runtime; this repository must not invent per-soldier runtime objects or duplicate those packages.
- **StoryBuilder** owns authored narrative intent, fictional framing, scene/beat identity, and continuity—not historical evidence, operational state, geometry, or rendering execution.

The consumer must not create a parallel soldier simulation, write authoritative outcomes, or make synthetic fixtures look live. A missing upstream contract is a visible unavailable state, not an invitation to invent one.

## Translate the pattern, not the rabbit mechanics

| Bunnies proving-ground idea | Soldier-domain interpretation | Consumer rule |
|---|---|---|
| Stable rabbit identity | Stable soldier identity plus time-bounded organization, assignment, and relationship identities | Preserve upstream IDs and source revisions; never mint a substitute operational identity |
| Population lifecycle | Service, deployment, assignment, readiness, injury/recovery, separation, and recorded outcomes | Use only lifecycle events and semantics established by raWWar; do not infer enlistment, death, or service status |
| Wandering / resting behavior | Intent, current state, orders, permissions, constraints, and observed action | Show source-owned state separately from inferred intent and narrative interpretation |
| Energy and reproduction | Readiness dimensions, fatigue, sustainment, equipment condition, medical support, replacement, and reinforcement | Do not map rabbit energy to a soldier health bar or invent universal numeric meters |
| Position and movement | Source-backed location, formation, task assignment, transport, and spatial relationships | Coordinates, scale, formation, and movement require an upstream contract or an explicitly illustrative reconstruction |
| Immutable snapshots and aggregate telemetry | Versioned read snapshots, event history, unit summaries, readiness/sustainment aggregates, and as-of timestamps | Keep scope, freshness, source identity, event ordering, and uncertainty visible |
| Deterministic replay | Reproducible scenario/event replay where the authoritative simulation exposes it | Never claim deterministic replay from a static fixture or a narrative reconstruction |
| Observer-relative horizons | Individually inspectable people nearby; team/unit context nearby; aggregate formations and campaign systems at distance | Consume Renderer policy; do not duplicate Event Horizon selection or turn visual refresh cadence into simulation time |
| Scale benchmarks | Separate simulated people, observed records, selected representations, and rendered instances | Measure each layer independently; no population or frame-rate claim without reproducible evidence |

The analogy does **not** mean soldiers wander, rest, reproduce, age, or consume energy according to rabbit rules. The mapped concepts are design questions, not interchangeable mechanics.

## A living observatory at multiple scales

The visitor should be able to move between scales without losing the provenance of what is being shown:

1. **Person:** inspect identity, role, qualifications, current source-reported state, equipment, service record, and the evidence behind each fact.
2. **Team / task group:** understand complementary roles, attachments, authority, task assignment, dependencies, and time-bounded relationships.
3. **Unit / organization:** inspect readiness dimensions, sustainment, capability distribution, recorded activity, and known gaps without implying a single oversimplified readiness score.
4. **Force / campaign:** explore chronology, geography, logistics, movement, institutions, and consequences through source-backed aggregates and explicit reconstruction labels.
5. **Human consequences:** connect service records to care, family/community, civilian impact, loss, recovery, and later remembrance where evidence supports those perspectives.

A selected person or nearby interaction may justify detailed presentation. Distant groups may be represented by aggregates when the source provides valid aggregate data. An aggregate is not a fabricated crowd, and a rendered proxy is never an authoritative soldier.

## Keep the two experience tracks distinct

### Historical immersion — The Next Shift

The Roman episode is a source-grounded historical reconstruction owned by SingularitySoldiers. Its current Vindolanda dossier is a candidate, not a selected playable context. Tablet evidence may support a bounded work-detail or construction task, but it does not yet establish an individual player identity, complete duty sequence, shift duration, or handover.

The first historical vertical slice must remain narrow and evidence-led. Any local simulation used to make the lesson playable must be explicitly classified as reconstruction or gameplay abstraction. It must not be described as a live raWWar soldier feed, and it must not import modern operational assumptions into Roman history.

### Operational soldier companion

A separate future exhibit may observe raWWar's living operational population through its authoritative read contract. It can show current people, assignments, unit relationships, orders/events, and consequences as they actually exist in the simulation. Until raWWar publishes a stable read contract and sample fixtures, the personnel archive remains a synthetic consumer demonstration.

These tracks may share visitor navigation, evidence presentation, interaction patterns, and rendering infrastructure. They must not share invented identities, chronology, state, or claims.

## Observer-relative presentation contract

The Bunnies observer-computation work suggests a useful presentation model, but SingularitySoldiers remains a consumer:

- Request or receive only supported, versioned source snapshots and event records.
- Preserve stable identity, source revision, observation time, event order, and provenance in every application projection.
- Let Renderer determine observer-relative representation through its public contracts.
- Let Visualize manifest only a scene/frame payload accepted by its documented host/backend contract.
- Keep selected-person interaction tied to the authoritative source record; do not treat a visual proxy as a simulation entity.
- Display aggregate values only when the upstream source defines their scope and meaning.
- If an upstream source is stale, missing, incompatible, or unavailable, show that state explicitly and retain the last-known timestamp where permitted.

No Bunnies adapter, Renderer API, Visualize browser API, WebPage lifecycle, or scene payload should be copied or guessed. The current WebPage and Visualize integration findings remain the gates documented in [Workshop Stack Review](WORKSHOP_STACK_REVIEW.md) and [issue #2](https://github.com/TrentBest/SingularitySoldiers/issues/2).

## Required upstream contract before live population work

The raWWar consumer contract must be derived from source and tests. At minimum, review whether it defines:

- stable soldier, organization, unit, assignment, relationship, and event identities;
- schema/version negotiation and compatibility behavior;
- snapshot scope, simulation/as-of time, observation time, and freshness;
- event ordering, correction/supersession, and replay semantics;
- read authorization and failure behavior;
- source-defined aggregate counts and their population/time scope;
- spatial coordinate frame, units, and observer/query semantics if spatial inspection is supported;
- representative fixtures and tests covering unavailable, stale, partial, and incompatible data.

SingularitySoldiers should then implement a narrow read-only adapter and application projection, with tests for identity preservation, event ordering, provenance, freshness, correction handling, and aggregate reconciliation. No write path is implied.

## StoryBuilder and Pages

StoryBuilder should compose the visitor journey around capabilities that actually exist: arrival, orientation, person/team/unit inspection, evidence/provenance, consequences, and handoff/debrief. Its authored-scene-beat contract supplies stable narrative identity and intent; it does not supply soldier facts, simulation events, geometry, or rendering.

The current StoryBuilder #39 thread contains SingularitySoldiers-authored requests for a reusable historical narrative pattern and a proposed Lab-to-arrival scene. No StoryBuilder-authored response or accepted scene revision has yet been observed. Keep the request open without claiming acceptance or inventing a beat mapping.

Pages should eventually demonstrate a real source-backed experience, not a static crowd or a disconnected JavaScript simulation. Deployment remains behind the existing exact-head, artifact, browser/device/accessibility, historical review, StoryBuilder, and owner-approval gates.

## Implementation status

- **Implemented in SingularitySoldiers:** historical archive, Yuan Host prototype, synthetic personnel archive, training prototype, reconstruction-profile and episode contracts, evidence/provenance documentation, and the source-checked architecture/host review.
- **Not implemented here:** live raWWar soldier reads, an authoritative soldier population, a multi-scale live unit/force exhibit, a provider-backed spatial 3D host, or a complete Renderer-to-Visualize scene path.
- **Blocked by upstream proof:** raWWar read contract; supported WebPage Experience registration/lifecycle; generic Experience-owned Visualize scene ingestion; and accepted StoryBuilder scene/route contribution.
- **Not authorized by this design:** ADP enrollment, branch mutation, package publication, or Pages deployment.

## Next engineering sequence

1. Keep the Roman episode source review and the operational raWWar consumer work as separate tracks.
2. Continue the Vindolanda tablet/source reconciliation before selecting the historical episode.
3. Obtain and verify the raWWar read contract before implementing a live soldier adapter.
4. Prove the WebPage host and Visualize scene-content seam against their owners' source/tests; do not build a parallel host or renderer.
5. Define the person → team → unit → force visitor progression using source-backed examples and honest aggregate semantics.
6. Map accepted StoryBuilder beat IDs only after an authored proposal and revision are actually available.
7. Validate the actual Pages artifact and complete browser/accessibility review before requesting deployment approval.
