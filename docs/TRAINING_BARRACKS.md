# Training Barracks Architecture

**Status: local browser teaching prototype; no Gestures package/API adapter or VR integration is implemented. Gestures now documents a source-backed motion domain and a soldier consumer fixture/vertical-slice plan; its external-consumer contract remains open in [issue #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44). See [Gestures Motion Integration](GESTURES_MOTION_INTEGRATION.md).**

## Purpose

The Barracks is the soldier-focused learning and rehearsal space. It should grow into training modules that teach how individual capability, shared behavior, command intent, formation, and readiness fit together.

The first module is marching. It gives the trainee two explicit foot inputs, a configurable visual cadence, facing calls, and translucent formation ghosts that indicate the intended position and orientation.

## Current browser implementation

- barracks.html hosts the training experience.
- assets/barracks.js owns the local drill loop, cadence clock, one-attempt-per-beat alternating-foot check, facing-call sequence, separate footwork accuracy and facing-call outcomes, pause/reset timer cleanup, and keyboard bindings.
- assets/barracks.css renders the parade-ground stage, translucent formation guides, player ghost, foot cues, and responsive controls.
- Left and right foot inputs are available as buttons and F/J keys.
- Facing responses are LEFT, RIGHT, FRONT, and ABOUT.
- The cadence control spans 60–120 BPM; the visual beat is the timing reference.
- A beat accepts at most one in-window footfall attempt; a wrong foot consumes that beat, while a beat with no attempt records one missed step. Repeated inputs cannot manufacture multiple successful steps from one pulse.
- The facing indicator changes only after a correct response. An issued command is displayed separately as intent; it does not silently change the trainee's represented orientation. An unanswered call is recorded as missed, not completed.
- Footwork accuracy excludes missed facing calls so unlike outcomes are not mixed into one percentage.
- Pausing and resetting cancel the outstanding beat timeout so an old beat cannot score a miss after a resume.
- Training content and scoring are illustrative, not formal drill instruction or a certification system.

## Ownership boundaries

| Concern | Owner |
|---|---|
| Lesson flow, training objectives, local teaching fixtures, and visitor feedback | SingularitySoldiers |
| Reusable gesture definitions, behavior primitives, and supported variation | Gestures, once its implementation contract is available |
| Authoritative soldier intent, movement, formation state, and simulation consequences | raWWar |
| Physical locomotion, collision, balance, and contact consequences | Physics / raWWar integration |
| Rendering and visual effects | Renderer / Visualize |
| Fictional training history, instructors, units, and campaign continuity | StoryBuilder |

A ghost is a visual teaching cue, not a soldier entity. A facing call in this prototype is a local scripted instruction, not an authoritative order. A successful button press is not proof that a real soldier moved or that a qualification was awarded.

## Gestures motion-system direction

Gestures is the Workshop's reusable motion domain, not merely a marching-animation library. Its documented scope includes reference procedures, normalized keyframes, named local transforms, articulation, deterministic variation, and coordination across humanoids, quadrupeds, segmented bodies, mechanisms, vehicles, and populations.

The Gestures development branch documents an existing rig-independent `soldier.tactical-advance` fixture and a proposed soldier vertical slice covering march/halt, salute/acknowledge, paired hand placement, equipment handling, and interruption boundaries. It also explicitly keeps soldier intent, formation state, tactical choice, qualification, weapon state, and consequences with raWWar / the consuming Experience.

The current Barracks JavaScript does not consume those upstream capabilities. Its cadence, foot inputs, facing sequence, and scoring remain a local teaching prototype. Do not invent a Gesture API or copy reusable motion evaluation into this repository. Gestures issue #44 remains the gate for stable public types, lifecycle, versioning, tests, and a minimal external consumer example.

See [Gestures Motion Integration](GESTURES_MOTION_INTEGRATION.md) for the source-checked mapping, proposed training progression, ownership boundaries, and exact integration sequence. The broader [Formation, Marching, and Maneuver Composition](FORMATION_MARCHING_AND_MANEUVER_COMPOSITION.md) note distinguishes formation membership/slots and command intent from Gestures' multi-rig motion role, and records the provider/crowd contract needed before the Barracks can grow into coordinated squad drills. Upstream references: [Motion Domain and Divergent Rigs](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/MOTION_DOMAIN_AND_DIVERGENT_RIGS.md) and [Rabbit and Soldier Consumer Vertical Slices](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/RABBIT_AND_SOLDIER_CONSUMER_VERTICAL_SLICES.md).

## VR progression

The same lesson can later be adapted to VR, but the current implementation has no headset, controller, hand-tracking, haptics, spatial-audio, or motion-capture integration. A future adapter should translate supported user input into training events while leaving authoritative movement and outcomes with raWWar.

A VR acceptance slice should verify:
1. left/right input mapping for the supported controller or gesture source;
2. stable cadence timing under headset frame-rate variation;
3. facing-call recognition and clear confirmation/timeout feedback;
4. formation ghost depth, scale, occlusion, and comfort;
5. seated/standing and accessibility alternatives;
6. no false qualification or operational state mutation from a local lesson.

## Next modules

1. Marching fundamentals — alternating feet, cadence, rest, and step-off/halts.
2. Facing and formation — turns, intervals, alignment, and group response.
3. Gesture vocabulary — learn, observe, mirror, and distinguish shared signals from individual variation, using the actual Gestures contract when available.
4. Squad coordination — leader intent, acknowledgements, and safe recovery from missed signals.
5. Field rehearsal — connect training lessons to a controlled raWWar scenario only after its authoritative interfaces exist.


## Living formation preview — 2026-12-19

The Barracks stage now includes an eight-actor, two-rank training formation. Beginning the drill starts a shared visual marching pulse; the actors alternate their emphasized step from the same drill beat, and instructor/cadence/facing calls appear in an on-stage callout. Pause and reset return the formation to standing by. The reduced-motion path suppresses the articulation animation while preserving the command text and drill state.

This is intentionally a first visible slice, not a claim of skeletal animation, locomotion physics, Gestures execution, raWWar orders, or Renderer/Visualize integration. The figures are lightweight CSS training stand-ins, and the callout is a text delivery channel rather than synthesized speech. The next upgrade is to replace the stand-ins with the Workshop's supported rig/scene path while preserving the shared clock and event vocabulary; SingularitySFX remains the intended audio owner once its production consumer contract exists.
