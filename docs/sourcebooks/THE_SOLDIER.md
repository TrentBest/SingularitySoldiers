# The Soldier: Identity, Service & Readiness

<small>Singularity Universal Roleplaying System — domain sourcebook draft</small>

**Publication state:** Draft / proposed contribution  
**Domain owner:** SingularitySoldiers  
**Related authorities:** SURPS (shared roleplaying semantics); raWWar (operational simulation); StoryBuilder (fictional history and canon)  
**Rules status:** Rules-neutral draft. No numeric mechanics, attributes, skill formulas, damage scales, or qualification procedures are asserted as accepted SURPS rules.

## Reader's promise

A soldier is not a miniature weapon platform or a bundle of combat statistics. A soldier is a person situated in an organization, entrusted with responsibilities, shaped by training and experience, constrained by authority and circumstance, equipped and sustained by others, and remembered through records and perspectives.

This book provides a structured way to describe that person consistently across tabletop campaigns, digital simulations, and narrative archives.

## 1. The person

A useful soldier record separates stable identity, display identity, affiliation, assignment, and history. A display name may change; a callsign may be reassigned; a person may transfer organizations. Historical records preserve which identity and relationship applied at the time.

**Tabletop:** write a stable character identifier and record dated changes to name, callsign, affiliation, and assignment.  
**Digital:** retain stable identity and time-bounded relationship records; render the current view without erasing history.

## 2. Organization and belonging

A useful starting hierarchy is:

**Faction → Sub-faction → Organization → Facility / Unit → Individual**

This is an organizing aid, not a universal family tree. Temporary attachments, joint task forces, command relationships, and specialist support links may cross the hierarchy. Record them as relationships with a purpose and effective period.

Do not infer command authority from proximity in an organizational chart. Membership, assignment, reporting relationship, and authority to issue a particular order are different facts.

**Tabletop:** identify the character's organization and unit; record temporary attachment or command relationships separately.  
**Digital:** represent relationships explicitly and preserve their source and effective dates.

## 3. Role, authority, and orders

A role describes responsibilities. Authority describes which decisions or actions a person is permitted to direct or perform under stated conditions. An order is an instruction issued by an identifiable authority in a context.

- Rank or title is not a complete permission model.
- Qualification does not automatically grant authorization.
- An order is not proof it was received, understood, obeyed, or successfully executed.
- Command relationships may be temporary, delegated, limited, or contested.
- Rules, law, policy, mission constraints, and situational limits can affect an action.

**Tabletop:** note who issued the order, to whom, what it asks, its scope, and stated constraints. Resolve uncertainty using the accepted SURPS core procedure once confirmed.  
**Digital:** the owning simulation validates authority and records issuance, receipt, response, and outcome as distinct facts.

## 4. Capability and qualification

Capability is what a person can do. A qualification is evidence that a defined standard has been met or recognized. Experience may inform capability, but it is not automatically a credential.

A qualification record should identify the subject and qualification; the standard; evidence from training, activity, or evaluation; the recognizing authority; effective period and expiry/suspension/revocation; and any permissions that a separate authority explicitly grants.

A story beat, dramatic success, or interface score must not silently award a qualification.

**Tabletop:** write the qualification, evidence, evaluator, and date in the service record.  
**Digital:** store evidence and recognizing authority with the qualification; do not infer permission unless an explicit rule or authority maps it.

## 5. Readiness is contextual

Readiness is not one universal yes/no value. It depends on the person, assignment, equipment, support, environment, and current orders.

A person may be qualified but unavailable; present but not authorized; medically fit but missing required equipment; equipped but awaiting transport or support; prepared for one assignment but not another.

Any readiness assessment states what is assessed, for which task, at what time, under which assumptions, and by whom.

**Tabletop:** record the assessment and constraints affecting the current scene; update when circumstances change.  
**Digital:** calculate or report readiness from source-owned dimensions and display assessment time and provenance.

## 6. Equipment and sustainment

Equipment is not just a list of carried objects. Track whether it is assigned, carried, installed, stored, or available; serviceability, damage, maintenance, and configuration; ammunition, energy, consumables, and expenditure; medical, repair, transport, communications, and resupply support; and the person or organization accountable for each record.

Ownership, assignment, physical possession, and operational availability are not interchangeable.

**Tabletop:** use an equipment and supply ledger with condition and changes recorded at meaningful points.  
**Digital:** read authoritative inventory and condition from the owning system; preserve event provenance.

This book does not define weapon statistics, vehicle performance, damage tiers, or economic values. Those belong to accepted SURPS rules and the repositories that own the relevant domain data.

## 7. Behavior, intent, and physical consequence

Observed state is not intent. Intent is not an order. An order is not an executed action. An animation is not proof of physical success.

Describe an action through the actor and observed state; intent or objective; authority and constraints; chosen method; environment and physical conditions; resulting event and consequences.

The actual decision procedure belongs to accepted SURPS rules and the simulation/behavior packages that implement it. Physics owns physical interaction and consequences; raWWar owns authoritative soldier simulation. This sourcebook describes concepts without inventing an implementation API.

**Tabletop:** state intent, relevant constraints, adjudication, and outcome in the scene log.  
**Digital:** preserve the distinction between input, decision, state transition, physical result, and recorded event.

## 8. Service, memory, and provenance

A service history is a sequence of sourced assertions, not a biography that can be freely rewritten. Distinguish official operational event, personal recollection, unit/institutional history, later narrative interpretation, and disputed or corrected assertion.

Corrections preserve the prior assertion and explain why it was superseded. Different perspectives may disagree while referring to the same underlying event. Source and status remain visible.

StoryBuilder owns fictional canon, chronology, characters, campaigns, and scenes. raWWar owns actual simulation events and consequences. SingularitySoldiers presents the soldier-focused view and preserves links to those authorities.

**Tabletop:** keep a dated service log and label rumors, memories, and accepted campaign facts separately.  
**Digital:** link each fact to a stable event or narrative record ID and display its source, status, and observation time.

## 9. Character creation and advancement

This draft does not define character-generation math, attribute costs, skill ranks, advancement points, or injury mechanics. Those must come from accepted SURPS core rules and selected sourcebooks.

When those rules are available, a soldier character should be assembled from explicit choices: identity and background; organization and service context; role and responsibilities; capabilities and qualifications; relationships and obligations; equipment and sustainment context; history and current readiness.

Advancement follows the system's stated evidence and progression procedures. A digital character creator may automate prerequisites and bookkeeping, but it must expose the same meaningful choices and constraints to a tabletop player.

## 10. Referee and designer guidance

1. Establish who is present and how each person is identified.
2. Establish affiliations, assignments, and relevant authority.
3. State the objective and constraints.
4. Identify relevant capabilities and evidence without treating them as automatic permission.
5. Check readiness, equipment, and support for this task.
6. Resolve actions using accepted SURPS core rules.
7. Record what actually happened separately from what was intended.
8. Preserve consequential changes and provenance.
9. Let campaign narrative interpret events without rewriting operational facts.

## Glossary

| Term | Meaning |
|---|---|
| Identity | Stable reference to an individual across changing display details and relationships |
| Affiliation | Membership or association with an organization |
| Assignment | Time-bounded responsibility or posting |
| Authority | Permission or recognized power to direct or perform an action |
| Capability | Capacity to perform an action under stated conditions |
| Qualification | Evidence that a defined standard has been met or recognized |
| Readiness | Contextual assessment of suitability and availability for a task |
| Sustainment | Support enabling continued activity: supply, maintenance, transport, medical care, and related services |
| Provenance | Source, status, and lineage of a recorded claim |

## Open design questions

- Which accepted SURPS core terms and character sheet fields are normative?
- How does the core system represent time, uncertainty, contested authority, and group action?
- Which capability/qualification concepts are shared rules, and which are domain-specific reference data?
- How should a tabletop referee record a disputed event and later correction?
- Which raWWar source types and stable identifiers will support an interoperable soldier record?

These questions remain open until resolved against authoritative SURPS and raWWar sources.
