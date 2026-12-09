# SURPS Sourcebook Consumer Handoff

**Status: exploratory notes only. This repository is not a SURPS sourcebook authoring or registration authority.**

## Purpose and ownership

SURPS means **Singularity Universal Roleplaying System**. It is the shared roleplaying ontology for worlds, entities, attributes, capabilities, agency, behavior, interactions, consequences, and history. The same underlying system should support sourcebooks, tabletop play, interactive play, and immersive digital experiences.

SURPS owns shared roleplaying semantics, accepted rules, book discovery/selection, composition, canonical book content, and registration. Domain repositories own their implementations and may contribute material through SURPS's accepted process. SingularitySoldiers consumes accepted SURPS definitions and presents them in a soldier-focused application. raWWar remains authoritative for operational simulation entities, orders, outcomes, and persistent consequences. StoryBuilder owns fictional history, campaigns, characters, and canon.

The canonical SURPS repository is [TheSingularityWorkshop.SingularityUniversalRoleplayingSystem](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem). Its sourcebook schema, registry, and contribution contract still need to be established. Tracking issue: [SURPS #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19). Do not invent global book IDs, claim registration, or duplicate SURPS's registry.

## Paper-and-pencil equivalence

Every rules-bearing chapter must make the same playable meaning available in both modes:

| Concern | Tabletop / paper record | Digital experience |
|---|---|---|
| Identity | Character sheet and stable written identifier | Persistent entity identity and dossier |
| Time | Turn, phase, timestamp, or scene marker | Simulation clock and event sequence |
| Capability | Explicit trait, skill, qualification, or adjudicated evidence | Structured capability and evidence |
| Permission | Written authority, role, order, or constraint | Enforced authorization and command context |
| Action | Declared intent, method, and adjudication | Input/command interpreted by owning runtime |
| Outcome | Recorded result and reason | Authoritative simulation event |
| Consequence | Updated sheet, log, or campaign record | Persistent state/event projection |
| Uncertainty | Stated procedure and human adjudication | Explicit model plus visible provenance |

A computer may automate arithmetic and bookkeeping; it must not make tabletop procedure unknowable. A paper player must be able to resolve the same fictional question using stated rules and records. No numeric scale, damage tier, attribute formula, or action procedure is declared here unless sourced from accepted SURPS rules.

## Warfare sourcebook hierarchy

LOD is depth/specialization, not priority.

- **LOD 1 — Warfare:** organized and contested force, service, conflict, authority, logistics, capability, consequence, and historical interpretation.
- **LOD 2 — Wars and participants:** distinct historical or fictional wars, forces, institutions, participants, and theaters. Distinguish documented history, accepted fiction, proposal, and open question.
- **LOD 3 — Campaigns and battles:** connected strategic/operational arcs, battles, formations, and participating organizations. StoryBuilder owns fictional continuity; raWWar owns simulated outcomes.
- **LOD 4 — Operations and missions:** bounded objectives, assignments, participants, constraints, events, and consequences.
- **Cross-cutting references:** weapons, vehicles, equipment, doctrine, training, logistics, medicine, fortifications, communications, and technology. These serve multiple eras and LODs.

Piracy, resistance, insurgency, banditry, privateering, policing, and other contested uses of force belong in the warfare conversation when scope warrants them. Their legal and moral status must be described in context.

## Candidate scope questions for SURPS (not a local publishing plan)

All entries are **proposed**, not registered or accepted SURPS publications.

| Candidate | Scope | Contribution | State |
|---|---|---|---|
| The Soldier: Identity, Service & Readiness | Identity, assignment, authority, capability, readiness, equipment, sustainment, service record | SURPS-owned book; domain input from raWWar and consumer examples from SingularitySoldiers | Exploratory local notes only |
| Military Organizations & Command | Factions, services, units, command relationships, authority, attachments, orders | SURPS book; implementation facts from owning domains | Candidate scope only |
| Training, Doctrine & Qualification | Learning, practice, evaluation evidence, qualifications, doctrine, readiness | SURPS book; evidence/contracts from Gestures and raWWar | Candidate scope only |
| Arms, Equipment & Sustainment | Equipment roles, condition, maintenance, supply, transport, medical support | SURPS book; authoritative details from owning domains | Candidate scope only |
| Warfare Across Eras | Technology, institutions, doctrine, logistics across periods | SURPS book; StoryBuilder provides continuity-reviewed fictional context | Candidate scope only |
| Irregular & Asymmetric Warfare | Piracy, resistance, insurgency, banditry, clandestine and asymmetric conflict | SURPS book; domain and narrative sources retain their ownership | Candidate scope only |

A prior local manuscript at `docs/sourcebooks/THE_SOLDIER.md` is retained only as unregistered exploratory input for the SURPS owner to accept, reject, or relocate. It is not a SURPS book and is no longer part of the visitor-facing site.

## Authoring and acceptance gates

1. Establish canonical book identity and registration format before assigning global IDs.
2. Declare one accountable owner, participating repositories, scope, dependencies, deliverables, and acceptance criteria per book.
3. Cite sources for historical claims; label fictional proposals and unresolved continuity questions.
4. Identify which repository owns each implementation-facing concept.
5. For every rule, publish both tabletop procedure and digital interpretation; identify simplifications explicitly.
6. Test representative procedures with a paper example and a digital fixture or simulation example.
7. Record proposed, authored, reviewed, tested, and accepted as distinct states. A file existing is not acceptance.
8. Keep book selection, ownership/entitlement, purchase, and rule activation separate. This repository does not own shop behavior or prices.

## Consumer-side next work

- Obtain the canonical SURPS reader/discovery contract from issue #19.
- Replace local authored book content with registered SURPS content or generated artifacts once the contract exists.
- Keep only the application-side discovery, rendering, provenance, and navigation adapter here.
- Consume StoryBuilder references for fictional/campaign context; do not author competing canon.
- Consume raWWar identities/events only after a source-derived read contract exists.
