#!/usr/bin/env python3
"""Generate an illustrative multi-situation 3D frame set for the Visualize v1 browser host."""
from __future__ import annotations
import json
import math
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REVISION = sys.argv[1] if len(sys.argv) > 1 else "local"
POLICY_SOURCE = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / "data" / "renderer-policy.v1.json"
PROVIDER_REVISION = "8aa0f83c78fbdc9e03df7de69c8e2e1704e79c6e"

def normalize(v):
    length = math.sqrt(sum(x*x for x in v)) or 1.0
    return [x / length for x in v]

def dot(a, b):
    return sum(x*y for x, y in zip(a, b))

def cross(a, b):
    return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]

def look_at(eye, target):
    z = normalize([eye[i]-target[i] for i in range(3)])
    x = normalize(cross([0, 1, 0], z))
    y = cross(z, x)
    return [
        x[0], y[0], z[0], 0,
        x[1], y[1], z[1], 0,
        x[2], y[2], z[2], 0,
        -dot(x, eye), -dot(y, eye), -dot(z, eye), 1,
    ]

def perspective(fov, aspect, near=0.1, far=120.0):
    f = 1.0 / math.tan(fov / 2.0)
    return [
        f/aspect, 0, 0, 0,
        0, f, 0, 0,
        0, 0, far/(near-far), -1,
        0, 0, near*far/(near-far), 0,
    ]

def transform(position, scale):
    return [
        scale[0], 0, 0, 0,
        0, scale[1], 0, 0,
        0, 0, scale[2], 0,
        position[0], position[1], position[2], 1,
    ]

def build_scene(scene_id, title, subtitle, caption, gesture_id, eye, target, actors, props):
    commands = []
    rigs = []
    next_entity = 100
    def box(position, scale, material, entity, part):
        commands.append({
            "geometryId": 1, "materialId": material,
            "worldTransform": transform(position, scale),
            "representation": "interactive",
            "indexCount": 36, "firstIndex": 0, "baseVertex": 0,
            "instanceResourceId": None, "instanceCount": 1, "firstInstance": 0,
            "entityId": entity, "partId": part,
        })
    box([0, -0.13, 0], [14, 0.22, 10], 1, 1, 1)
    for actor in actors:
        entity = next_entity
        next_entity += 1
        x, z = actor["position"]
        rigs.append({"entityId": entity, "origin": [x, 0.0, z], "phaseOffset": len(rigs) * 0.17, "parts": {"pelvis": 1, "head": 2, "leftArm": 3, "rightArm": 4, "leftLeg": 5, "rightLeg": 6, "pack": 7, "leftForearm": 8, "rightForearm": 9, "leftShin": 10, "rightShin": 11, "neck": 12}})
        palette = actor.get("palette", 2)
        box([x, 1.25, z], [0.52, 0.82, 0.34], palette, entity, 1)
        box([x, 1.92, z], [0.34, 0.36, 0.32], 4, entity, 2)
        box([x-0.38, 1.32, z], [0.20, 0.68, 0.22], palette, entity, 3)
        box([x+0.38, 1.32, z], [0.20, 0.68, 0.22], palette, entity, 4)
        box([x-0.16, 0.48, z], [0.22, 0.78, 0.25], 3, entity, 5)
        box([x+0.16, 0.48, z], [0.22, 0.78, 0.25], 3, entity, 6)
        box([x, 1.38, z-0.27], [0.42, 0.56, 0.18], 5, entity, 7)
        # Additional independently articulated segments; all remain consumer-owned presentation geometry.
        box([x-0.38, 0.96, z], [0.16, 0.38, 0.17], palette, entity, 8)
        box([x+0.38, 0.96, z], [0.16, 0.38, 0.17], palette, entity, 9)
        box([x-0.16, 0.12, z], [0.18, 0.42, 0.20], 3, entity, 10)
        box([x+0.16, 0.12, z], [0.18, 0.42, 0.20], 3, entity, 11)
        box([x, 1.72, z], [0.16, 0.22, 0.16], palette, entity, 12)
    for prop in props:
        entity = next_entity
        next_entity += 1
        box(prop["position"], prop["scale"], prop["material"], entity, 1)
    submission = {
        "schema": "visualize.browser-submission.v1",
        "source": {
            "sourceId": "singularity-soldiers.cinematic-scenes",
            "sourceRevision": 1,
            "sourceRevisionId": "git:" + REVISION,
        },
        "view": {
            "observerPosition": eye,
            "viewMatrix": look_at(eye, target),
            "projectionMatrix": perspective(math.radians(54), 16/9),
        },
        "geometries": [{
            "id": 1, "revision": 1, "vertexLayout": "position.xyz.float32",
            "positions": [-0.5,-0.5,-0.5, 0.5,-0.5,-0.5, 0.5,0.5,-0.5, -0.5,0.5,-0.5,
                          -0.5,-0.5,0.5, 0.5,-0.5,0.5, 0.5,0.5,0.5, -0.5,0.5,0.5],
            "indexFormat": "uint32",
            "indices": [0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,2,3,7,2,7,6,1,2,6,1,6,5,0,4,7,0,7,3],
        }],
        "materials": [
            {"id":1,"revision":1,"baseColorLinear":[0.08,0.13,0.16,1],"isDoubleSided":True},
            {"id":2,"revision":1,"baseColorLinear":[0.25,0.38,0.34,1],"isDoubleSided":True},
            {"id":3,"revision":1,"baseColorLinear":[0.18,0.24,0.29,1],"isDoubleSided":True},
            {"id":4,"revision":1,"baseColorLinear":[0.56,0.43,0.31,1],"isDoubleSided":True},
            {"id":5,"revision":1,"baseColorLinear":[0.10,0.15,0.18,1],"isDoubleSided":True},
            {"id":6,"revision":1,"baseColorLinear":[0.55,0.36,0.18,1],"isDoubleSided":True},
            {"id":7,"revision":1,"baseColorLinear":[0.62,0.68,0.66,1],"isDoubleSided":True},
            {"id":8,"revision":1,"baseColorLinear":[0.24,0.31,0.36,1],"isDoubleSided":True},
        ],
        "instances": [],
        "commands": commands,
        "imageCompositions": [],
    }
    return {
        "id": scene_id, "title": title, "subtitle": subtitle, "caption": caption,
        "gestureId": gesture_id, "rigs": rigs,
        "observer": {"position": eye, "target": target},
        "submission": submission,
        "illustrative": True,
    }

def main():
    if not POLICY_SOURCE.is_file():
        raise SystemExit("Renderer policy manifest is missing: " + str(POLICY_SOURCE))
    policy = json.loads(POLICY_SOURCE.read_text(encoding="utf-8"))
    if policy.get("generatedBy") != "TheSingularityWorkshop.Renderer.ObserverRepresentationPolicy+RendererComputationMachine":
        raise SystemExit("The checked-in policy is not a Renderer-generated policy manifest.")
    if len(policy.get("horizons", [])) != 8 or len(policy.get("selectionMatrix", [])) != 45:
        raise SystemExit("Renderer policy manifest is incomplete.")
    if [item.get("frameInterval") for item in policy["horizons"]] != [1,1,2,4,8,16,32,64]:
        raise SystemExit("Renderer horizon cadence sequence is unexpected.")
    scenes = [
        build_scene(
            "muster", "Before the order", "01 / MUSTER",
            "A team gathers, checks its equipment, and learns who is beside it.",
            "soldier.march",
            [0, 3.8, 10.5], [0, 1.0, 0],
            [{"position":[-2.0,0]},{"position":[0,0]},{"position":[2.0,0]}],
            [
                {"position":[-3.2,0.48,-1.0],"scale":[1.0,0.9,0.8],"material":6},
                {"position":[3.2,0.48,-1.0],"scale":[1.0,0.9,0.8],"material":6},
                {"position":[0,0.08,-3.0],"scale":[8,0.16,0.18],"material":8},
            ],
        ),
        build_scene(
            "watch", "The quiet watch", "02 / OBSERVATION",
            "A watch is a shared responsibility: observe, communicate, and hand over clearly.",
            "soldier.controlled-halt",
            [0.5, 4.0, 11.0], [0, 1.0, 0],
            [{"position":[-1.25,0]},{"position":[1.35,-1.0],"palette":8}],
            [
                {"position":[-3.2,1.1,-2.0],"scale":[0.28,2.2,0.28],"material":8},
                {"position":[3.2,1.1,-2.0],"scale":[0.28,2.2,0.28],"material":8},
                {"position":[0,0.12,-2.0],"scale":[6.8,0.24,0.22],"material":6},
            ],
        ),
        build_scene(
            "sustainment", "The work behind the line", "03 / SUSTAINMENT",
            "Readiness depends on supply, repair, care, and the people who keep a team moving.",
            "soldier.tactical-advance",
            [-0.8, 4.2, 11.5], [0, 0.95, 0],
            [{"position":[-2.1,0]},{"position":[1.8,0],"palette":8}],
            [
                {"position":[0,0.65,-1.8],"scale":[2.5,1.3,0.24],"material":7},
                {"position":[-3.4,0.42,-1.2],"scale":[0.9,0.8,0.8],"material":6},
                {"position":[-2.3,0.42,-1.2],"scale":[0.9,0.8,0.8],"material":6},
                {"position":[3.1,0.55,-1.4],"scale":[1.3,1.1,0.2],"material":8},
            ],
        ),
        build_scene(
            "handover", "Nothing ends at handover", "04 / CONTINUITY",
            "The next person inherits the task, the context, and the record of what happened.",
            "soldier.salute",
            [0.0, 3.6, 10.0], [0, 1.0, 0],
            [{"position":[-1.0,0]},{"position":[1.0,0],"palette":8}],
            [
                {"position":[0,0.85,-1.3],"scale":[2.0,0.16,0.9],"material":6},
                {"position":[-0.8,0.42,-1.3],"scale":[0.14,0.85,0.14],"material":8},
                {"position":[0.8,0.42,-1.3],"scale":[0.14,0.85,0.14],"material":8},
                {"position":[0,1.02,-1.3],"scale":[0.7,0.12,0.46],"material":7},
            ],
        ),
    ]
    document = {
        "schema": "singularity-soldiers.cinematic-scenes.v1",
        "source": {"repository":"TrentBest/SingularitySoldiers","branch":"development","revision":REVISION},
        "coordinateSpace": {"id":"singularity-soldiers.cinematic.metre-right-handed-y-up","unit":"metre","handedness":"right-handed","upAxis":"Y"},
        "visualizerProvider": {"repository":"TrentBest/TheSingularityWorkshop.Visualize","revision":PROVIDER_REVISION,"schema":"visualize.browser-submission.v1","backend":"browser-webgpu-backend.mjs"},
        "gesturesProvider": {"repository":"TrentBest/TheSingularityWorkshop.Gestures","revision":"ebf64fb3e4a19479f5b9eda83a017632fa9d8cc1","traceSchema":"gestures.motion-trace.v1"},
        "gestureRigMap": {"sourceFrame":"gesture.local","targetFrame":"singularity-soldiers.cinematic.metre-right-handed-y-up","axisMapping":{"x":"right","y":"up","z":"forward"},"scale":0.9,"mappingStatus":"position-only provider trace; consumer derives limb-box orientation and length from endpoint positions; upper/lower limb boxes use provider shoulder/hand and hip/foot endpoints, with presentation-only elbow and knee interpolation; a consumer neck segment joins torso and head; no canonical skeleton, provider rotation/scale, root world integration, collision, or physical contact"},
        "rendererPolicy": {"repository":"TrentBest/TheSingularityWorkshop.Renderer","artifactRepository":"TrentBest/TheSingularityWorkshop.Visualize","artifactRevision":PROVIDER_REVISION,"artifactPath":"samples/SoldierField/WebGpuRunner/renderer-policy.json","generatedBy":policy["generatedBy"],"schemaVersion":policy["schemaVersion"]},
        "evidenceClass": "ILLUSTRATIVE_SYNTHETIC_SCENES_NOT_LIVE_RAWWAR_OR_HISTORICAL_RECONSTRUCTION",
        "scenes": scenes,
    }
    output = ROOT / "data" / "soldier-cinematic.v1.json"
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(json.dumps(document, indent=2) + "\n", encoding="utf-8")
    policy_target = ROOT / "data" / "renderer-policy.v1.json"
    policy_target.write_text(json.dumps(policy, indent=2) + "\n", encoding="utf-8")
    print(f"Generated {len(scenes)} Visualize v1 scenes and copied the validated Renderer policy manifest.")
    print(f"Source revision: {REVISION}; Visualize provider: {PROVIDER_REVISION}; commands: {sum(len(s['submission']['commands']) for s in scenes)}.")

if __name__ == "__main__":
    main()
