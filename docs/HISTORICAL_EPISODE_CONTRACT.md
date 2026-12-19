# Historical Episode Contract

## Purpose

The historical reconstruction profile answers **what historical context can we responsibly describe?** The episode contract answers **what does the visitor do, learn, and experience inside that context?** They are related, but not interchangeable.

- A reconstruction profile owns temporal/geographic scope, historical claims, sources, uncertainty, actors/institutions, reconstruction limits, and provenance.
- An episode owns chapter progression, learning objectives, player-loop intent, evidence links, accessibility requirements, and playability gates.
- StoryBuilder owns authored scene/beat identity, revisioning, fictional framing, and continuity. It does not supply historical evidence or a renderer scene graph.
- Renderer, Visualize, Physics, GUI, and the selected host retain their Workshop capability boundaries. The episode contract is provider-neutral.

## Versioned contract

- Schema: `contracts/historical-episode.v1.schema.json`
- Concept template: `data/episodes/the-next-shift-roman.v1.json`
- Schema identifier: `singularity-soldiers.historical-episode.v1`
- Narrative input: `storybuilder.authored-scene-beat.v1`

The episode references a reconstruction profile by stable `profileId` and historical claim IDs. It does not copy source claims into episode data. Evidence links explain why a claim informs a chapter or action.

## Evidence classes and activation

Every player-loop action declares an evidence class:
- `documented` or `scholarly-interpretation`: must link to profile claims and sources.
- `reconstruction`: a bounded representation inferred from reviewed evidence; must link to the claims that constrain it.
- `gameplay-abstraction`: an interaction or learning mechanic, not a claim that the historical institution used that exact mechanic.
- `fictional-framing`: authored connective material; must remain visibly identified as fiction.
- `unknown`: an explicit gap, not permission to invent.

Actions remain `concept-only` or `blocked-pending-source-review` until the selected context and evidence have been reviewed. A playable episode requires a source-reviewed profile, accepted StoryBuilder scene revision, provider/host proof, historical review, narrative review, and accessibility review. The schema encodes that release gate.

## The Next Shift template

The template records the intended journey:
1. Singularity Lab arrival and inspection.
2. Experiment incident and historical arrival.
3. A bounded shift loop with orientation, observation, inspection, asking, preparation, duty, response, handover, and evidence debrief.

It deliberately has no Roman profile ID, date, place, unit, role, shift duration, ration quantities, orders, dialogue, or event IDs. Those are not known until a specific context is selected and source-reviewed. The template is not playable and does not claim a Roman reconstruction exists.

## Validation

The site validator checks the episode schema identity, template structure, profile/claim references, action activation rules, and the cross-field playability gate. These structural checks complement the JSON Schema; they are not represented as a complete general-purpose JSON Schema 2020-12 validator.
