# Formation, Marching, and Maneuver Composition

**Status:** consumer architecture and integration requirements; not a formation simulator or a live Gestures provider integration.

## The important separation

A formation is not merely a crowd whose members happen to face the same direction. It is an organized relationship between people, slots, orientation, command intent, and maneuver progression.

Keep these concepts distinct:

- **Organization and membership:** which authoritative people belong to a unit or temporary group, and for what interval.
- **Formation definition:** a named or explicitly reconstructed arrangement, its local coordinate frame, slot identities, frontage/depth, spacing, facing, and allowed variation.
- **Formation instance:** a particular group's current membership, origin, orientation, slot assignments, and revision.
- **Command / maneuver intent:** the requested operation and its prerequisites: fall in, advance, wheel, change frontage, open ranks, close ranks, pass through, halt, reform, or withdraw.
- **Motion procedure:** reusable articulated behavior and phase progression supplied by Gestures.
- **Physical realization:** actual root movement, contact, collision, balance, terrain response, and achieved slot occupancy supplied by the authoritative runtime and Physics.
- **Representation:** observer-relative choice of individual, grouped, instanced, or aggregate detail by Renderer; Visualize manifests the selected representation.

A desired slot, a completed gesture, and an achieved physical position are three different facts. Never infer the latter from either of the former.

## Ownership

| Concern | Owner |
|---|---|
| Operational unit identity, membership, orders, command authority, maneuver selection, tactical state and consequences | raWWar / authoritative simulation |
| Historical formation claims, evidence, reconstruction confidence, visitor explanation | SingularitySoldiers |
| Reusable motion procedures, rig-independent pose evaluation, provider offers, assigned-rig behavior where supported by its contract | Gestures |
| Concrete rig identity, topology, mapping, registration, and compatibility diagnostics | consumer / host rig adapter |
| Terrain, movement, collision, contact, balance, spacing enforcement, achieved position and physical outcomes | authoritative runtime / Physics |
| Observer-relative detail, population representation choice, promotion/demotion and frame assembly | Renderer |
| GPU/resource realization and presentation | Visualize |
| Authored cinematic intent, scene/beat identity, continuity and fictional framing | StoryBuilder |
| Device tracking, input source lifecycle, camera and session clock | host / MyVR |

For historical reconstructions, SingularitySoldiers may author a clearly labeled illustrative formation model when evidence supports it. It must not be presented as an operational raWWar formation or a measured historical arrangement. Where sources do not establish spacing, exact geometry, drill sequence, or unit strength, expose that uncertainty.

## Why the Gestures crowd/provider model matters

Gestures' provider-driven capability model describes environments exposing versioned procedures and registration profiles while actors bring compatible capabilities. Its documentation explicitly allows a provider procedure to operate on multiple registered participants, rather than treating every person as an unrelated animation.

That is a promising fit for a formation provider: a formation or drill-ground provider could expose a coordinated procedure and assignable rig roles; a host coordinator would register compatible soldier rigs; Gestures could control/evaluate the supported per-rig motion and shared phases; the authoritative runtime would retain command intent and determine whether the maneuver physically succeeded.

Do not overstate the current implementation. The latest Gestures development update adds a source-backed `SoldierGestureCatalog` with `soldier.tactical-advance`, `soldier.march`, `soldier.controlled-halt`, and `soldier.salute`. The catalog tests cover stable procedure identity, phase intent, provider-defined tactical anchors, return-to-rest behavior, and stable identity-seeded variation. This gives the consumer a concrete march/halt vocabulary, but does not create a multi-rig provider runtime. The inspected Gestures development source documents and tests several distinct primitives:

- provider target-profile discovery and offer selection;
- registration profiles and compatibility evaluation;
- ordered multi-effector action procedures and synchronization-group definitions;
- rig-independent soldier movement fixture and deterministic pose evaluation;
- marching cohesion progression;
- deterministic crowd-response scheduling;
- crowd-flow scenario vocabulary;
- Extremus deterministic population-instance baking.

The current `GestureSequencePlayback` sequences one participant's ordered gesture sessions; `GesturePhaseSynchronization` measures phase concentration from host observations but does not drive a shared clock; and `MarchingCohesionProgression` tightens individual variation at completed-step boundaries without coordinating actors. These primitives support a more precise future proof (host clock → per-rig phase/evaluation → measured cohort phase spread), but they are not a squad execution engine. The Gestures provider architecture document still lists a public provider runtime interface, concrete rig mapping adapter, registration lifecycle store, role qualification ledger, station-capacity allocator, and provider-driven multi-actor execution coordinator as not yet implemented. The new SoldierGestureCatalog is therefore an individual-rig procedure/evaluation seam, not proof that one provider can presently register and control an entire squad. Extremus is a CPU population-layout reference: it does not evaluate crowd pose sequences, resolve providers, solve paths or spacing, perform collision physics, or create render resources. Treat the broad provider vision as an architecture direction, and each primitive according to its actual tests.

## Formation and maneuver vocabulary

The following is a consumer planning vocabulary, not a claim that a universal historical drill manual or a public Gestures API already defines these procedures.

| Family | Example operations | Coordination problem |
|---|---|---|
| Assembly | muster, fall in, assign slots, dress ranks | membership, eligibility, slot allocation, alignment |
| March | step off, cadence change, march, controlled halt | shared intent and phase with bounded individual variation |
| Alignment | dress left/right, correct interval, correct distance | local frame, reference person/line, measured correction |
| Reorientation | face, wheel, pivot, change direction | shared turn intent, per-rig articulation, achieved heading |
| Formation change | column to line, line to column, open/close ranks | slot remapping, collision-free transition, temporary staging |
| Maneuver | advance, oblique advance, flank movement, pass through, reform | route/terrain constraints, sequencing, subgroup coordination |
| Response | hold, yield, disperse, regroup, recover | interruption, authorization, safe exit and re-entry |
| Termination | halt, dismiss, release slots | completion evidence, membership/slot lifecycle |

A command should identify its intent, target formation revision, participants, timing basis, and required preconditions. A maneuver should be inspectable as phases with stable IDs and explicit transition conditions. Do not hard-code one universal choreography for all periods, cultures, units, or terrain.

## Proposed provider composition

    Authoritative command / historical reconstruction intent
                         |
                         v
              Formation instance + revision
              membership / slots / local frame
                         |
                         v
           Provider offer and registration profile
                         |
                         v
          Compatible rig registration / assignment
                         |
                         v
          Shared maneuver phases + per-rig samples
                         |
              +----------+-----------+
              |                      |
              v                      v
     Gestures pose/procedure     Host / Physics
     evaluation and supported   achieved movement,
     coordination               contact and occupancy
              |                      |
              +----------+-----------+
                         |
                         v
          Stable identity + phase + achieved-state
                  observer snapshot
                         |
                         v
                 Renderer → Visualize

This is a target composition, not a presently verified end-to-end pipeline. The consumer must not fill missing provider contracts with a local substitute.

## Requirements for the Gestures collaboration

The useful next consumer proof is a narrow, source-verified individual-rig march/halt sample, then a separate deterministic phase-observation experiment that measures (but does not control) a synthetic cohort's cadence spread. Provider-controlled multi-rig execution remains a later gate until Gestures publishes that runtime contract. Do not skip directly from the catalog to a claimed squad coordinator.

Please establish, using public types and tests:

1. **Provider identity and offers:** stable provider/offer IDs, versions, supported procedure IDs, target topology requirements, and explicit unsupported cases.
2. **Rig assignment:** stable actor/rig instance identity, registration profile, mapping ownership, compatibility diagnostics, and register/unregister lifecycle.
3. **Population scope:** whether one provider can own/control all assigned rigs in a cohort; how membership changes, late arrivals, unavailable rigs, and partial registration are handled.
4. **Shared and individual progression:** shared maneuver/phase clock plus deterministic identity-derived per-rig variation; no accidental global synchronization and no frame-rate-dependent rerolling.
5. **Formation coordinates:** declared local frame, origin/facing, slot/anchor vocabulary, units, and how the consumer maps these onto each rig without making Gestures the owner of operational slot truth.
6. **Maneuver sequencing:** ordered phases, prerequisites, synchronization groups, interruption, cancellation, pause/resume, re-entry, and explicit completion evidence semantics.
7. **Authority boundary:** distinguish desired pose/progression from host-reported movement, contact, collision, balance, slot occupancy, and maneuver success.
8. **Scale and representation:** separate individually evaluated rigs, cohort-controlled rigs, baked population instances, renderer-selected instances, and actually presented draws. Extremus output must retain provenance and must not be mistaken for live actors.
9. **Minimal consumer test:** a small formation with stable rig identities, at least one coordinated maneuver, one deliberately delayed or unavailable member, deterministic replay, and assertions for both per-rig output and shared phase behavior.

If the provider can already control all assigned rigs through a supported contract, the consumer should use that path rather than independently invoking a gesture evaluator per soldier. If that ability is currently a design direction rather than a test-backed API, the gap should be named precisely before an adapter is written.

## Consumer implementation sequence

1. **Define the semantic formation fixture.** Stable synthetic soldier IDs, slot IDs, local frame, revision, and explicitly illustrative geometry. Keep it separate from real historical claims and from live raWWar data.
2. **Define maneuver intent and phases.** Use consumer-owned command/formation semantics. Keep prerequisites and outcome evidence explicit.
3. **Validate provider contract.** Do not add a Gestures package reference or guessed API until a public, versioned, test-backed external-consumer seam exists.
4. **Build the narrow adapter.** Map the supported provider's rig/anchor vocabulary onto a specific soldier asset; reject ambiguous or missing mappings.
5. **Prove one squad.** Fall-in → march → halt, with deterministic individual variation and a delayed/unavailable member. Record requested phase, evaluated pose, and host-achieved state separately.
6. **Add maneuvers incrementally.** Wheel and reform before more complex changes of frontage or route-constrained movement.
7. **Connect Physics and Renderer.** Physical results come from the authoritative simulation; observer detail comes from Renderer; Visualize presents only supported frame/resource contracts.
8. **Scale by measured tiers.** Add platoon/cohort and Extremus representations only after stable identity, promotion/demotion continuity, population accounting, and performance evidence exist.

## What SingularitySoldiers currently implements

The Training Barracks is a local browser teaching prototype for cadence, facing calls, and formation alignment. It is not currently a Gestures provider consumer, formation command runtime, multi-rig controller, Physics simulation, raWWar adapter, Renderer/Visualize scene, or VR host.

This document defines the intended consumer seam and acceptance criteria. It does not upgrade that prototype's evidence status. The next implementation milestone is a provider-backed, source-versioned one-squad proof—not a locally invented crowd controller.

## Evidence references

- Gestures [Provider-driven capability acquisition and crewing](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/PROVIDER_DRIVEN_CAPABILITY_ACQUISITION_AND_CREWING.md)
- Gestures [Crowd flow reference](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/CROWD_FLOW_REFERENCE.md)
- Gestures [Crowd response scheduling](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/CROWD_RESPONSE_SCHEDULING.md)
- Gestures [Extremus crowd baking](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/EXTREMUS_CROWD_BAKING.md)
- Gestures [Soldier movement fixture](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/SOLDIER_MOVEMENT_GESTURE.md)
- Gestures [Rabbit and Soldier consumer vertical slices](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/blob/development/docs/RABBIT_AND_SOLDIER_CONSUMER_VERTICAL_SLICES.md)
- [Local Gestures motion integration](GESTURES_MOTION_INTEGRATION.md)
- [Living Soldier Experience](LIVING_SOLDIER_EXPERIENCE.md)
- [Training Barracks](TRAINING_BARRACKS.md)


## Cadence, calls, and ceremonial sound

Cadence is not decorative audio layered over an animation. It is a coordination signal that can make a shared procedure legible: a common beat/phase reference, an expected response window, and an observable relationship between command, individual motion, and cohort progression. Keep the following clocks and facts separate:

- **Command timing:** when the authoritative runtime issues or revises an order.
- **Procedure timing:** the Gestures phase/time input used to evaluate a requested motion sample.
- **Physical timing:** host/Physics observations of actual foot contact, root displacement, collision, and achieved alignment.
- **Acoustic timing:** when a sound cue is scheduled, emitted, spatialized, attenuated, or actually heard by an observer.

A drum cadence or trumpet call can announce a cue, establish a beat, signal a transition, or provide ceremonial punctuation. It does not itself prove that an order was received, that a soldier moved, or that a formation completed a maneuver. A missed, delayed, masked, or unheard call must not silently advance operational state. Keep call identity, source, intended audience, timing, and delivery/observation status explicit.

**SingularitySFX is the intended Workshop-owned audio domain** for calls, cadence, trumpets, drums, spatial sound, and authored sonic punctuation. The experience should request semantic cues from that domain rather than embedding audio playback logic or asset-specific assumptions in the soldier lesson. StoryBuilder may author when a cue belongs in a scene/beat and its dramatic intent; SingularitySoldiers maps only historically supported calls and instruments to evidence-backed labels; SingularitySFX owns sound realization; host/audio output owns actual delivery. The repository's currently discoverable SFX README exposes no usable consumer API or contract, so this is a composition target—not an implemented dependency or playback claim. Do not invent a package ID, API, sound asset, or historical signal convention.

A memorable presentation can build a layered soundscape: a distant muster call, a clearly audible cadence establishing the march, a change cue before a maneuver, a halt call, then a brief ceremonial or debrief flourish. Those are illustrative scene beats only; actual instrument, rhythm, signal meaning, and period use require historical sourcing or explicit fictional labeling. Provide captions/visual indicators and a silent mode so no critical instruction depends on audio.
