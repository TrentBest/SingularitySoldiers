# Soldier Domain

**Status: human-authored domain model.** This document defines the shape of the problem; it is not a claim that raWWar currently implements every field or subsystem.

## The central idea

A soldier is a persistent participant in an organization and a world. Identity, authority, capabilities, equipment, decisions, supply, and history are connected. A display model that reduces a soldier to a name, class, and loadout loses the relationships that explain what the person can do and why.

## Domain neighborhoods

| Neighborhood | Questions it must answer | Authoritative owner |
|---|---|---|
| Identity | Who is this individual? Which stable ID identifies them? | raWWar |
| Organization | Which faction, sub-faction, organization, facility, and unit do they belong to? | raWWar |
| Assignment | What role are they assigned, where, and for what period? | raWWar |
| Authority | Who may issue orders? What permissions, constraints, and rules apply? | raWWar |
| Capability | Which skills, qualifications, certifications, and proficiencies are demonstrated? | raWWar |
| Readiness | Are the person, equipment, and assigned role ready for the current task? | raWWar |
| Equipment | What is assigned, carried, installed, maintained, damaged, or expended? | raWWar |
| Behavior | What state, intent, context, constraints, and shared behaviors shape action? | raWWar + owning behavior/physics packages |
| Sustainment | What ammunition, energy, medical support, transport, maintenance, and supply are available? | raWWar |
| Service | Which deployments, activities, outcomes, injuries, and qualifications are recorded? | raWWar |
| Narrative | Which stories, perspectives, and interpretations are associated with verified events? | StoryBuilder |
| Presentation | How can a visitor inspect and understand this information? | SingularitySoldiers |

## Organizational hierarchy

Initial organizing model:

`Faction → Sub-faction → Organization → Facility / Unit → Individual`

This is a conceptual hierarchy to validate against raWWar's source and domain language. Temporary attachments, cross-unit task assignments, support relationships, and command relationships may not fit a single parent-child tree. Represent those as explicit, typed, time-bounded relationship edges rather than forcing every relationship into the hierarchy. The current dossier fixtures demonstrate this distinction; they do not define an upstream raWWar schema.

## Capability is earned evidence

A qualification is not merely a label attached for convenience. A robust record distinguishes its requirement, training/activity evidence, evaluation outcome, recognizing authority, effective period, expiry/suspension/revocation, and the operational permissions it enables.

Experience should derive from recorded activity and outcomes under the owning simulation's rules. A narrative scene must not silently grant a qualification or rewrite an operational record.

## Readiness is contextual

Readiness is not one universal boolean. It depends on assignment, current condition, equipment, support, environment, and governing orders. A person may be qualified but unavailable; equipped but not authorized; healthy but not mission-ready. Show dimensions and the source of each assessment.

## State, intent, and behavior

A soldier's current state is an observation at a particular simulation time. Intent describes what the soldier is trying to accomplish. Orders and permissions constrain available choices. Physical conditions and consequences constrain what can actually happen.

Do not confuse a state label with the decision process that produced it; an order with successful execution; a capability with permission; a visual animation with authoritative simulation state; or a narrative interpretation with an event record.

FSM_API may provide state-machine primitives where raWWar adopts them. Gestures may provide reusable behavior foundations. Physics owns physical interaction and consequences. Concrete runtime types must be demonstrated in source before this document names them.

## Service and memory

A soldier's history should be event-based and append-oriented where possible. Corrections preserve the prior assertion and record why it was superseded. Event identity, event time, source record, evidence class, status, and any supersession link should remain inspectable. A record may have multiple views: official record, personal recollection, unit history, and later cultural interpretation. Those views must point to their sources and must not overwrite one another. A consumer projection must distinguish an event from an interpretation of that event, and retain prior assertions when a correction arrives.

## Minimum useful soldier record

A future interoperable record should represent stable identity, display identity, organization and time-bounded assignments, role/authority/permissions, qualifications with evidence and effective dates, equipment assignment and condition, readiness dimensions and assessment time, current simulation state and observation time, service events and references, and provenance for every externally displayed fact.

This is a target schema checklist, not an implemented API. Derive the concrete schema from raWWar source and tests before versioning it as a contract.

## Non-goals

SingularitySoldiers does not own combat simulation, AI decision-making, physics, inventory truth, persistent world state, qualification awards, or authoritative event creation. It does not become a second soldier database or declare fictional story material to be operational fact.
