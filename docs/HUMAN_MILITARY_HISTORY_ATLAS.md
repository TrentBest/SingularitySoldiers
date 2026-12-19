# Human Military History Observatory

**Status: domain architecture and content model; historical coverage is intentionally incomplete.** This document defines the full intended domain of SingularitySoldiers. It does not claim that a complete world history, live data feed, spatial 3D renderer, or reconstruction engine already exists.

## Mission

SingularitySoldiers is an explorable, source-grounded observatory of the people and systems involved in military service across human history. It is an homage to the historical record—not an endorsement of war or a celebration of suffering.

The project studies how organized force and military service intersect with political authority, society, technology, logistics, geography, medicine, economics, culture, individual lives, and long-term consequences. It should help visitors understand a particular time and place, compare carefully chosen contexts, and eventually recreate bounded historical experiences for education, research, simulation, and creative work.

The unit of presentation is not only the battle. It can be a person, family, community, unit, institution, campaign, technology, supply network, medical system, landscape, treaty, occupation, resistance movement, demobilization, or act of remembrance.

## The atlas is not one universal timeline

A single sequence of ancient / medieval / modern eras is a useful orientation device but a poor global historical model. Period names and boundaries differ by region, discipline, and source tradition. Some societies and military systems overlap across labels that textbooks present as consecutive.

The atlas therefore uses multiple linked temporal views:

- **Global orientation:** a high-level navigational spine that helps visitors find a period without claiming that all regions changed at the same pace.
- **Regional chronologies:** independently sourced periodization for regions, states, cultures, and maritime/continental systems.
- **Institutional timelines:** the emergence, transformation, coexistence, and dissolution of military institutions.
- **Campaign and event windows:** bounded episodes with explicit start/end uncertainty and source attribution.
- **Personal and community lifelines:** service, family, displacement, captivity, recovery, return, remembrance, and civilian experience where evidence exists.
- **Technology and practice timelines:** development, adoption, diffusion, local adaptation, obsolescence, and contested attribution.

Dates must preserve calendar, precision, and uncertainty. A year range is not automatically an exact operational date. BCE/CE, regnal years, local calendars, approximate archaeological dating, and disputed chronologies must not be silently normalized into false precision.

## Domain dimensions

| Dimension | What visitors should be able to understand |
|---|---|
| People and identity | Named and unnamed participants, roles, biographies where evidenced, demographic limits, and whose voices are absent |
| Organization and authority | States, polities, alliances, units, command, recruitment, conscription, service obligations, law, and legitimacy |
| Service and experience | Training, daily routines, discipline, pay, status, family ties, deployment, leave, captivity, injury, survival, and return |
| Conflict and operations | Causes, objectives, campaigns, engagements, occupations, resistance, ceasefires, and outcomes—without reducing history to tactics |
| Material culture | Clothing, armor, weapons, tools, animals, vehicles, ships, fortifications, communications, and maintenance |
| Logistics and economy | Food, water, forage, transport, roads, ports, industry, labor, finance, supply, repair, and environmental constraints |
| Health and care | Medicine, sanitation, disability, trauma, rehabilitation, burial, missing persons, and care systems |
| Society and civilians | Families, communities, displacement, labor, law, belief, dissent, resistance, and civilian harm |
| Geography and environment | Terrain, climate, waterways, seasonality, settlement, resource access, and environmental change |
| Knowledge and technology | Invention, adaptation, diffusion, production, doctrine, training, and the limits of what evidence can establish |
| Consequences and memory | Political and social aftermath, reconstruction, accountability, memorialization, contested memory, and historical interpretation |

These dimensions are lenses, not mutually exclusive categories. A visitor should be able to follow a supply route into a campaign, from a campaign into a unit, from a unit to a person's service record, and from that record to the sources and later interpretations.

## Evidence model: claims, not just bibliographies

Every meaningful historical assertion should be represented as a claim with its own provenance. A source may support one part of an exhibit and not another. A source list attached to an entire page is not sufficient claim-level traceability.

Use the repository evidence classes consistently:

- **Primary-source evidence:** a contemporary artifact, document, image, testimony, material object, or record. Its origin, date, custody, translation, and limitations still require evaluation.
- **Secondary-source evidence:** later scholarly or institutional work interpreting primary evidence.
- **Scholarly interpretation:** a reasoned synthesis, including a named disagreement where interpretations differ.
- **Contested:** a claim for which material disagreement or uncertainty is itself historically important.
- **Unknown / not established:** the honest state when the evidence does not support a confident assertion.
- **Reconstruction choice:** an explicit artistic or interaction decision, not a historical fact.
- **Fictional framing:** optional StoryBuilder-authored fiction, visibly separated from the real-world record.

Do not make a source's authority contagious: citing a respected work does not validate every sentence or every visual detail in an exhibit. Store the exact passage/page/figure where possible, the claim it supports, the source's own scope, and any counterevidence or qualification.

Absence of evidence is not proof of absence. A missing name is not permission to invent a biography. A later memoir is not an unmediated transcript of the past. A museum object is not automatically representative of every person, region, or decade.

## Time-specific reconstruction profiles

A reconstruction profile is a bounded, reusable specification for a historically situated experience. It is the bridge between historical research and a future interactive realization.

Each profile must declare:

1. **Identity and scope:** stable profile ID, title, kind, research status, time window, calendar, precision, geography, and exclusions.
2. **Historical claims:** claim IDs, claim text, evidence class, source references, scope, confidence/uncertainty, and unresolved questions.
3. **People and institutions:** evidenced roles, organizations, relationships, and the limits of any roster.
4. **Place and environment:** named locations and geographic evidence; distinguish a known site from an approximate region or an invented composite.
5. **Material and practice:** evidenced objects, technologies, routines, logistics, and the source basis for each.
6. **Reconstruction policy:** what is evidence-backed, inferred, schematic, composite, or unknown; what the visual experience must not imply.
7. **Learning objectives:** what a visitor should understand and what the experience cannot demonstrate.
8. **Interaction affordances:** browse, compare, inspect, navigate, rehearse, or simulate; no interaction mode is mandatory.
9. **Provenance and revision:** source revision, review state, correction history, and links to prior assertions.

The versioned machine-readable contract is [historical-reconstruction-profile.v1.schema.json](../contracts/historical-reconstruction-profile.v1.schema.json). The Yuan campaign profile is the first source-checked example in [historical-reconstruction-catalog.v1.json](../data/historical-reconstruction-catalog.v1.json). It deliberately has no camp coordinates, measured formations, vessel dimensions, or invented geometry.

## From research to experience

```text
Research question
    ↓
Source collection and criticism
    ↓
Claim ledger + chronology + geography
    ↓
Reconstruction profile
    ↓
Experience brief + semantic landmarks
    ↓
Reviewed spatial / interactive realization
    ↓
Visitor learning + accessible alternatives
    ↓
Corrections, citations, and preserved revisions
```

Historical semantics must remain independent of renderer-specific meshes, shaders, scene graphs, or provider payloads. SingularitySoldiers owns what a landmark means and why it is shown. Renderer owns observer-relative representation policy; Visualize owns rendering execution and provider contracts. A provider integration is only real when a supported consumer path is implemented and tested.

The same profile can support multiple presentations: a source-first article, a timeline, an interactive map, a museum-style exhibit, a first-person environment, a tabletop scenario, or a simulation setup. A profile does not guarantee that every presentation is supported or that the underlying evidence is sufficient for a faithful reconstruction.

## Re-creation is not reenactment by assumption

"Recreate this time-specific experience" needs explicit modes:

- **Evidence exhibit:** inspect what sources establish, with no simulation claim.
- **Interpretive reconstruction:** explore a clearly labeled synthesis with visible uncertainty.
- **Operational model:** model specified processes only when data and assumptions are documented.
- **Playable educational scenario:** allow interaction under declared rules while separating game mechanics from historical evidence.
- **Counterfactual:** intentionally explore "what if" conditions, clearly marked as alternate history and never presented as what happened.

A visually convincing environment can still be historically weak. Visual fidelity, source confidence, interaction validity, and simulation validity are separate dimensions. Do not let a detailed model imply more certainty than the sources provide.

## StoryBuilder and fictional continuity

StoryBuilder contributes authored fictional framing, character/scene craft, campaign continuity, and shared visitor-experience grammar. It does not own real-world historical research and must not fill historical evidence gaps with canon.

A historical profile may reference a StoryBuilder scene or beat only through a stable identity and explicit fiction status. Historical claims retain their own sources. A character inspired by a documented social role is not a historical person. A fictional first-person monologue is not testimony.

The collaboration thread is [StoryBuilder issue #39](https://github.com/TrentBest/StoryBuilder/issues/39).

## Workshop ownership

| Domain | Owner |
|---|---|
| Real-world historical research, claim ledger, reconstruction profile, archive and visitor experience | SingularitySoldiers |
| Operational simulation identities, events, outcomes, and persistent consequences | raWWar |
| Fictional canon, characters, scenes, campaigns, continuity, authored narrative grammar | StoryBuilder |
| Roleplaying ontology, rules, sourcebook schema and authoritative books | SURPS |
| Shared gesture/behavior contracts | Gestures |
| State-machine primitives | FSM_API |
| Physical interaction and consequences | Physics |
| Observer-relative representation policy | Renderer |
| Rendering execution and provider scene/backend contracts | Visualize |
| Development orchestration and governed automation | CiAi / ADP |

A missing upstream contract is a blocker, not permission to create a competing implementation.

## Research and coverage strategy

Coverage should grow through reviewed case studies, not a false promise that one release can comprehensively represent every army, culture, conflict, and century.

A balanced research portfolio should deliberately seek:
- different regions and maritime/land environments;
- different forms of service, including conscripted, professional, auxiliary, militia, resistance, naval, air, and support roles;
- state and non-state organizations;
- named and unnamed participants;
- command, logistics, medicine, engineering, communications, intelligence, and civilian perspectives;
- periods with rich documentary evidence and periods where material/archaeological evidence dominates;
- victories, defeats, stalemates, occupations, withdrawals, peace, demobilization, and aftermath;
- experiences of people harmed by conflict, not only those who wielded authority.

Selection must not become a ranking of cultures or a spectacle of casualty totals. Coverage gaps should be visible so visitors can understand whose histories remain underrepresented.

## Acceptance criteria for each exhibit

- Every material factual claim has a claim-level source or is explicitly marked unknown/contested.
- Dates, locations, populations, and quantities retain scope and uncertainty.
- The exhibit separates history, interpretation, reconstruction choices, fiction, and simulation.
- Visuals do not imply unsupported uniforms, formations, dimensions, dialogue, demographics, or exact geography.
- The visitor can inspect evidence without requiring first-person controls.
- Keyboard, touch, reduced-motion, direct-access, and assistive-technology paths are part of the design.
- A correction preserves the earlier assertion and explains why it changed.
- Documentation, machine-readable declaration, Gallery, tests, and Pages experience describe the same actual state.

## Current implementation truth

Implemented today: a historical opening cinematic, six source-linked soldier case-study references, a source-checked Yuan campaign semantic model, and an interim 2D ray-cast field exhibit. The catalog currently contains one source-checked reconstruction profile. The global atlas, broad regional chronology, claim-management interface, reusable reconstruction authoring tools, live raWWar data, and provider-backed spatial 3D path are not yet implemented.

This is the domain target. The next increments should build reusable evidence and reconstruction infrastructure while expanding the exhibit portfolio—never by pretending that a broad title means broad historical coverage.
