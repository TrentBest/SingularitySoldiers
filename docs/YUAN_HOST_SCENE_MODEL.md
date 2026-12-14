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

Atwood's Song dynasty entry (2004, printed p. 511) directly attributes the March 1274 offensive of 100,000 men to Qubilai, names Bayan Chingsang as commander, records Aju's intelligence report, identifies Uighur general Ariq-Qaya, and states that the Yuan navy was built by Korean and Jurchen shipwrights. The separate “Aju” entry (printed p. 6) describes Liu Zheng as a Song defector who initiated Mongol navy construction. These are distinct roles: Liu Zheng is credited with initiating the construction effort; Korean and Jurchen shipwrights are credited with building the navy. Atwood's Korea entry (printed p. 320) separately says Korean shipwrights largely built the Yuan navy. This supports a specific, source-attributed picture of a composite imperial campaign system; it does not establish the full ethnic roster or relative strength of every contingent. The exact passages have now been checked against the digitized reference. The broader institutional context in Yiming Ha's 2024 dissertation remains a research source, but it is not used as the direct citation for those shipbuilding or command claims. Do not infer individual biographies, exact unit strengths, camp coordinates, vessel specifications, or formation layouts.

## Semantic elements

| Stable local key | Visitor meaning | Evidence class | Source / limitation |
|---|---|---|---|
| `campaign-window` | The opening phase of the Yuan Southern Song campaign, 1274–1276; conquest completed in 1279 | Source-attributed historical context | Historical Experience brief; retain the distinction between campaign phase and completion date |
| `command-and-coordination` | Qubilai appointed Bayan Chingsang commander after Aju reported weakened Song defenses; Uighur general Ariq-Qaya operated in the campaign | Source-attributed historical context; Atwood passage reviewed | Atwood (2004), “Song dynasty,” printed p. 511; do not invent command-room geometry or undocumented conversations |
| `mixed-contingents` | The source describes Mongol Yuan forces, an Uighur general, and Korean and Jurchen shipwrights supporting the navy; this demonstrates multiple communities and roles, not a complete force roster | Source-attributed historical context; Atwood passage reviewed | Atwood (2004), “Song dynasty,” printed p. 511; do not imply equal numbers, a single standardized uniform, or a complete roster |
| `riverine-mobility` | The Yuan navy operated on the Yangtze and fought Song flotillas during the campaign | Source-attributed historical context; Atwood passage reviewed | Atwood (2004), “Song dynasty,” printed p. 511; no named vessel design or dimensions are established here |
| `naval-construction-initiative` | Song defector Liu Zheng initiated Mongol navy construction; this is distinct from the shipwright labor that built the fleet | Source-attributed historical context; Atwood passage reviewed | Atwood (2004), “Aju,” printed p. 6; do not invent workshop organization or undocumented technical designs |
| `shipbuilding-specialists` | Korean and Jurchen shipwrights built the Yuan navy used in the Song conquest | Source-attributed historical context; Atwood passage reviewed | Atwood (2004), “Song dynasty,” printed p. 511; “Korea and the Mongol Empire,” printed p. 320; do not invent individual shipwright identities or exact workshop locations |
| `campaign-sustainment` | Food, equipment, repair, transport, siege expertise, intelligence, and coordination across land and water are essential dimensions of a large campaign | Interpretive synthesis | Explain as campaign-system requirements; do not present a specific depot layout, supply rate, or siege-engine inventory as established |
| `1274-levy-reference` | Atwood reports Qubilai's March 1274 offensive with 100,000 men | Source-attributed numerical claim; exact passage reviewed | Atwood (2004), “Song dynasty,” printed p. 511; display with date, attribution, and campaign scope; never encode as geometry or a headcount |

The local keys above are identifiers for this document's semantic topics only. They are not operational IDs, StoryBuilder destination IDs, raWWar event IDs, or provider scene IDs.

## Relationships the visitor should understand

- Command and coordination organize a campaign involving multiple contingents and capabilities.
- Riverine mobility complements land movement; it is not a decorative backdrop.
- Liu Zheng's documented initiative and the Korean/Jurchen shipwrights' documented construction role are separate contributions to the naval capability that supports movement along waterways.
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

Visualize has a generic C# `VisualizerSceneSnapshot` / `VisualizerSceneObject` abstraction with stable scene identity, complete increasing revisions, persistent entity identities, layers, visibility, manifestation commands, and observer-specific `VisualizerFrame` creation; `VisualizerSceneSnapshotTests` covers deterministic composition, revision identity, ordering, and filtering. This is a real provider-side scene-content model, but the inspected API is an in-process C# abstraction, not proof of a browser serialization or WebGPU host bridge.

Separately, Visualize's Soldier Field runner publishes a same-origin, versioned observer API for the fixed scene `soldier-field.exoskeleton` in `soldier-field.world`. It validates observer pose, perspective projection, viewport dimensions, readiness, and multiple observer identities. This tested observer contract does **not** accept a new Experience-owned scene graph, landmark catalog, mesh package, or historical-scene payload. The CityWorld browser adapter is also City-specific; neither inspected path establishes a generic browser/WebGPU ingestion seam for Yuan Host content.

Renderer owns observer-relative representation policy; Visualize owns visualization execution, provider scene models, and backend contracts. SingularitySoldiers owns this scene's historical semantics and visitor teaching flow. Do not copy the Soldier Field renderer, submit Yuan Host landmarks to its fixed scene as though they were compatible, or claim a provider-backed 3D path until a suitable scene-content contract and tested consumer route exist.

## Readiness ledger

| Concern | Current state |
|---|---|
| Historical semantic topics and evidence boundaries | Documented here; Atwood's key Song-conquest passage reviewed; broader source criticism and other claims remain open |
| Current three landmark explanations | Implemented in the 2D ray-cast prototype |
| Source-to-landmark traceability | Command, levy, Liu Zheng's initiative, and Korean/Jurchen shipbuilding linked to Atwood pp. 6/320/511; claim-level review of broader context remains open |
| Spatial geometry and placement | Not designed; no coordinates asserted |
| Generic provider scene-content model | Available as the C# `VisualizerSceneSnapshot` / `VisualizerSceneObject` abstraction with deterministic tests |
| Generic browser/WebGPU scene-content ingestion | Not established by the inspected public browser paths; provider-owned contract/host bridge remains the gap |
| Observer pose/projection contract | Available for the fixed Soldier Field scene only |
| StoryBuilder destination ID and canonical route | `singularity-soldiers-archive` registered; `canonicalRoute` remains null and readiness unverified |
| Desktop/mobile, keyboard, screen-reader, and touch acceptance | Pending |
| Pages deployment | Not dispatched; existing readiness gates remain in force |

## Research references

Use the source list and claim-scoping rules in [Historical Experience](HISTORICAL_EXPERIENCE.md) as the bibliography of record:

- Yiming Ha, *Taming the Army: Military Mobilization, Empire-building, and the Mongol Transformation of China, 1264–1644 CE* (UCLA PhD dissertation, 2024).
- Christopher P. Atwood, *Encyclopedia of Mongolia and the Mongol Empire* (2004), “Aju,” printed p. 6; “Korea and the Mongol Empire,” printed p. 320; and “Song dynasty,” printed p. 511. The relevant passages have been checked; see [digitized reference](https://turkistanilibrary.com/sites/default/files/encyclopedia_of_mongolia_and_the_mongol.pdf).

These references are research starting points. Before publication, review the relevant passages and record the exact claim-to-source support in the historical research notes.
