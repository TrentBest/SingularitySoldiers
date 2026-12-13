# Yuan Host Semantic Scene Model

**Status: conceptual, source-attributed content model.** This is an Experience-owned description of what the Yuan Host exhibit needs to communicate. It is not a spatial scene, renderer input schema, surveyed camp plan, StoryBuilder canon record, or Visualize API payload.

## Why this model exists

The current `imperial-host.html` exhibit is a 2D ray-cast canvas prototype with three inspectable landmarks. Replacing it with spatial 3D should not begin by inventing coordinates or scattering historical claims through renderer-specific meshes. The historical meaning should remain stable and inspectable while a provider-owned runtime eventually supplies spatial representation.

This document separates three concerns:

1. **Historical semantics — owned here.** Claims, source attribution, scope, uncertainty, and the relationships the visitor should understand.
2. **Spatial realization — not yet implemented.** Geometry, placement, scale, camera, lighting, navigation collision, and hit testing require a reviewed scene design and supported provider contract.
3. **Visitor presentation — owned here.** The sequence of explanations, evidence panels, accessible direct access, and handoffs.

## Evidence and scope

The exhibit's first window is the opening phase of Kublai Khan's Southern Song conquest (1274–1276); the conquest was completed in 1279. The research brief identifies Yiming Ha's 2024 UCLA dissertation as a modern study of Yuan military mobilization, military households, garrisons, and the transformation of the Mongol military system in China. It identifies Christopher P. Atwood's *Encyclopedia of Mongolia and the Mongol Empire* as the source for the reported 1274 levy of 100,000 men.

The 100,000 figure is a source-attributed campaign levy. It is not an empire-wide census, a count of troops at a particular camp or battle, a measured formation, or evidence for an unqualified “largest army ever” claim. The exhibit must not turn this number into a visible crowd count.

The current source notes also describe riverine military power, Korean and Jurchen shipbuilding expertise, and a multi-ethnic campaign force that included Mongol, Uighur, Chinese, Korean, and other participants. These are research leads for the scene, not permission to invent individual biographies, exact unit strengths, camp coordinates, vessel specifications, or formation layouts. Historical source review remains a release gate.

## Semantic elements

| Stable local key | Visitor meaning | Evidence class | Source / limitation |
|---|---|---|---|
| `campaign-window` | The opening phase of the Yuan Southern Song campaign, 1274–1276; conquest completed in 1279 | Source-attributed historical context | Historical Experience brief; retain the distinction between campaign phase and completion date |
| `command-and-coordination` | Command attributed in the current research notes to Bayan Chingsang and Aju; command is a coordination relationship, not a documented pavilion floor plan | Source-attributed historical context; source review pending | Yiming Ha (2024), as cited in Historical Experience; do not invent command-room geometry or undocumented conversations |
| `mixed-contingents` | A multi-ethnic imperial campaign system rather than a uniform ethnic formation | Source-attributed historical context; source review pending | Yiming Ha (2024), as cited in Historical Experience; do not imply equal numbers, a single standardized uniform, or a complete roster |
| `riverine-mobility` | River transport and naval capability were part of the campaign system | Source-attributed historical context; source review pending | Yiming Ha (2024), as cited in Historical Experience; no named vessel or exact fleet count is established here |
| `shipbuilding-specialists` | Korean and Jurchen specialists contributed to Yuan naval construction | Source-attributed historical context; source review pending | Yiming Ha (2024), as cited in Historical Experience; do not invent individual shipwright identities or exact workshop locations |
| `campaign-sustainment` | Food, equipment, repair, transport, siege expertise, intelligence, and coordination across land and water are essential dimensions of a large campaign | Interpretive synthesis | Explain as campaign-system requirements; do not present a specific depot layout, supply rate, or siege-engine inventory as established |
| `1274-levy-reference` | Atwood's reported 100,000-man levy in 1274 | Source-attributed numerical claim | Atwood (2004), as cited in Historical Experience; display with date, attribution, and campaign scope; never encode as geometry or a headcount |

The local keys above are identifiers for this document's semantic topics only. They are not operational IDs, StoryBuilder destination IDs, raWWar event IDs, or provider scene IDs.

## Relationships the visitor should understand

- Command and coordination organize a campaign involving multiple contingents and capabilities.
- Riverine mobility complements land movement; it is not a decorative backdrop.
- Shipbuilding specialists contribute to the naval capability that supports movement along waterways.
- Sustainment connects people, equipment, transport, repair, intelligence, and siege expertise across land and water.
- Numerical claims require a visible source, date, scope, and uncertainty statement; they do not define the scale of the reconstructed camp.

These are explanatory relationships, not a claim that every edge has a fully reconstructed historical chronology or precise geography. If later research changes an attribution, retain the earlier claim and record the correction rather than silently replacing it.

## Spatial realization contract — intentionally incomplete

The semantic model does **not** assign positions, dimensions, orientations, elevations, distances, terrain, shoreline shape, camp boundaries, building footprints, vessel dimensions, or navigation paths. No surveyed or sufficiently evidenced site plan has been established in the current research brief.

A future spatial scene must therefore:

- keep each visible landmark linked to its semantic key and source note;
- label illustrative geometry and composite reconstruction where evidence does not determine form or placement;
- avoid using the 100,000 levy figure as a visual population count;
- avoid representing schematic formations as measured historical deployment;
- distinguish evidence-backed relationships from artistically chosen proximity;
- preserve direct-access explanations independently of FPS navigation;
- provide a non-WebGPU or non-3D fallback and keyboard/touch access;
- keep historical content independent of any provider-specific renderer data format.

## Provider boundary and current integration status

Visualize's Soldier Field runner currently publishes a same-origin, versioned observer API for the fixed scene `soldier-field.exoskeleton` in `soldier-field.world`. It validates observer pose, perspective projection, viewport dimensions, readiness, and multiple observer identities. This is a useful, tested observer contract, but it does **not** accept a new Experience-owned scene graph, landmark catalog, mesh package, or historical-scene payload.

Renderer owns representation policy; Visualize owns visualization execution and its provider contracts. SingularitySoldiers owns this scene's historical semantics and visitor teaching flow. Do not copy the Soldier Field renderer, submit Yuan Host landmarks to its fixed scene as though they were compatible, or claim a provider-backed 3D path until a suitable scene-content contract and tested consumer route exist.

## Readiness ledger

| Concern | Current state |
|---|---|
| Historical semantic topics and evidence boundaries | Documented here; source review still required |
| Current three landmark explanations | Implemented in the 2D ray-cast prototype |
| Source-to-landmark traceability | Source URLs are present in the prototype; formal claim-level review remains open |
| Spatial geometry and placement | Not designed; no coordinates asserted |
| Generic provider scene-content submission | Not available in the inspected Visualize observer API |
| Observer pose/projection contract | Available for the fixed Soldier Field scene only |
| StoryBuilder destination ID and canonical route | Pending StoryBuilder assignment; none invented |
| Desktop/mobile, keyboard, screen-reader, and touch acceptance | Pending |
| Pages deployment | Not dispatched; existing readiness gates remain in force |

## Research references

Use the source list and claim-scoping rules in [Historical Experience](HISTORICAL_EXPERIENCE.md) as the bibliography of record:

- Yiming Ha, *Taming the Army: Military Mobilization, Empire-building, and the Mongol Transformation of China, 1264–1644 CE* (UCLA PhD dissertation, 2024).
- Christopher P. Atwood, *Encyclopedia of Mongolia and the Mongol Empire* (2004), Qubilai and Song conquest entries.

These references are research starting points. Before publication, review the relevant passages and record the exact claim-to-source support in the historical research notes.
