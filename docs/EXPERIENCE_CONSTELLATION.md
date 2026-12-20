# The SingularitySoldiers Experience Constellation

**Status: portfolio vision and concept proposals. None of the concepts below should be represented as a playable release until its own implementation and acceptance evidence exists.**

## Product vision

SingularitySoldiers is a constellation of independently enjoyable experiences spanning human military history, contemporary service, near-future speculation, and far-future science fiction. It is not a single combat game with different era skins.

Each experience should have its own player fantasy, setting, role, decision loop, pacing, progression, and replay value. Some experiences may be short episodes; others may be longer campaigns, simulations, cooperative missions, training environments, or exploratory exhibits. A shared Workshop foundation should make them discoverable and portable without forcing them into one mechanical template.

The player's perspective is deliberately broader than combat. Service includes preparation, observation, movement, teamwork, maintenance, logistics, medicine, communications, engineering, navigation, recovery, command, and the human consequences of decisions.

## Portfolio principles

1. **Distinct player loops.** Every entry must explain what the player does repeatedly and why those decisions are interesting.
2. **People before spectacle.** Show the human systems around conflict and service. Do not turn suffering into a score or use casualty totals as entertainment.
3. **Historical honesty.** Historical settings require a bounded time/place/role, claim-level sources, uncertainty, and explicit reconstruction choices. A proposal is not evidence.
4. **Fictional freedom with clear labels.** Near-future and science-fiction settings may invent institutions, technologies, worlds, and events within declared fictional canon. They must never be confused with historical claims.
5. **Separate authorities.** SingularitySoldiers owns historical research, experience design, and consumer presentation. raWWar owns operational soldier simulation and persistent outcomes. StoryBuilder owns fictional canon and narrative grammar. SURPS owns roleplaying ontology and authoritative books.
6. **Reuse, don't fork.** Consume Experiences, FSM_COS, FSM_Execution, Gestures, Physics, Renderer, Visualize, GUI, SURPS, and host capabilities through their actual source-backed contracts. A missing contract is a blocker, not permission to invent an API.
7. **Portable identity.** The same canonical Experience should be consumable across AnyApp, WebApp, and MyVR. ServerApp and ConsoleApp are optional capabilities, not mandatory clients.
8. **Accessible by design.** Every first-person or spatial experience needs a useful non-FPS route, keyboard/touch support where relevant, reduced-motion behavior, pause/exit, and audio-independent information.
9. **Small complete slices.** Prefer a finished, testable experience loop over a huge empty world.
10. **Honest publication.** The development Pages preview may lead full acceptance, but it must label concept, synthetic, historical, fictional, and live capabilities accurately.

## Candidate experience families

These are proposals for research and design, not commitments to depict a universal chronology.

| Family | Example | Player role | Core loop | Evidence status |
|---|---|---|---|---|
| Ancient | The Next Shift | Soldier on a bounded shift | Orient → prepare → respond → hand over | Historical context must be selected and source-reviewed |
| Ancient | Walls, Roads & Water | Engineer / supply specialist | Inspect → plan → maintain → coordinate | Research proposal |
| Medieval / early modern | The Long Watch | Watch member | Observe → interpret → signal → coordinate | Setting unselected |
| Medieval / early modern | Siegeworks | Engineer / quartermaster | Assess → allocate → repair → adapt | Setting unselected |
| Sail / industrial | Below the Waterline | Crew specialist | Inspect → maintain → navigate → sustain | Ship, route, and era require research |
| Sail / industrial | Signal & Steam | Signaler / logistics coordinator | Receive → prioritize → route → verify | Setting unselected |
| Modern | Ready Room | Trainee / instructor | Prepare → rehearse → coordinate → debrief | Educational concept; context review required |
| Modern | After the Signal | Recovery / support specialist | Assess → care → restore → reconnect | Educational concept; context review required |
| Near future | Human in the Loop | Human-machine team lead | Observe → authorize → intervene → account | Fictional |
| Near future | Broken Lifeline | Recovery coordinator | Diagnose → prioritize → repair → sustain | Fictional |
| Far future | Far Watch | Deep-space crew | Monitor → investigate → preserve → hand over | Science fiction |
| Far future | First Footfall | Planetary expedition specialist | Survey → secure → build → steward | Science fiction |
| Far future | Orbital Rescue | Rescue crew | Locate → stabilize → extract → recover | Science fiction |

## Data-driven portfolio contract

The visitor portal is rendered from [experience-portfolio.v1.json](../data/experience-portfolio.v1.json), validated against [experience-portfolio.v1.schema.json](../contracts/experience-portfolio.v1.schema.json). Each proposal carries a local planning ID, era family, classification, player role/fantasy, repeatable loop, meaningful decisions, replay hooks, session target, readiness, accessibility path, host targets, and optional brief.

These local IDs are deliberately not canonical Experiences IDs, bundle handles, versions, or digests. All entries remain `concept`; the catalog validator rejects duplicate IDs, unknown era families, missing briefs, and unsupported release statuses. The portfolio is a discovery/planning contract, not a competing runtime manifest. Add proposals by extending the catalog and schema, not by hand-authoring another disconnected card.

## What makes an experience

Each proposal should have a reviewable brief containing:

- Stable proposal identifier (local planning identity only until canonical Experiences publication exists).
- Historical / interpretive / fictional / speculative classification.
- Time setting, region, calendar precision, and scope—or an explicit fictional universe/timeframe.
- Player role, player fantasy, intended session duration, and core decision loop.
- Main systems, meaningful failure/recovery states, progression, cooperative possibilities, and replay hooks.
- Evidence/research readiness and unresolved questions for historical settings.
- StoryBuilder references for fictional canon, with explicit separation from historical evidence.
- Required and optional Workshop capabilities, each linked to a verified provider contract.
- Host targets, accessibility route, input modes, pause/exit, and audio-independent path.
- Acceptance tests and the evidence required to call it playable.

Do not create a local competing portable Experience manifest. The upstream Experiences repository owns canonical publication identity and manifest authority. Local proposal IDs are only catalog keys and must never be passed off as canonical Experience IDs, numeric bundle handles, versions, or digests.

## Recommended first portfolio slices

1. **The Next Shift:** a source-grounded historical episode once its exact Roman context is selected and reviewed. It proves that ordinary service and non-combat decisions can be compelling.
2. **A support-first experience:** a maritime, engineering, logistics, medical, or recovery loop selected only after its setting and scope are responsibly established. It demonstrates that SingularitySoldiers is not combat-only.
3. **A science-fiction experience:** an openly fictional expedition, deep-space watch, or orbital rescue. It allows imaginative world-building without pretending to be historical evidence.

These are portfolio priorities, not assertions that the experiences are implemented or approved for release.

## Roadmap and ownership

- **Historical observatory and research:** SingularitySoldiers issue #3.
- **First historical playable slice:** SingularitySoldiers issue #4.
- **Canonical portable Experience consumer:** SingularitySoldiers issue #5; upstream Experiences #74 and #55 remain publication/binding gates.
- **3D soldier arrival and provider consumer:** SingularitySoldiers issue #6.
- **Experience portfolio:** SingularitySoldiers issue #7.
- **Narrative grammar and fictional canon:** StoryBuilder owns authored canon; SingularitySoldiers owns experience consumer meaning and evidence.
- **Operational soldier state:** raWWar owns authoritative simulation data; no live feed is claimed until its read contract exists.
- **Rendering and physical behavior:** use Visualize, Renderer, Physics, and Gestures through supported contracts; do not copy their implementations.

## Publication model

The development branch is the active source and the GitHub Pages preview should be refreshed frequently after exact-head validation. master remains reserved for published package truth; NuGet publication is outside this work. Do not mutate master, publish packages, or delete branches as part of portfolio design.

## Visitor entry

The proposal portal is [Experience Constellation](../experiences.html). It labels every entry as a concept until implementation, review, and release evidence justify a stronger status.


## Expanded proposal slate — 2026-12-20

The catalog now contains 31 distinct proposals across six broad families. Additional ancient concepts cover river administration, Roman records, and frontier survey; medieval concepts cover port mediation, stewardship, and overland travel; industrial concepts cover dockyard coordination, telegraphy, and shift stewardship. Modern proposals include World War I archival/correspondence work, World War II maritime sustainment, Cold War civilian information, and support/evacuation planning. Near-future proposals explore resilient communications and accountable autonomy; far-future proposals explore shared orbital infrastructure and remote expedition sustainment.

Titles are design prompts, not claims that a particular historical episode has been selected or verified. Historical entries remain source-gated; educational support entries require expert review and are not medical or operational instruction; speculative entries remain explicitly fictional. All entries remain concepts and are not the canonical Experiences manifest.
