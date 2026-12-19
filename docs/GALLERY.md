# Gallery

**A soldier is a person in a system, not a unit icon.** The visitor enters an archive outpost, explores its terminals, and then inspects the detailed personnel records behind the exhibits.

## Exhibit 01 — Archive Outpost

**Status: first-person browser prototype; review pending.**

A skippable five-beat arrival introduces the domain, ownership boundaries, fixture status, and exploration controls. The visitor enters a ray-cast browser environment, moves with WASD or arrow keys, turns with the arrow keys, and left-clicks a terminal in view to open an in-world dossier projection.

The three terminals introduce identity and belonging; capability, authorization, and readiness; and service, memory, and StoryBuilder continuity. The visitor can leave each projection for the corresponding personnel, organization, systems, or story reference.

**It proves:** a local browser-only first-person teaching environment and bounded terminal interactions are implemented in source.

**It does not prove:** live raWWar simulation, authoritative soldier records, Renderer/Visualize integration, physics-backed movement, or StoryBuilder data integration. The terminal records are authored explanations and the associated dossiers remain synthetic fixtures.

## Exhibit 02 — Personnel archive

**Status: fixture-driven initial implementation.**

The searchable archive presents synthetic soldier dossiers. It demonstrates identity, organizational chain, assignment, authority/permissions, qualification evidence, readiness dimensions, equipment condition, sustainment, behavior snapshot, and service timeline. Dossiers also expose explicit time-bounded relationship edges (separate from hierarchy), a fixture-level record-lineage envelope, and service-event evidence with stable fixture IDs, source labels, status, and a supersession example. Search and category filters keep the selected dossier synchronized with the visible result set; an empty result set clears the dossier rather than leaving a hidden person displayed.

**It proves:** the static interface can organize and explain a soldier-domain consumer projection, including relationship edges, fixture provenance, and correction lineage.

**It does not prove:** raWWar implements these fields, the records exist in a simulation, the fixture envelope is an upstream schema, or the UI is connected to live data.

## Exhibit 03 — Organizational chain

**Status: conceptual model.**

`Faction → Sub-faction → Organization → Facility / Unit → Individual`

The hierarchy teaches where a soldier belongs. Temporary attachments, command relationships, and task assignments require separate relationship edges.

## Exhibit 04 — Capability and readiness

**Status: conceptual model with fixture examples.**

The exhibit separates qualifications (evidence-backed capability), authorization (permission to act), readiness (contextual availability), and equipment state (what is actually assigned and serviceable).

## Exhibit 05 — Service and memory

**Status: conceptual model with fixture events.**

The timeline distinguishes operational events from later interpretation and narrative perspective. Corrections and disputes retain provenance rather than silently rewriting history.

## Exhibit 07 — Systems Atlas and Consumer Guide

**Status: source-checked architecture and visitor-facing developer guide.**

The [Systems Atlas](../integration.html) maps domain ownership across raWWar, FSM_API, Gestures, Physics, SURPS, StoryBuilder, Renderer, Visualize, GUI, and CreatorNetwork. The [Consumer Guide](../consumer-guide.html) explains the six-stage application pattern: discover, validate, adapt, compose, present, and fail visibly.

**It proves:** the repository now teaches its consumer/integration role and makes upstream ownership and missing-contract gates inspectable.

**It does not prove:** any live package/API integration, external data feed, or backend connection. All listed relationships remain explicitly source-gated.

## Exhibit 09 — Kublai’s Yuan Host: riverine campaign reconstruction

**Status: local first-person historical reconstruction; source review and browser/accessibility QA pending.**

Open [imperial-host.html](../imperial-host.html) directly from the archive entrance or from [Soldiers Across Time](../history.html). The current scene is a 2D ray-cast first-person prototype, not the spatial 3D target. It focuses on the opening phase of Kublai Khan’s Southern Song conquest (1274–1276; completed in 1279), with exactly three inspectable landmarks: command and mixed contingents; river fleet and shipwrights; supply, siege, and transport. WASD moves, arrow keys move forward/back or turn, and on-screen touch controls provide movement and turning. Persistent Field Notes buttons provide direct keyboard access without first-person navigation. Closing a note restores focus to its originating Field Notes button or canvas landmark target. The source-attributed semantic topics and evidence limitations are documented in the [Yuan Host Semantic Scene Model](YUAN_HOST_SCENE_MODEL.md).

**It proves:** a local schematic first-person exhibit, three inspectable teaching landmarks, source-linked Field Notes, and keyboard focus restoration are present in source.

**It does not prove:** a surveyed historical camp layout, a measured force count, live raWWar events, StoryBuilder canon, or any live Renderer/Visualize integration. The visible camp, vessels, and distant formations are illustrative reconstructions. Historical claims and the source-attributed 1274 levy are scoped in [the historical research brief](HISTORICAL_EXPERIENCE.md).

## Reproduce

Open [history.html](../history.html) for the historical arrival, [imperial-host.html](../imperial-host.html) for the Yuan Host field reconstruction, [outpost.html](../outpost.html) for the archive outpost, or [index.html](../index.html) for the personnel archive. These exhibits use local HTML, CSS, and JavaScript only. The outpost supports keyboard movement and turning; mouse interaction opens the terminal currently under the reticle.

For validation, run `python scripts/validate_site.py`. All people and service events in the initial exhibit are fictional fixtures.

## Field manual

The visitor-facing [Field Manual](../field-manual.html) summarizes the domain, ownership boundaries, evidence classes, and StoryBuilder continuity rules in a Pages-compatible HTML document. The full maintainer documentation remains in the repository's Markdown reference set.


## Exhibit 06 — Training Barracks: Marching and facing

**Status: local browser training prototype; package and VR integration not implemented.**

Open [barracks.html](../barracks.html). The trainee begins a visual cadence drill, alternates left and right foot inputs using the on-screen controls or F/J keys, and responds to facing calls with LEFT, RIGHT, FRONT, or ABOUT. The formation bay shows translucent squad ghosts, the player's marked position, ghost-foot cues, and a facing arrow. Cadence can be adjusted from 60 to 120 BPM. The module reports step accuracy and streaks.

**It proves:** the browser prototype contains a local drill controller, visual metronome, alternating-foot input, scripted facing calls, and formation guidance in source.

**It does not prove:** integration with the Workshop Gestures package, raWWar soldier behavior, a physical locomotion model, VR tracking/haptics, or formal drill certification. The instructor sequence and scoring are illustrative teaching logic.

The [Training Barracks architecture](TRAINING_BARRACKS.md) defines the intended ownership boundary: SingularitySoldiers owns the training lesson and presentation; Gestures should own reusable gesture/behavior primitives only where its real source contract supports them; raWWar owns authoritative soldier movement and simulation outcomes.


## Exhibit 08 — Soldiers Across Time

**Status: local visitor-facing cinematic/timeline prototype; historical source review pending.**

Open [history.html](../history.html). The approximately 27.5-second opening uses five beats aligned to StoryBuilder's Arrival, Purpose, Composition, Proof, and Handoff grammar. Six distinct silhouettes represent the ancient Near East, classical Mediterranean, medieval Eurasia, early modern, industrial, and contemporary eras; they are deliberately not presented as uniform references. Six source-backed case studies follow: Neo-Assyrian siege infantry, a first-century Roman legionary, a Yuan campaign participant, Turkman-style armored cavalry, a British infantryman in 1914, and a British soldier in a 2014 equipment comparison. Each card links to a museum, scholarly, or national-museum source and avoids claiming a universal uniform. The archive then transitions into the Kublai Yuan campaign exhibit. The page is explicit that the eras are entry points, not universal depictions of entire civilizations.

**It proves:** a skippable, local cinematic sequence, historical archive navigation, and source links are implemented in source.

**It does not prove:** comprehensive historical coverage, scholarly peer review, or a final visual reconstruction of any one historical soldier.


## Exhibit 08 — Human Military History Observatory foundation

**Status: domain, machine-readable content contract, and first visitor atlas UI implemented; browser/device review pending.**

The [Human Military History Observatory page](../atlas.html) introduces eleven connected research lenses and loads the source-grounded reconstruction catalog. The [domain charter](HUMAN_MILITARY_HISTORY_ATLAS.md) defines a linked, multi-scale historical model spanning people, institutions, service, campaigns, material culture, logistics, health, society, geography, technology, consequences, and memory. It explicitly avoids imposing one universal periodization on all regions. The versioned [reconstruction profile schema](../contracts/historical-reconstruction-profile.v1.schema.json) defines a reusable time- and place-bounded content contract. The [catalog](../data/historical-reconstruction-catalog.v1.json) currently contains one source-checked Yuan Southern Song campaign profile with six claim-level assertions and source locators.

**It proves:** a versioned profile contract and first claim/source-linked catalog entry exist; the Yuan profile explicitly limits its temporal/geographic scope and prohibits unsupported spatial inferences.

**It does not prove:** comprehensive world-history coverage, independent scholarly review, a profile authoring UI, automated full JSON Schema validation, a claim-management workflow, live operational records, or provider-backed spatial reconstruction. The catalog validator currently checks JSON validity, profile/claim identity, claim-to-source references, and the no-geometry-without-design invariant.
