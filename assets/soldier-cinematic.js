const VISUALIZE_REVISION = "8aa0f83c78fbdc9e03df7de69c8e2e1704e79c6e";
const SUBMISSION_SCHEMA = "visualize.browser-submission.v1";
const PROVIDER_ROOT = "https://raw.githubusercontent.com/TrentBest/TheSingularityWorkshop.Visualize/" + VISUALIZE_REVISION + "/samples/ArrayFirstWorkload/WebGpuRunner/";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canvas = document.querySelector("#cinematic-view");
const status = document.querySelector("#cinematic-status");
const title = document.querySelector("#scene-title");
const subtitle = document.querySelector("#scene-subtitle");
const caption = document.querySelector("#scene-caption");
const progress = document.querySelector("#scene-progress");
const policyLabel = document.querySelector("#renderer-policy");
const nextButton = document.querySelector("#next-scene");
const pauseButton = document.querySelector("#pause-sequence");
const replayButton = document.querySelector("#replay-sequence");
const skipButton = document.querySelector("#skip-sequence");
const enterLinks = document.querySelector("#enter-links");
const DURATION_MS = 8500;
let scenes = [];
let policy = null;
let gestureTrace = null;
let gestureScale = 0.9;
let sceneIndex = 0;
let sceneStarted = 0;
let paused = false;
let pausedAt = 0;
let device = null;
let context = null;
let backend = null;
let parseSubmission = null;
let renderBackend = null;
let frameHandle = 0;
let lastPolicyDecision = null;
let disposed = false;

function normalize(v) { const length = Math.hypot(...v) || 1; return v.map(value => value / length); }
function dot(a,b) { return a[0]*b[0] + a[1]*b[1] + a[2]*b[2]; }
function cross(a,b) { return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]; }
function orientBoxAlongSegment(command, start, end) {
  const matrix = command.worldTransform;
  const direction = end.map((value, index) => value - start[index]);
  const length = Math.hypot(...direction);
  if (length < 1e-4) return;
  const y = direction.map(value => value / length);
  let reference = [0, 0, 1];
  let x = cross(y, reference);
  if (Math.hypot(...x) < 1e-5) {
    reference = [1, 0, 0];
    x = cross(y, reference);
  }
  x = normalize(x);
  const z = normalize(cross(x, y));
  const sx = Math.hypot(matrix[0], matrix[1], matrix[2]) || 0.2;
  const sz = Math.hypot(matrix[8], matrix[9], matrix[10]) || 0.2;
  matrix[0] = x[0] * sx; matrix[1] = x[1] * sx; matrix[2] = x[2] * sx; matrix[3] = 0;
  matrix[4] = y[0] * length; matrix[5] = y[1] * length; matrix[6] = y[2] * length; matrix[7] = 0;
  matrix[8] = z[0] * sz; matrix[9] = z[1] * sz; matrix[10] = z[2] * sz; matrix[11] = 0;
  matrix[12] = (start[0] + end[0]) * 0.5;
  matrix[13] = (start[1] + end[1]) * 0.5;
  matrix[14] = (start[2] + end[2]) * 0.5;
  matrix[15] = 1;
}
function lookAt(eye,target) {
  const z=normalize(eye.map((v,i)=>v-target[i]));
  const x=normalize(cross([0,1,0],z));
  const y=cross(z,x);
  return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1];
}
function perspective(width,height) {
  const f=1/Math.tan(54*Math.PI/360), aspect=Math.max(1,width)/Math.max(1,height), near=.1, far=120;
  return [f/aspect,0,0,0,0,f,0,0,0,0,far/(near-far),-1,0,0,near*far/(near-far),0];
}
function nearestRendererDecision(distance) {
  const probe = policy.selectionProbes.reduce((best,item) => Math.abs(item.distance-distance)<Math.abs(best.distance-distance)?item:best);
  return policy.selectionMatrix.find(item => item.distance===probe.distance && item.minimumRepresentation==="Semantic");
}
function commandsAtRepresentation(scene, decision) {
  const state = decision.fsmState;
  const allowedParts = state==="Interactive" || state==="Near" ? null :
    state==="Distant" ? new Set([1,2,3,4,5,6]) :
    state==="Aggregate" ? new Set([1,2]) : new Set([1]);
  const representation = state==="Interactive" ? "interactive" : state==="Near" ? "near" : "distant";
  const commands = scene.submission.commands
    .filter(command => !allowedParts || allowedParts.has(command.partId))
    .map(command => ({...command, worldTransform:[...command.worldTransform], representation}));
  return commands;
}
function currentScene() { return scenes[sceneIndex]; }
function interpolateGesturePoint(procedure, elapsedMs, phaseOffset, transformName, loop) {
  const duration=procedure.durationSeconds;
  const rawTime=elapsedMs/1000 + phaseOffset*duration;
  const localTime=loop?((rawTime%duration)+duration)%duration:Math.min(duration,Math.max(0,rawTime));
  const position=localTime/duration*(procedure.poses.length-1);
  const first=Math.floor(position), second=Math.min(first+1,procedure.poses.length-1), blend=position-first;
  const a=procedure.poses[first].transforms?.[transformName]?.position;
  const b=procedure.poses[second].transforms?.[transformName]?.position;
  if(!a||!b)return null;
  const rootA=procedure.poses[first].transforms?.root?.position||[0,0,0];
  const rootB=procedure.poses[second].transforms?.root?.position||[0,0,0];
  return [0,1,2].map(axis=>{
    const av=a[axis]-rootA[axis], bv=b[axis]-rootB[axis];
    return av+(bv-av)*blend;
  });
}
function applyGestureMotion(scene, submission, elapsedMs) {
  if(!gestureTrace)return false;
  const procedure=gestureTrace.procedures.find(item=>item.gestureId===scene.gestureId);
  if(!procedure||!Array.isArray(procedure.poses)||procedure.poses.length<2)return false;
  const loop=scene.gestureId==="soldier.march"||scene.gestureId==="soldier.tactical-advance";
  for(const rig of scene.rigs||[]) {
    const pelvis=interpolateGesturePoint(procedure,elapsedMs,rig.phaseOffset,"pelvis",loop);
    if(!pelvis)continue;
    const leftHand=interpolateGesturePoint(procedure,elapsedMs,rig.phaseOffset,"left_hand",loop);
    const rightHand=interpolateGesturePoint(procedure,elapsedMs,rig.phaseOffset,"right_hand",loop);
    const leftFoot=interpolateGesturePoint(procedure,elapsedMs,rig.phaseOffset,"left_foot",loop);
    const rightFoot=interpolateGesturePoint(procedure,elapsedMs,rig.phaseOffset,"right_foot",loop);
    const head=interpolateGesturePoint(procedure,elapsedMs,rig.phaseOffset,"head",loop);
    const shoulder=(side)=>[pelvis[0]+(side==="left"?-.36:.36),pelvis[1]+.55,pelvis[2]];
    const midpoint=(a,b)=>a.map((value,index)=>(value+b[index])*.5);
    const leftHip=[pelvis[0]-.15,pelvis[1]-.05,pelvis[2]];
    const rightHip=[pelvis[0]+.15,pelvis[1]-.05,pelvis[2]];
    const leftShoulder=shoulder("left"), rightShoulder=shoulder("right");
    const elbow=(shoulderPoint,hand)=>hand?shoulderPoint.map((value,index)=>value+(hand[index]-value)*.52):null;
    const knee=(hip,foot)=>foot?hip.map((value,index)=>value+(foot[index]-value)*.54):null;
    const leftElbow=elbow(leftShoulder,leftHand), rightElbow=elbow(rightShoulder,rightHand);
    const leftKnee=knee(leftHip,leftFoot), rightKnee=knee(rightHip,rightFoot);
    const headCenter=head?[head[0],head[1]+.2,head[2]]:[pelvis[0],pelvis[1]+.95,pelvis[2]+.04];
    const neckBase=[pelvis[0],pelvis[1]+.72,pelvis[2]];
    const localPositions={
      pelvis:[pelvis[0],pelvis[1]+.35,pelvis[2]],
      head:headCenter,
      leftArm:leftElbow?midpoint(leftShoulder,leftElbow):null,
      rightArm:rightElbow?midpoint(rightShoulder,rightElbow):null,
      leftForearm:leftHand&&leftElbow?midpoint(leftElbow,leftHand):null,
      rightForearm:rightHand&&rightElbow?midpoint(rightElbow,rightHand):null,
      leftLeg:leftKnee?midpoint(leftHip,leftKnee):null,
      rightLeg:rightKnee?midpoint(rightHip,rightKnee):null,
      leftShin:leftFoot&&leftKnee?midpoint(leftKnee,leftFoot):null,
      rightShin:rightFoot&&rightKnee?midpoint(rightKnee,rightFoot):null,
      neck:midpoint(neckBase,headCenter),
      pack:[pelvis[0],pelvis[1]+.45,pelvis[2]-.27]
    };
    const localSegments={
      leftArm:leftElbow?[leftShoulder,leftElbow]:null,
      rightArm:rightElbow?[rightShoulder,rightElbow]:null,
      leftForearm:leftHand&&leftElbow?[leftElbow,leftHand]:null,
      rightForearm:rightHand&&rightElbow?[rightElbow,rightHand]:null,
      leftLeg:leftKnee?[leftHip,leftKnee]:null,
      rightLeg:rightKnee?[rightHip,rightKnee]:null,
      leftShin:leftFoot&&leftKnee?[leftKnee,leftFoot]:null,
      rightShin:rightFoot&&rightKnee?[rightKnee,rightFoot]:null,
      neck:[neckBase,headCenter]
    };
    for(const command of submission.commands) {
      if(command.entityId!==rig.entityId)continue;
      const partName=Object.keys(rig.parts).find(name=>rig.parts[name]===command.partId);
      const local=localPositions[partName];
      if(!local)continue;
      const segment=localSegments[partName];
      if(segment) {
        const toWorld=point=>[rig.origin[0]+point[0]*gestureScale,point[1]*gestureScale,rig.origin[2]+point[2]*gestureScale];
        orientBoxAlongSegment(command,toWorld(segment[0]),toWorld(segment[1]));
      } else {
        command.worldTransform[12]=rig.origin[0]+local[0]*gestureScale;
        command.worldTransform[13]=local[1]*gestureScale;
        command.worldTransform[14]=rig.origin[2]+local[2]*gestureScale;
      }
    }
  }
  return true;
}
function setScene(index, now=performance.now()) {
  sceneIndex = (index + scenes.length) % scenes.length;
  paused = false;
  pauseButton.textContent = "Pause";
  sceneStarted = now;
  const scene = currentScene();
  title.textContent = scene.title;
  subtitle.textContent = scene.subtitle;
  caption.textContent = scene.caption;
  progress.setAttribute("aria-label", "Scene " + (sceneIndex+1) + " of " + scenes.length);
  nextButton.textContent = sceneIndex===scenes.length-1 ? "Enter the archive" : "Next situation";
}
function cameraFor(scene, elapsed) {
  const base=scene.observer.position, target=scene.observer.target;
  const orbit=reducedMotion?0:Math.sin(elapsed/8500*Math.PI*2)*.42;
  const eye=[base[0]+orbit,base[1]+Math.sin(elapsed/8500*Math.PI)*.10,base[2]];
  return {eye,target};
}
function renderFrame(now) {
  if (disposed || !backend || !scenes.length) return;
  if (!paused) {
    const elapsed=now-sceneStarted;
    const scene=currentScene();
    const camera=cameraFor(scene,elapsed);
    const dx=camera.eye[0]-camera.target[0],dy=camera.eye[1]-camera.target[1],dz=camera.eye[2]-camera.target[2];
    const distance=Math.hypot(dx,dy,dz);
    const decision=nearestRendererDecision(distance);
    const input=JSON.parse(JSON.stringify(scene.submission));
    input.commands=commandsAtRepresentation(scene,decision);
    applyGestureMotion(scene,input,elapsed);
    input.view.observerPosition=camera.eye;
    input.view.viewMatrix=lookAt(camera.eye,camera.target);
    input.view.projectionMatrix=perspective(canvas.width,canvas.height);
    const snapshot=parseSubmission(input);
    backend.render(snapshot);
    if (!lastPolicyDecision || lastPolicyDecision.horizonId!==decision.horizonId) {
      policyLabel.textContent="Renderer-generated policy · "+decision.horizon+" · "+decision.representation+" · "+decision.updatesPerSecond+" Hz";
      lastPolicyDecision=decision;
    }
    const fill=Math.min(1,elapsed/DURATION_MS);
    progress.style.setProperty("--scene-fill",String(fill));
    if (!reducedMotion && elapsed>=DURATION_MS) { if(sceneIndex<scenes.length-1) setScene(sceneIndex+1,now); else { enterLinks.hidden=false; paused=true; pausedAt=now; pauseButton.textContent="Sequence complete"; } }
  }
  frameHandle=requestAnimationFrame(renderFrame);
}
async function loadPinnedProviderModule(path) {
  const response=await fetch(PROVIDER_ROOT+path,{cache:"force-cache"});
  if(!response.ok) throw new Error("Pinned Visualize module fetch failed: "+path+" ("+response.status+")");
  const source=await response.text();
  const moduleUrl=URL.createObjectURL(new Blob([source],{type:"text/javascript"}));
  try{return await import(moduleUrl);}finally{URL.revokeObjectURL(moduleUrl);}
}
async function initialize() {
  try {
    status.textContent="Loading pinned Visualize provider modules…";
    const [parserModule,backendModule] = await Promise.all([
      loadPinnedProviderModule("browser-submission.mjs"),
      loadPinnedProviderModule("browser-webgpu-backend.mjs")
    ]);
    parseSubmission=parserModule.parseVisualizerBrowserSubmission;
    renderBackend=backendModule.createVisualizerWebGpuBackend;
    const [sceneResponse,policyResponse,gestureResponse]=await Promise.all([
      fetch("data/soldier-cinematic.v1.json"),
      fetch("data/renderer-policy.v1.json"),
      fetch("data/gesture-motion-trace.v1.json")
    ]);
    if(!sceneResponse.ok||!policyResponse.ok) throw new Error("Scene or Renderer policy artifact unavailable.");
    const sceneDocument=await sceneResponse.json();
    policy=await policyResponse.json();
    gestureScale=sceneDocument.gestureRigMap?.scale??0.9;
    if(gestureResponse.ok){
      const trace=await gestureResponse.json();
      if(trace.schema==="gestures.motion-trace.v1"&&trace.source?.revision==="ebf64fb3e4a19479f5b9eda83a017632fa9d8cc1"&&trace.coordinateSpace?.frameId==="gesture.local"&&trace.coordinateSpace?.physicalStatus==="requested-motion-only"){
        gestureTrace=trace;
        if(sceneDocument.scenes.some(scene=>!gestureTrace.procedures.some(item=>item.gestureId===scene.gestureId)))throw new Error("A scene references a missing Gestures procedure.");
      }
    }
    if(sceneDocument.schema!=="singularity-soldiers.cinematic-scenes.v1"||sceneDocument.evidenceClass!=="ILLUSTRATIVE_SYNTHETIC_SCENES_NOT_LIVE_RAWWAR_OR_HISTORICAL_RECONSTRUCTION") throw new Error("Unsupported or unlabelled scene manifest.");
    if(sceneDocument.visualizerProvider?.revision!==VISUALIZE_REVISION||sceneDocument.coordinateSpace?.unit!=="metre") throw new Error("Scene/provider revision or coordinate-unit provenance mismatch.");
    if(sceneDocument.gesturesProvider?.revision!=="ebf64fb3e4a19479f5b9eda83a017632fa9d8cc1"||!Number.isFinite(gestureScale)||gestureScale<=0) throw new Error("Gestures source pin or consumer rig-map scale is invalid.");
    if(!/^[0-9a-f]{40}$/.test(sceneDocument.source?.revision||"")) throw new Error("Scene source revision is not a full commit SHA.");
    if(policy.generatedBy!=="TheSingularityWorkshop.Renderer.ObserverRepresentationPolicy+RendererComputationMachine"||policy.selectionMatrix.length!==45) throw new Error("Renderer policy manifest failed validation.");
    scenes=sceneDocument.scenes;
    if(!Array.isArray(scenes)||scenes.length<3) throw new Error("At least three scene snapshots are required.");
    if(scenes.some(scene=>scene.submission?.schema!==SUBMISSION_SCHEMA)) throw new Error("A scene does not use the pinned Visualize browser submission schema.");
    if(!navigator.gpu) throw new Error("WebGPU is unavailable in this browser. Use the accessible archive links below.");
    const adapter=await navigator.gpu.requestAdapter();
    if(!adapter) throw new Error("No compatible WebGPU adapter was returned.");
    device=await adapter.requestDevice();
    context=canvas.getContext("webgpu");
    if(!context) throw new Error("Could not acquire the WebGPU canvas context.");
    const format=navigator.gpu.getPreferredCanvasFormat();
    context.configure({device,format,alphaMode:"opaque"});
    backend=renderBackend({device,context,format});
    device.lost.then(info=>{backend?.dispose();backend=null;status.textContent="WebGPU device lost: "+info.message+". Use the archive links or reload.";});
    resize();
    setScene(0);
    status.textContent="Visualize WebGPU backend active · "+scenes.length+" synthetic situations · "+(gestureTrace?"Gestures local-position box-rig mapping active":"static figure fallback")+" · "+VISUALIZE_REVISION.slice(0,12);
    if(reducedMotion) {
      status.textContent+=" · Reduced motion: automatic scene transitions disabled.";
      pauseButton.disabled=true;
    }
    frameHandle=requestAnimationFrame(renderFrame);
  } catch(error) {
    status.textContent="3D presentation unavailable: "+(error?.message||String(error))+". The scene is not replaced by SVG or a second renderer; use the direct-access destinations below.";
    canvas.setAttribute("hidden","");
    enterLinks.hidden=false;
  }
}
function resize() {
  const rect=canvas.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
  const width=Math.max(1,Math.round(rect.width*dpr)),height=Math.max(1,Math.round(rect.height*dpr));
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
}
function nextScene() {
  if(sceneIndex===scenes.length-1){enterLinks.hidden=false;window.location.href="archive.html";return;}
  setScene(sceneIndex+1);
}
nextButton.addEventListener("click",nextScene);
pauseButton.addEventListener("click",()=>{
  if(reducedMotion)return;
  paused=!paused;
  if(paused){pausedAt=performance.now();pauseButton.textContent="Resume sequence";}
  else{sceneStarted+=performance.now()-pausedAt;pauseButton.textContent="Pause";}
});
replayButton.addEventListener("click",()=>{paused=false;pauseButton.textContent="Pause";setScene(0);});
skipButton.addEventListener("click",()=>{window.location.href="archive.html";});
window.addEventListener("resize",resize);
document.addEventListener("visibilitychange",()=>{if(document.hidden&&!paused){paused=true;pausedAt=performance.now();pauseButton.textContent="Resume sequence";}});
window.addEventListener("pagehide",()=>{disposed=true;if(frameHandle)cancelAnimationFrame(frameHandle);backend?.dispose();context?.unconfigure();device?.destroy();},{once:true});
initialize();
