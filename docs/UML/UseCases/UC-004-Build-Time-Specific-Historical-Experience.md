# UC-004 — Build a Time-Specific Historical Experience

**Status:** Domain use case; current Yuan profile is source-checked, while reusable authoring and spatial realization remain planned.

## Actor

Historical researcher, educator, exhibit author, or experience designer.

## Goal

Create a bounded, source-grounded profile that can be presented through one or more learning experiences without confusing evidence, interpretation, reconstruction choices, fiction, or simulation.

## Preconditions

- A historical question, period, region, institution, campaign, or person is identified.
- Research sources can be recorded with enough metadata to evaluate their scope.
- The exhibit owner has authority to publish the material and disclose its limitations.

## Main flow

1. Define the profile's temporal and geographic scope, including precision and uncertainty.
2. Identify the relevant people, institutions, practices, technologies, and social context.
3. Create claim-level assertions and link each to one or more sources and exact locators where possible.
4. Record contested interpretations, counterevidence, unknowns, and exclusions.
5. Choose an experience mode: evidence exhibit, interpretive reconstruction, operational model, educational scenario, or counterfactual.
6. Declare what visual or interactive choices are supported, schematic, composite, or unknown.
7. Define visitor learning objectives and accessible interaction paths.
8. Validate the profile against the versioned reconstruction contract.
9. Publish only after editorial review appropriate to the claims and intended audience.
10. Preserve corrections and superseded claims rather than silently overwriting history.

## Alternate and failure flows

- **Insufficient sources:** retain the profile as researching or unknown; do not fill gaps with invented details.
- **Conflicting sources:** represent the disagreement and its scope; do not manufacture consensus.
- **Uncertain geography:** use an approximate region or composite label; do not invent precise coordinates.
- **Fictional framing requested:** reference StoryBuilder-authored material separately and label it as fiction.
- **Operational event referenced:** require an authoritative raWWar identity/source; otherwise retain an explicit unresolved placeholder.
- **Spatial provider unavailable:** publish a source-first non-FPS exhibit; do not claim provider-backed 3D.
- **Correction discovered:** append a correction with provenance and preserve the earlier assertion.

## Postconditions

- A stable, versioned profile exists.
- Every material factual claim has a source or an explicit unknown/contested status.
- Scope, uncertainty, exclusions, reconstruction mode, and prohibited inferences are visible.
- The profile can be rendered through multiple presentation forms without binding historical meaning to a renderer-specific schema.

## Evidence and implementation boundary

The first catalog entry, yuan-southern-song-1274-1276, is source-checked against passages documented in docs/HISTORICAL_EXPERIENCE.md and docs/YUAN_HOST_SCENE_MODEL.md. The reusable profile schema and catalog are committed artifacts. A profile authoring UI, automated JSON Schema validator, claim-review workflow, complete global atlas, and provider-backed spatial reconstruction engine are not yet implemented.
