# The Next Shift — Playable Historical Immersion

Status: experience concept and implementation contract proposal  
Owner: SingularitySoldiers  
Narrative coordination: StoryBuilder  
Historical evidence owner: SingularitySoldiers  
Operational simulation owner: raWWar, only where an authoritative contract exists

## Product premise

The Human Military History Observatory should not stop at browsing historical profiles. Its signature Pages experience is a playable, first-person journey in which a visitor is unexpectedly displaced from the Singularity Lab into a source-grounded historical role.

The first episode is **The Next Shift: Roman Soldier**. The player begins as a modern visitor/research participant in the Singularity Lab. A controlled experiment fails. The player's point of view is displaced into the body and immediate circumstances of a Roman soldier. The first objective is deliberately modest and human: understand the situation and make it through the next shift.

This is an educational survival-and-observation game, not a power fantasy, battle simulator, or glorification of military violence. The core challenge is learning how to function inside a historically specific system with incomplete information.

## Preliminary Roman context research

[Roman context candidate: Vindolanda and the First Cohort of Tungrians](ROMAN_CONTEXT_CANDIDATE_VINDOLANDA.md) records a promising source-rich candidate, including Tab. Vindol. 154, while preserving unresolved dating/garrison questions and the absence of a verified individual shift role. This is research reconnaissance only: the episode template remains unselected and non-playable.

## Machine-readable episode model

The first versioned episode contract is defined in [HISTORICAL_EPISODE_CONTRACT.md](HISTORICAL_EPISODE_CONTRACT.md), with its [JSON Schema 2020-12](../contracts/historical-episode.v1.schema.json) and [concept-only Roman episode template](../data/episodes/the-next-shift-roman.v1.json). The template records the Lab arrival, incident/arrival, and next-shift learning loop without selecting a Roman date, place, unit, role, or duty routine.

The episode references a source-grounded reconstruction profile and claim IDs rather than duplicating historical assertions. StoryBuilder scene/revision identity is a separate authored input. The template remains non-playable until historical review, StoryBuilder acceptance, provider/host proof, and accessibility review all pass. This is data-contract groundwork, not a running game or Pages deployment.

## Experience pillars

1. **Embodied context.** The player learns by looking, listening, moving, handling, asking, and making decisions in a place—not by reading a wall of exposition.
2. **Ordinary life matters.** Food, water, equipment, fatigue, shelter, weather, duty rotations, relationships, hierarchy, health, and logistics are first-class gameplay.
3. **Evidence remains visible.** The experience distinguishes documented facts, reasonable reconstruction, contested interpretation, unknowns, and fictional framing.
4. **Consequences teach.** Decisions reveal constraints and trade-offs. Failure should teach, not shame or sensationalize.
5. **Many lives, many histories.** The episode framework must support different periods, regions, institutions, roles, and civilian perspectives without flattening them into a universal timeline.
6. **Reusable systems.** Historical profiles drive episode configuration; game mechanics and rendering remain separate from evidence records.

## Opening sequence: Singularity Lab incident

### Beat 1 — Arrival

The player enters a functioning Singularity Lab, not a conventional menu. Instruments, displays, a test chamber, observation stations, and diegetic controls establish the Workshop world. A researcher introduces the experiment: a bounded observation of a historical context.

### Beat 2 — Purpose

The player is invited to participate in a controlled transfer/observation protocol. The briefing explains that the system is intended to preserve the observer's separation from the historical subject.

### Beat 3 — Composition

The player can inspect the apparatus and the target profile. The initial target is a Roman military context, but the exact date, region, unit, and role must be fixed by a reviewed reconstruction profile before historical details are presented as fact.

### Beat 4 — Incident

The experiment destabilizes. The Lab's familiar sounds and geometry distort; the player loses the expected observer separation. Avoid a long exposition dump. Communicate the failure through spatial cues, interrupted dialogue, alarms, and a loss of familiar controls.

### Beat 5 — Historical arrival

The player wakes in a Roman soldier's circumstances. The transition must be legible and visceral, but not graphic. The interface is initially sparse. The player must infer where they are and what is expected.

### Beat 6 — First objective

A clear diegetic objective appears: **MAKE IT THROUGH THE NEXT SHIFT.** The player is not asked to win a battle or rewrite history. They need to orient themselves, understand the routine, and survive the ordinary demands of the role.

## Episode one: The Next Shift

The first playable slice should be narrow, complete, and replayable. It should represent one historically bounded context—not an all-purpose "Roman army" composite.

### Player loop

- Orient: identify location, time-of-day cues, immediate needs, and nearby people.
- Observe: inspect equipment, clothing, food, water, structures, tools, written/symbolic cues, and routines.
- Ask and listen: learn from role-appropriate people; dialogue must be authored as reconstruction, not fabricated historical quotation.
- Prepare: attend to plausible duties and needs supported by the selected profile.
- Perform: complete a bounded watch/shift routine with time, fatigue, trust, and resource constraints.
- Respond: handle a small number of historically plausible interruptions chosen only after source review.
- Handover: communicate the state of the post and pass responsibility to the next shift.
- Debrief: return to the Lab and inspect which details were documented, inferred, disputed, or invented for playability.

### Candidate mechanics

| System | Player-facing expression | Evidence requirement |
|---|---|---|
| Time and duty | Shift clock, routine, handover | Period- and role-specific evidence |
| Fatigue and rest | Attention, pace, recovery choices | Avoid unsupported numerical claims |
| Food and water | Provisioning, ration choices, access | Context-specific logistics sources |
| Equipment | Inspect, maintain, carry, report | Material culture and archaeological/visual evidence |
| Social trust | Learn routines, ask for help, cooperate | Clearly label reconstructed dialogue |
| Orders and hierarchy | Understand authority and obligations | Unit/institution-specific evidence |
| Environment | Weather, terrain, light, shelter | Site- and season-specific support |
| Health and care | Recognize needs and seek help | Medical evidence; avoid modern assumptions |
| Handover | Report, account, transfer responsibility | Role-specific routine evidence |

These are candidate mechanics, not claims that every Roman unit or period used the same routines. Avoid invented universal values such as exact fatigue meters, ration quantities, shift lengths, or penalties unless supported by the selected context or clearly marked as gameplay abstraction.

## Game structure and progression

- **The Lab:** persistent hub, experiment framing, episode selection, research debriefs, and replay.
- **Historical episodes:** each is tied to a versioned reconstruction profile and its sources.
- **Shift chapters:** bounded playable objectives within an episode.
- **Perspective paths:** where evidence supports them, replay a context through another role (for example, support, medical, command, civilian, or opposing perspective).
- **Research discoveries:** unlock source notes, artifact views, maps, timelines, and uncertainty explanations—not combat power.
- **Context mastery:** progression measures understanding of systems, evidence, and consequences rather than kills or domination.
- **Failure and replay:** allow safe restart, pause, accessibility alternatives, and a debrief explaining what the player learned.

## Historical integrity and ethical rules

- Never invent a real person's biography, dialogue, order, unit strength, event, or precise location and present it as fact.
- Every episode must identify date range, geography, institution/unit where known, role, sources, claims, uncertainties, and reconstruction limits.
- Keep real-world history separate from StoryBuilder fictional canon. Fictional connective tissue must be labeled.
- Do not imply that a generic Roman soldier represents all Roman soldiers, regions, centuries, or social positions.
- Include civilians and affected communities in the broader atlas; do not make military experience the only valid lens.
- Avoid celebratory scoring for killing, cruelty, conquest, or suffering.
- Use failure to illuminate historical constraints and human consequences.
- Never use unsupported modern assumptions as historical fact.

## Technical ownership boundaries

- SingularitySoldiers owns episode definitions, historical claims, source provenance, educational objectives, player-facing experience, and the game loop.
- StoryBuilder owns authored narrative grammar, fictional framing, continuity, and authored scene/beat contracts. It does not supply historical evidence.
- Renderer/Visualize/Physics provide spatial presentation and simulation capabilities only through their supported contracts. Do not introduce a third-party renderer or copied local rendering stack as a production substitute.
- raWWar owns operational soldier simulation identities/events only after its authoritative consumer contract is available. This episode can begin with a local, explicitly synthetic teaching simulation; it must not pretend to be a live raWWar feed.
- SURPS may later provide authored tabletop-style uncertainty or outcome resolution only after its canonical sourcebook/reader contract is verified.

## Data contract direction

Each playable episode should reference a reconstruction profile by stable ID and version. The episode configuration should add game-specific content without changing historical claims:

- episode ID and version;
- reconstruction profile ID and version;
- start location and player role, each with evidence references and confidence;
- scene landmarks and interactables;
- objectives and completion conditions;
- candidate interruptions and their evidence references;
- game abstractions, clearly marked as such;
- dialogue/narrative beat IDs and fiction status;
- accessibility and alternate-control paths;
- debrief mapping from gameplay elements back to claims, sources, and uncertainties.

Do not put renderer-specific meshes, physics payloads, or StoryBuilder canon into the historical profile itself.

## Vertical-slice acceptance criteria

1. A visitor can enter the Lab and understand the experiment's purpose without reading external documentation.
2. The experiment incident transitions into a first-person historical episode with clear player agency.
3. The player can orient, inspect, interact, pause, and exit using keyboard and an accessible non-FPS path.
4. The player can complete a short, bounded shift loop with at least three meaningful non-combat decisions.
5. The episode's presented historical claims are traceable to the selected profile and sources.
6. Reconstruction, gameplay abstraction, fiction, and unknowns are distinguishable in the debrief.
7. The episode is usable with reduced motion and does not depend on audio alone.
8. The game remains playable when optional upstream integrations are unavailable.
9. Static site validation checks episode references, objective IDs, evidence links, and accessibility declarations.
10. No Pages deployment is performed until exact-head validation and user approval.

## Immediate implementation sequence

1. Select and source-review one precise Roman context (date, location, unit/role) before writing period-specific details.
2. Create a versioned episode schema that references the existing historical reconstruction profile.
3. Author the Lab-to-incident-to-arrival cinematic as StoryBuilder-compatible beats.
4. Build the first complete shift loop with a small number of evidence-backed interactions.
5. Add a debrief that connects player experience to claims, sources, and uncertainty.
6. Validate the vertical slice and request browser/device/accessibility review before deployment.
7. Generalize the episode contract only after the first slice proves the pattern.

## Explicit non-goals for the first slice

- A complete Roman Empire simulator.
- A large open-world battlefield.
- A combat-first progression system.
- A claim of universal Roman military routine.
- Live raWWar integration without its contract.
- A production 3D implementation that bypasses the Workshop rendering stack.
- Automatic historical dialogue or generated facts without source review.


---

## Architecture gate — superseding implementation assumptions

**Important:** this document began as a product concept before a full Workshop stack review. It is not an approved implementation architecture, and its candidate mechanics must not be read as permission to build a conventional browser game.

The source-checked ownership map, current integration gaps, and required technical reconnaissance are now recorded in [Workshop Stack Review](WORKSHOP_STACK_REVIEW.md). That review governs technical planning wherever this concept document is less precise.

In particular:

- The current HTML/CSS/JavaScript Pages artifact and 2D ray-cast Yuan Host are prototypes, not the target immersive runtime.
- Do not implement the Lab, historical camp, or shift simulation as a standalone JavaScript game engine or introduce a third-party renderer.
- FSM_API owns state-machine primitives; the selected host owns the update loop and lifecycle. FSM_COS composes capabilities only when dynamic MicroBundle composition is actually needed.
- Renderer owns observer-relative representation and visual work policy; Visualize owns image/scene manifestation; Physics owns physical consequences. Renderer refresh cadence must not become authoritative gameplay cadence.
- GUI.Core provides the semantic tree and Hub root, with partial Blazor/WPF manifestations. GUI's intended execution-host / Gui.Execute contract is not yet implemented; do not assume it can host the game today. Its in-world manifestation must be proven through the selected concrete host and supported GUI/spatial contracts.
- StoryBuilder authored beats supply narrative intent and identity, not historical evidence, geometry, or runtime execution.
- Visualize already has a versioned browser frame envelope and an initial WebGPU backend, but the backend is currently limited to one indexed non-instanced draw. The exact host and complete Experience-owned multi-object scene-ingestion/lifecycle path remain unresolved. Resolve SingularitySoldiers issue #2 against the existing contract and inspect provider source/tests before implementing a spatial scene.
- CiAi integration is not declared for this repository: .ciai/repository.json currently has adp: null, observerProfile: null, and no declared dependencies. Do not assume ADP orchestration.
- Pages remains manual-only, undeployed, and gated by exact-head validation, browser/device/accessibility review, historical review, StoryBuilder acceptance, and explicit owner authorization.

The first implementation milestone is therefore **architecture and provider-contract proof**, not the Roman shift itself. Once the Workshop scene, host, state, GUI, physics, and evidence paths are source-verified, the first playable vertical slice can be designed against those real contracts.


---

## Living-system design reference

The wider soldier observatory should feel like a living, inspectable system rather than a static character gallery. The comparative design is recorded in [Living Soldier Experience](LIVING_SOLDIER_EXPERIENCE.md), using SingularityBunnies as a pattern reference while preserving the critical distinction: raWWar owns operational soldier simulation; SingularitySoldiers is a read-only consumer and historical interpreter. The Roman Next Shift remains a separate, source-grounded reconstruction track and must not be represented as a live raWWar population.
