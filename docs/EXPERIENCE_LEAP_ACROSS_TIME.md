# Leap Across Time — First-Person Soldier Dilemma Experience

**Status:** product direction and implementation brief; not yet a playable release.  
**Repository:** SingularitySoldiers  
**Tracking:** [Issue #8](https://github.com/TrentBest/SingularitySoldiers/issues/8)

## Premise

The player is the continuity across a chain of individual soldier experiences. A leap places them inside a different person's circumstances: a different era, place, institution, role, technology level, and human dilemma. To move forward, the player must resolve the dilemma sufficiently to complete that soldier's chapter.

The sequence should deliberately move across time rather than follow a single chronological campaign: ancient history, medieval and early-modern settings, industrial warfare, modern service, near-future possibilities, and far-future science fiction. A later leap may move backward as readily as forward. Contrast is a narrative feature.

This is not a kill-count progression system. A dilemma may be about protecting people, maintaining equipment, navigating, communicating, treating an urgent need, sustaining a unit, gathering reliable information, evacuating, repairing a lifeline, or deciding what responsibility requires. Combat may appear when the context supports it, but violence is not the default answer or reward.

## The player loop

1. **Return to the Lab:** review the leap sequence, discovered context, and prior consequences.
2. **Enter a life:** transition into a bounded soldier perspective with a clear era, role, and immediate situation.
3. **Orient:** understand the environment, people, constraints, and what is not yet known.
4. **Investigate:** inspect objects, listen, ask, compare evidence, and identify the actual dilemma.
5. **Choose and act:** use first-person movement and interaction to pursue one of several meaningful approaches.
6. **Resolve:** complete the objective or reach a defensible outcome; failure should teach and permit replay.
7. **Debrief:** distinguish documented history, interpretation, reconstruction, gameplay abstraction, and fiction. Show what the player's choices changed and what they could not change.
8. **Leap:** transition to another soldier and a contrasting context. Carry forward player understanding and explicitly designed meta-progression, not unsupported claims that historical people or events were causally altered.

## Episode design

Every episode is an independently reviewable chapter, not an era skin on a universal combat loop. It declares:

- Local planning ID, version, title, and status; canonical portable Experience identity remains owned by Experiences.
- Historical, contemporary, near-future, or far-future classification.
- Time, geography, institution, role, and confidence—or an explicit fictional setting.
- Soldier perspective and the dilemma to be resolved.
- Objectives, interactables, viable approaches, consequence states, and restart conditions.
- Historical claim IDs and sources, reconstruction limits, or accepted StoryBuilder canon references.
- Required/optional Workshop capabilities and their actual provider contracts.
- Desktop keyboard/mouse controls, MyVR interaction intent, pause/exit, reduced-motion behavior, and a non-FPS path.
- Debrief mapping from player-facing content to evidence and uncertainty.

The historical profile remains the source of historical claims. Episode mechanics must not silently add facts to it. StoryBuilder may provide accepted fictional framing and continuity but is not a historical source. A future scenario is labelled fiction even when it uses plausible technology.

## First vertical slice

The first proof should be deliberately small and complete:

**Lab arrival → one selected soldier context → one meaningful dilemma → at least two viable approaches → visible consequence → evidence debrief → next-leap transition.**

The existing *The Next Shift* concept, historical episode schema, source catalog, Yuan Host research, and first-person prototypes are reusable groundwork. They are not yet a playable leap episode. The Roman episode template remains unconfigured; the Yuan campaign profile is source-checked but does not itself define a playable dilemma. Select a narrow context only after the relevant research and reconstruction review.

## Era constellation

The long-form sequence should alternate eras and player responsibilities to make each leap reveal something new about the human systems around conflict and service.

| Era family | Candidate perspective / dilemma shape | Evidence status |
|---|---|---|
| Ancient | Soldier, engineer, courier, or support role facing a bounded duty | Requires a selected, source-reviewed context |
| Medieval / early modern | Watch, siege support, navigation, or supply role | Setting and role unselected |
| Industrial | Crew, signal, rail/port, or sustainment role | Setting and role unselected |
| Modern | Service, recovery, communications, or evacuation role | Requires context and expert review |
| Near future | Human-machine team member balancing autonomy and accountability | Fictional; StoryBuilder canon acceptance required |
| Far future | Expedition, orbital infrastructure, or deep-space watch role | Fictional; StoryBuilder canon acceptance required |

This table is a design compass, not a claim that episodes are selected, researched, authored, or implemented.

## Host and Workshop architecture

- **GitHub Pages / WebApp:** first public, immersive FPS proof; desktop keyboard/mouse is the initial control target.
- **AnyApp desktop:** intended full-screen desktop host target.
- **MyVR:** intended embodied target using the same Experience identity and episode intent once the portable artifact and MyVR scene/input/render handoffs are proven.
- **SingularitySoldiers:** historical research, dilemma design, episode composition, evidence debrief, and consumer presentation.
- **raWWar:** authoritative operational soldiers, state, and outcomes only through verified contracts.
- **Gestures:** reusable human motion and behavior; do not reimplement its capabilities locally.
- **Physics:** physical interaction and consequences through supported APIs.
- **Renderer + Visualize:** observer-relative representation and scene rendering through supported contracts. The current Arrival cinematic is a bounded WebGPU consumer, not a general FPS world runtime.
- **GUI:** semantic interaction intent and diegetic surfaces through proven host manifestations.
- **StoryBuilder:** authored fictional framing, scene/beat identity, and continuity; not historical evidence.
- **Experiences:** canonical Experience identity, manifest, and immutable artifact authority. Local catalog IDs remain planning IDs only.

Do not copy provider implementations, introduce an external renderer, invent APIs, or claim desktop/MyVR portability before tests prove the handoff.

## FPS and accessibility

The default Pages presentation should be immersive first-person rather than a conventional page with a game embedded below it. Desktop keyboard/mouse is first. The same episode objective must remain available through a non-FPS interaction route for visitors who cannot or do not want to use first-person controls.

Every slice must include pause, restart, exit, keyboard focus and visible focus, reduced-motion support, readable diegetic text, and audio-independent objectives. MyVR controls must be mapped to equivalent semantic actions rather than assuming a desktop mouse exists.

## Evidence and ethical boundaries

- Never invent a real person's biography, quotation, order, unit strength, event, precise location, or battle geometry and present it as fact.
- Historical claims require claim-level sources, scope, uncertainty, and reconstruction limits.
- Contemporary scenarios require appropriate care and expert review; do not present the experience as operational or medical instruction.
- Fictional eras must be labelled and use accepted StoryBuilder canon where applicable.
- Do not score killing, cruelty, conquest, or suffering.
- Preserve the distinction between player agency within a scenario and the historical record. The player resolves a dilemma in the experience; they do not rewrite documented history.

## Acceptance gates

A chapter is not called playable until a visitor can complete its full loop on the target host, the dilemma has meaningful alternatives and consequences, the debrief is traceable, and the non-FPS/accessibility path works. Browser/device, screen-reader, MyVR, and AnyApp acceptance are separate claims and must be tested separately. Exact-head CI and Pages payload validation are required for each published preview.

See [Issue #8](https://github.com/TrentBest/SingularitySoldiers/issues/8) for implementation sequencing and dependencies.
