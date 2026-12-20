# Orbital Rescue — experience brief

**Classification:** science fiction  
**Status:** concept / design proposal; not playable  
**Setting:** an explicitly fictional orbital habitat with a damaged environmental-control network  
**Target session:** 15–35 minutes  
**Player role:** rescue crew member coordinating with a small specialist team

## Player promise

Enter a fragile orbital habitat, understand what is happening, and bring people and essential systems through a difficult rescue. The challenge is not defeating an enemy. It is making sound decisions with incomplete information, limited time, competing needs, and teammates who each see only part of the situation.

All names, institutions, habitat designs, technologies, events, and procedures in this brief are invented. They are not claims about real spaceflight operations.

## The repeatable loop

1. **Locate:** build a trustworthy picture from imperfect sensor reports, crew messages, and habitat status.
2. **Stabilize:** choose which life-support and access problems need attention first; state uncertainty rather than treating a guess as fact.
3. **Coordinate:** assign specialists, confirm shared understanding, and adapt when a task reveals new information.
4. **Extract:** guide people through a changing but readable route plan, preserving reunification and accountability.
5. **Recover:** account for people, equipment, and unresolved hazards; hand over a clear status.
6. **Debrief:** inspect the consequences of decisions and distinguish known facts inside the fiction from assumptions made by the team.

## First scenario: The Quiet Deck

A fictional habitat section stops reporting reliable environmental telemetry. The station is not presented as an exploding action set-piece. It is a place where several small uncertainties compound: a sensor may be stale, a route may be obstructed, a crew member may be isolated, and a maintenance specialist may need help interpreting a local panel.

The player receives a compact situation board with:
- crew check-in states (confirmed, delayed, unknown);
- system observations with timestamps and confidence labels;
- route segments marked clear, restricted, or unverified;
- specialist availability and current assignments;
- a handover log that records who asserted what and when.

The scenario begins with synthetic, authored state. No real spacecraft procedures, live telemetry, or operational advice are represented.

## Meaningful decisions

- Verify a conflicting report now, or act on the best available information while recording uncertainty.
- Send a specialist to investigate a system fault, or keep that specialist available for a more urgent crew need.
- Choose a route that is longer but better understood, or investigate a shorter route whose status is unknown.
- Pause an extraction to restore shared understanding when two teammates have incompatible situation pictures.
- End the scenario with a transparent unresolved-risk handover rather than forcing a perfect outcome.

No decision is scored by casualties or spectacle. Evaluation focuses on information quality, coordination, care, resource use, and the honesty of the final handover.

## Team roles

- **Coordinator (player):** maintains the shared picture, prioritizes work, and owns the handover.
- **Systems specialist:** interprets fictional habitat status and reports uncertainty.
- **Crew liaison:** maintains contact with people and tracks individual needs.
- **Route specialist:** verifies access information and updates the route board.

These are fictional gameplay roles, not a depiction of real occupational qualifications or emergency procedures.

## Replay and progression

Replay variation may change which reports are delayed, which route segments need verification, and which specialist is available first. It must not simply randomize arbitrary failure. Each variation should test a different coordination skill and expose its causal chain in the debrief.

Progression is based on better observation, clearer communication, resilient planning, and more complete handovers—not on unlocking destructive capability.

## Presentation and controls

The spatial view may show the habitat as an explorable 3D environment when a verified Workshop host and renderer path is available. The same scenario must remain fully playable from a direct-access operations board.

- Keyboard and pointer support; touch-friendly controls for narrow screens.
- Direct selection of crew, systems, and route entries without requiring navigation through a 3D space.
- Pause, restart, and exit at all times.
- Reduced-motion presentation and adjustable visual intensity.
- Text equivalents for every audio cue; no critical information conveyed by sound alone.
- Clear focus order, visible focus, and readable status labels.
- No timed-only critical path; time pressure can be reduced or disabled.

## Architecture boundaries

- SingularitySoldiers owns this scenario's meaning, player loop, authored fictional data, and debrief.
- StoryBuilder may provide authored scene beats and fictional continuity; it does not provide historical evidence or runtime state.
- Experiences owns canonical portable identity, publication manifest, and immutable artifact identity. This brief's local proposal ID is not a canonical Experience ID.
- FSM_API / FSM_Execution own state-machine and lifecycle capabilities through their supported contracts.
- FSM_COS composes capabilities only where its actual composition contract is needed.
- Visualize owns rendering execution and supported scene/provider contracts; Renderer owns observer-relative representation policy; Physics owns physical consequences.
- AnyApp, WebApp, and MyVR are intended manifestations of the same portable experience. ServerApp and ConsoleApp are optional capabilities only when a concrete requirement exists.
- No provider API, manifest ID, version, digest, or live integration is invented here.

## First implementation slice

1. Present the situation board and explain the fictional scenario.
2. Let the player inspect three independent information sources and mark one as uncertain.
3. Let the player prioritize two tasks and assign the available specialists.
4. Introduce one authored change in the situation, with an explainable cause.
5. Let the player update the plan and complete a crew/accountability handover.
6. Show a debrief with the information available at each decision point and the resulting consequences.

A first implementation can be a small, deterministic scenario with synthetic fixtures. It does not need a full habitat, physics simulation, multiplayer, or live service.

## Acceptance criteria

- The experience is explicitly labeled science fiction at every entry point.
- A player can complete the six-step loop and make at least three consequential coordination decisions.
- Every status observation has a source, timestamp, and confidence/uncertainty state within the fictional scenario.
- The player can distinguish confirmed, delayed, inferred, and unknown information.
- The debrief explains causal consequences without inventing real-world operational doctrine.
- The direct-access board provides feature parity with the spatial view for all critical tasks.
- Keyboard, touch, pause/exit, reduced-motion, and audio-independent paths are tested.
- The implementation consumes verified Workshop contracts and does not copy provider code.
- The experience remains a concept until implementation, host verification, accessibility review, and acceptance evidence exist.

## Open design questions

- Should the first scenario emphasize a single habitat module or a small connected ring?
- Which information conflicts create interesting decisions without relying on arbitrary deception?
- How should cooperative play preserve a single auditable shared situation picture?
- What is the smallest provider-backed spatial scene that adds learning value beyond the operations board?
