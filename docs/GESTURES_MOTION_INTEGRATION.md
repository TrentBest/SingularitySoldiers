# Gestures Motion System — Soldier Consumer Integration

> **Status: pinned offline evaluator-trace bridge implemented; live provider integration remains unimplemented.** The Barracks Pages build now checks out a reviewed Gestures revision, runs its production .NET evaluator/exporter, validates the resulting `soldier.march` trace, and publishes the JSON as a Pages data asset. The browser interpolates the exported local transform positions and maps shoulder-to-hand and hip-to-foot endpoints into consumer-owned upper/lower limb boxes; elbow and knee landmarks are interpolated locally for presentation, and a neck box joins torso and head. The added segmentation improves visible articulation but is not a canonical skeleton, provider-defined elbow/knee data, a live Gestures package/API adapter, multi-rig runtime, physical soldier, or raWWar/Physics integration.

## Why Gestures is the motion provider

Gestures defines the reusable domain of motion: reference procedures, local transform trajectories, articulation, temporal phases, bounded variation, and coordination across articulated targets and populations. Its domain explicitly includes segmented bodies, quadrupeds, humanoids, mechanisms, vehicles, and multi-agent movement. That is a much stronger and more reusable abstraction than a soldier-only animation or marching controller.

The relevant upstream design and consumer evidence is:

- [Motion Domain and Divergent Rigs](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/MOTION_DOMAIN_AND_DIVERGENT_RIGS.md) — domain scope, layered motion model, ownership boundaries, and current implementation limits.
- [Rabbit and Soldier Consumer Vertical Slices](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/RABBIT_AND_SOLDIER_CONSUMER_VERTICAL_SLICES.md) — the explicit soldier consumer direction and the existing `soldier.tactical-advance` fixture.
- [Spatial Affordance Evaluation](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/SPATIAL_AFFORDANCE_EVALUATION.md) — implemented deterministic CPU evaluation contract; not device acquisition, coordinate conversion, ghost rendering, physical contact, or multi-effector synchronization.
- [Procedure to Physical Action](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/PROCEDURE_TO_PHYSICAL_ACTION.md) — intended boundary between procedure/intent, physical realization, outcomes, and presentation.
- [Gestures issue #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44) — public external-consumer contract and acceptance evidence requested by this consumer.
- [Gestures issue #41](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/41) — guided procedures, articulated dynamics handoff, and skill-conditioned accuracy.

## Authority and data flow

| Concern | Owner |
|---|---|
| Soldier identity, orders, intent, formation membership/state, operational lifecycle, qualification, equipment and service consequences | raWWar / consuming Experience |
| Reusable procedure definitions, normalized keyframes, named local-transform evaluation, supported deterministic variation and motion-domain contracts | Gestures |
| Target rig topology, rest pose, asset-specific mapping, semantic anchor resolution and compatibility diagnostics | Soldier/asset consumer adapter |
| Physical forces, contact, collision, balance, achieved locomotion and weapon/projectile outcomes | Physics / authoritative simulation |
| Device input, tracking, calibration, coordinate conversion and session timestamps | Host / MyVR |
| Observer-relative representation and visual manifestation | Renderer / Visualize |
| Lesson flow, training objectives, local fixtures and visitor feedback | SingularitySoldiers |
| Narrative canon, instructor identity, authored scenes and continuity | StoryBuilder |

A requested pose is not achieved movement. A completed evaluator sample is not proof of an action. A visible ghost is not a physical contact result. A training score is not an operational qualification.

## What the current Barracks actually does

The existing `assets/barracks.js` remains a local browser lesson. It owns a visual metronome, alternating left/right button checks, facing-call sequence, local scoring/streak feedback, and keyboard input. Its eight formation figures are still lightweight CSS stand-ins, not rigged soldiers. The Pages workflow now checks out Gestures at `ebf64fb3e4a19479f5b9eda83a017632fa9d8cc1`, runs `tools/motion-trace-exporter/motion-trace-exporter.csproj` on .NET 10, and writes `data/gesture-motion-trace.v1.json`. The build asserts the trace schema, exact source revision, `soldier.march` identity, sample count, and left/right foot plus hand tracks before packaging. The browser loads that artifact and interpolates the evaluated local foot-height samples to drive the stand-ins' vertical stepping; the exported hand tracks are retained and checked but are not yet articulated in the CSS figures. If the artifact is absent or invalid, the page reports that only the CSS stand-in remains. This is a source-backed offline evaluator trace, not a live package/API adapter or real-time provider runtime. It does not consume FSM_API, raWWar, Physics, MyVR, Renderer, or Visualize.

Gestures `development` currently exposes and tests a public `SoldierGestureCatalog` containing four reusable single-rig procedures: `soldier.tactical-advance`, `soldier.march`, `soldier.controlled-halt`, and `soldier.salute`. The tactical-advance procedure exposes provider-defined `weapon-support` and `weapon-control` semantic anchors; march uses alternating foot phases with reciprocal arm swing; controlled halt decelerates into a stable feet-together pose; salute raises, holds, and returns the right hand. `SoldierGestureCatalogTests` covers procedure identity, anchors, phase intent, return-to-rest behavior, and stable identity-seeded variation. Additional current source evidence sharpens the phase boundary: `GestureSequencePlayback` sequences distinct single-gesture sessions, transfers unused host time across step boundaries, and supports pause/resume/cancel; it does not resolve prerequisites, blend poses, or assert physical success. `GesturePhaseSynchronization` measures concentration from host-supplied, stable-ID phase observations using an order parameter; it does not create clocks, couple participants, or physically entrain them. `MarchingCohesionProgression` immutably tightens per-agent variation at completed-step boundaries while retaining a non-zero variation floor; it does not coordinate agents or simulate physical motion. These are useful tested composition primitives, not a multi-rig provider runtime. None establishes a released package contract or an executable SingularitySoldiers dependency.

## Proposed soldier motion progression

### 1. Marching and controlled halt

- Use a reusable procedure definition and named local-transform reference samples from Gestures when the supported consumer contract is published.
- Keep cadence policy, lesson timing, expected foot order, and feedback in the Barracks lesson.
- Keep operational march orders, formation membership, leader intent, and soldier state in raWWar.
- Map semantic channels to the selected soldier rig through a consumer-owned adapter; never assume a universal bone list.
- Treat foot placement and root trajectory as requested/evaluated motion until Physics or raWWar reports achieved state.

### 2. Facing and formation response

- Model facing as a procedure/phase only where the upstream contract supports it.
- Keep the instructor's local teaching prompt separate from a real command/order.
- Keep formation geometry, spacing, cohesion, unit membership, and command authority outside Gestures.
- Use stable identity-derived bounded variation only when the source contract and tests support it; do not randomize individual soldiers independently of formation policy.

### 3. Salute, acknowledge, and equipment handling

- Reuse procedure/anchor concepts for hand placement and articulated reference motion.
- Resolve anchors against the actual equipment/rig provider.
- Do not infer grip, contact, weapon readiness, weapon state, or successful operation from a target transform.
- Physics and the authoritative runtime own contact and achieved outcomes.

### 4. Squad and population motion

- Share procedure identity and phase where supported, while preserving each actor's stable identity and bounded variation.
- Keep role, order, tactical choice, interruption, and recovery state in raWWar / the consuming Experience.
- Renderer owns observer-relative detail selection; representation tier must not silently alter behavioral state or simulation cadence.
- Never claim 100k/1M actor performance without exact benchmark evidence.

## Consumer contract gate

Gestures issue #44 remains the external-consumer contract gate. The new catalog is a source-backed procedure contract, but the consumer must still verify the exact public source types, package/version and dependency path, time/phase sampling semantics, lifecycle/cancellation boundaries, coordinate conventions, and rig mapping before adding an adapter. The minimum consumer gate is:

1. Stable public procedure/gesture identity and version.
2. Typed inputs, context, coordinate/time basis, constraints, anchors, and declared outputs.
3. Supported lifecycle and cancellation/interruption semantics.
4. Deterministic evaluation and variation rules, including seed/profile inputs where applicable.
5. Compatibility, invalid/unsupported-target behavior, and diagnostics.
6. Public source types, tests, and a minimal external consumer example.
7. Exact package/source version and a reproducible build/test path.

The latest upstream issue #44 update and passing upstream build/test run now report the four-procedure `SoldierGestureCatalog`, exporter coverage, and tests. The offline exporter bridge described above consumes this source at a pinned revision. That supersedes the earlier status that only the tactical-advance fixture existed. It does not supersede the provider-runtime gap: Gestures still does not claim a public provider-controlled multi-rig execution coordinator, registration lifecycle store, or end-to-end formation controller. SingularitySoldiers will consume the catalog only through the exact source/package contract and tests, not by guessing namespaces or constructing a parallel evaluator.

## Integration sequence

1. Gestures lands and tests the small soldier procedure/phase example and publishes the supported external-consumer contract.
2. SingularitySoldiers builds a narrow read-only adapter against the exact upstream contract/version and adds deterministic consumer tests.
3. The Barracks lesson supplies local lesson context and input observations; it does not reimplement the reusable evaluator.
4. A later host adapter maps supported observations/targets and keeps device timing/frame conversion explicit.
5. Physics/raWWar hand back authoritative achieved state and consequences.
6. Renderer/Visualize present requested versus achieved motion and observer-appropriate detail.
7. StoryBuilder supplies accepted scene/beat identity and authored narrative continuity; it does not supply historical or operational evidence.

## Evidence labels

| Label | Meaning |
|---|---|
| Implemented upstream | Exists in Gestures source and is covered by its tests |
| Source-checked | Inspected in upstream source/docs; not executed by this consumer |
| Consumer prototype | Local illustrative browser behavior |
| Planned integration | Contract or adapter work remains |
| Runtime-verified | Exact consumer build/run demonstrates the integration |
| Hardware-verified | Named device/host run demonstrates input and presentation behavior |

## Non-goals

- No second soldier movement engine in SingularitySoldiers.
- No universal humanoid skeleton or guessed transform mapping.
- No local physics, IK, collision, balance, contact, or weapon simulation.
- No synthetic live tracking or implied Quest 2 integration.
- No false qualification, command acknowledgement, or operational state mutation from a lesson.
- No dependency/package version guess, package publication, or API invention.
- No StoryBuilder canon or scene identity authored by the consumer.

The governing rule: **Gestures describes and evaluates reusable motion; the soldier runtime chooses and owns behavior; Physics establishes physical consequence; the consumer teaches and presents the evidence.**
