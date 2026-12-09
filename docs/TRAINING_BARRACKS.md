# Training Barracks Architecture

**Status: local browser teaching prototype; Gestures and VR integration are not implemented. The upstream consumer contract is tracked in [Gestures issue #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44).**

## Purpose

The Barracks is the soldier-focused learning and rehearsal space. It should grow into training modules that teach how individual capability, shared behavior, command intent, formation, and readiness fit together.

The first module is marching. It gives the trainee two explicit foot inputs, a configurable visual cadence, facing calls, and translucent formation ghosts that indicate the intended position and orientation.

## Current browser implementation

- barracks.html hosts the training experience.
- assets/barracks.js owns the local drill loop, cadence clock, alternating-foot check, facing-call sequence, simple accuracy/streak feedback, and keyboard bindings.
- assets/barracks.css renders the parade-ground stage, translucent formation guides, player ghost, foot cues, and responsive controls.
- Left and right foot inputs are available as buttons and F/J keys.
- Facing responses are LEFT, RIGHT, FRONT, and ABOUT.
- The cadence control spans 60–120 BPM; the visual beat is the timing reference.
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

## Gestures integration discovery

The connected public repository TrentBest/TheSingularityWorkshop.Gestures was inspected on master. Its current repository tree contains only a README, license, policy workflow, and policy assets. No source implementation, tests, package metadata, or documented API contract was available to consume.

Do not invent a Gesture, GesturePlayer, command bus, or animation API in this repository. When Gestures has a source-backed contract, map its actual abstractions to training modules and document the exact dependency/version. Until then, the marching module is a self-contained interaction prototype.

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
