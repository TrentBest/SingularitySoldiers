(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const left = $("left-foot"), right = $("right-foot"), start = $("start"), reset = $("reset"), tempo = $("tempo");
  const facingButtons = [...document.querySelectorAll("[data-facing]")];
  const lights = ["beat-a","beat-b","beat-c","beat-d"].map($);
  const callSequence = ["left","right","front","about","right","front","left","about"];
  const arrows = {front:"↑",left:"←",right:"→",about:"↓"};
  let active=false, timer=null, beatTimeout=null, beat=0, expected="left", steps=0, hits=0, misses=0, streak=0, best=0, callCount=0, pendingFacing=null, lastBeatAt=0, interval=60000/80, beatWindow=210, facingIndex="front", attemptTakenThisBeat=false, facingMisses=0;
  function setFeedback(message){$("feedback").textContent=message;}
  const squadCall=$("squad-callout"), squad=$("squad-display");
  let marchTrace=null, traceFrame=0, traceStartedAt=0, traceDuration=1;
  const marchers=[...document.querySelectorAll(".marcher")];
  const traceStatus=$("gesture-status");
  function loadMarchTrace(){
    fetch("data/gesture-motion-trace.v1.json").then(response=>{if(!response.ok)throw new Error("HTTP "+response.status);return response.json();}).then(document=>{
      if(document.schema!=="gestures.motion-trace.v1")throw new Error("Unsupported trace schema");
      const procedure=document.procedures.find(item=>item.gestureId==="soldier.march");
      if(!procedure||!Array.isArray(procedure.poses)||procedure.poses.length<2)throw new Error("soldier.march samples missing");
      for(const name of ["left_foot","right_foot","left_hand","right_hand"]){
        if(!procedure.poses.every(pose=>pose.transforms&&pose.transforms[name]&&Array.isArray(pose.transforms[name].position)))throw new Error("Missing evaluated track: "+name);
      }
      marchTrace=procedure;traceDuration=procedure.durationSeconds;
      marchTrace.footBaseline={left:Math.min(...procedure.poses.map(pose=>pose.transforms.left_foot.position[1])),right:Math.min(...procedure.poses.map(pose=>pose.transforms.right_foot.position[1]))};
      if(active)startTracePlayback();
      if(traceStatus)traceStatus.textContent="GESTURES EVALUATOR TRACE LOADED · "+procedure.sampleCount+" SAMPLES · "+document.source.revision.slice(0,12);
      squad?.setAttribute("data-motion-source","gestures-evaluator");
    }).catch(error=>{
      if(traceStatus)traceStatus.textContent="GESTURES TRACE UNAVAILABLE · CSS STAND-IN ONLY · "+error.message;
    });
  }
  function applyMarchTrace(){
    if(!active||!marchTrace)return;
    const elapsed=((performance.now()-traceStartedAt)/1000)%traceDuration;
    const position=elapsed/traceDuration*(marchTrace.poses.length-1);
    const first=Math.floor(position), second=Math.min(first+1,marchTrace.poses.length-1), blend=position-first;
    const a=marchTrace.poses[first].transforms,b=marchTrace.poses[second].transforms;
    const lerp=(x,y)=>x+(y-x)*blend;
    const leftY=lerp(a.left_foot.position[1],b.left_foot.position[1]);
    const rightY=lerp(a.right_foot.position[1],b.right_foot.position[1]);
    const leftHandY=lerp(a.left_hand.position[1],b.left_hand.position[1]);
    const rightHandY=lerp(a.right_hand.position[1],b.right_hand.position[1]);
    marchers.forEach((actor,index)=>{
      const phase=(index%4)*0.035;
      const lift=index%2===0?leftY-marchTrace.footBaseline.left:rightY-marchTrace.footBaseline.right;
      actor.style.transform="translateY("+(-lift*34)+"px)";
      actor.style.setProperty("--gesture-arm-balance",String(leftHandY-rightHandY+phase));
      actor.dataset.poseSample=String(first);
    });
    traceFrame=requestAnimationFrame(applyMarchTrace);
  }
  function startTracePlayback(){if(!marchTrace||traceFrame)return;traceStartedAt=performance.now();traceFrame=requestAnimationFrame(applyMarchTrace);}
  function stopTracePlayback(){if(traceFrame)cancelAnimationFrame(traceFrame);traceFrame=0;marchers.forEach(actor=>{actor.style.transform="";actor.removeAttribute("data-pose-sample");});}
  loadMarchTrace();
  function squadVoice(message){if(squadCall){squadCall.textContent=message;squadCall.classList.remove("speak");void squadCall.offsetWidth;squadCall.classList.add("speak");}}
  function animateSquad(){if(!squad)return;squad.dataset.phase=beat%2?"left":"right";squad.classList.toggle("marching",active);squad.querySelectorAll(".marcher").forEach((actor,index)=>{actor.style.setProperty("--delay",(index%4)*-0.055+"s");actor.dataset.step=beat%2?"left":"right";});}
  function updateMetrics(){ $("steps").textContent=steps; $("streak").textContent=streak; const total=hits+misses; $("accuracy").textContent=total?Math.round(hits/total*100)+"%":"—"; }
  function enableControls(on){left.disabled=!on;right.disabled=!on;facingButtons.forEach(button=>button.disabled=!on);}
  function updateTempo(){interval=60000/Number(tempo.value);beatWindow=Math.min(260,interval*.34);$("bpm").textContent=tempo.value;$("tempo-value").textContent=tempo.value+" BPM";}
  function cueFoot(){ $("next-foot").textContent=expected.toUpperCase(); $("timing").textContent="WAIT FOR THE BEAT"; $("ghost-left").classList.toggle("active",expected==="left"); $("ghost-right").classList.toggle("active",expected==="right"); }
  function face(direction){facingIndex=direction;$("facing-indicator").textContent=arrows[direction];$("formation-hint").textContent="Responded orientation: "+direction.toUpperCase()+". Hold your interval.";}
  function issueFacingCall(){pendingFacing=callSequence[callCount%callSequence.length];callCount++;$("call-title").textContent="FACE "+pendingFacing.toUpperCase()+"!";$("call-copy").textContent="Respond to the instructor's facing call. Select the matching direction before the next call."; $("facing-prompt").textContent="COMMAND ACTIVE: FACE "+pendingFacing.toUpperCase();$("formation-hint").textContent="Commanded orientation: "+pendingFacing.toUpperCase()+". Current facing remains "+facingIndex.toUpperCase()+" until you respond.";setFeedback("Facing call issued: "+pendingFacing.toUpperCase()+". Respond using the command controls.");squadVoice("INSTRUCTOR: FACE "+pendingFacing.toUpperCase()+"!");}
  function tick(){
    beat++;animateSquad();lastBeatAt=performance.now();attemptTakenThisBeat=false;clearTimeout(beatTimeout);beatTimeout=setTimeout(()=>{if(active&&!attemptTakenThisBeat){misses++;streak=0;updateMetrics();setFeedback("Missed "+expected+" foot. Rejoin the next beat; keep alternating.");}},beatWindow);lights.forEach((light,index)=>light.classList.toggle("on",index===((beat-1)%4)));
    $("pulse").classList.remove("tick");void $("pulse").offsetWidth;$("pulse").classList.add("tick");
    $("phase").textContent="DRILL ACTIVE / BEAT "+beat;
    if(beat%4===1){squadVoice(beat===1?"INSTRUCTOR: FALL IN! LEFT… LEFT…":"SQUAD: LEFT… LEFT…");$("call-title").textContent="Keep the cadence."; $("call-copy").textContent="Alternate feet on each pulse. Watch the ghost foot cue and maintain a steady interval.";}
    if(beat%8===1&&beat>1)issueFacingCall();
    if(beat%8===0&&pendingFacing){const missed=pendingFacing;pendingFacing=null;facingMisses++;$("call-title").textContent="No response recorded.";$("facing-prompt").textContent="Facing call missed. Await the next instruction.";updateMetrics();setFeedback("No response to FACE "+missed.toUpperCase()+". The commanded orientation was not achieved.");}
    cueFoot();
  }
  function step(foot){
    if(!active)return;
    const now=performance.now(),delta=Math.abs(now-lastBeatAt);
    if(delta>beatWindow){streak=0;setFeedback("Outside the cadence window. Wait for the next pulse.");updateMetrics();return;}
    if(attemptTakenThisBeat){setFeedback("One footfall per beat. Wait for the next pulse.");return;}
    attemptTakenThisBeat=true;
    if(foot!==expected){misses++;streak=0;setFeedback("Wrong foot. Expected "+expected.toUpperCase()+"; wait for the next beat and try again.");updateMetrics();return;}
    steps++;hits++;streak++;best=Math.max(best,streak);
    const button=foot==="left"?left:right;button.classList.add("hit");setTimeout(()=>button.classList.remove("hit"),140);
    $("player-ghost").style.transform="translate(-50%,-50%) translateY("+((beat%2)?-5:5)+"px)";
    expected=expected==="left"?"right":"left";cueFoot();updateMetrics();
    setFeedback(delta<beatWindow*.55?"Good step. Right on cadence.":"Step accepted. Tighten your timing for a cleaner march.");
  }
  function respondFacing(direction){
    if(!active||!pendingFacing)return;
    if(direction===pendingFacing){$("call-title").textContent="Correct response.";pendingFacing=null;face(direction);$("facing-prompt").textContent="Facing call acknowledged. Hold formation.";setFeedback("Correct facing response. Keep the cadence.");}
    else{setFeedback("Not that direction. Instructor called "+pendingFacing.toUpperCase()+".");}
  }
  function begin(){
    if(active){active=false;clearInterval(timer);clearTimeout(beatTimeout);timer=null;beatTimeout=null;start.textContent="RESUME DRILL ↗";$("phase").textContent="PAUSED";enableControls(false);setFeedback("Drill paused. Resume when ready.");stopTracePlayback();if(squad){squad.classList.remove("marching");squadVoice("SQUAD: AT EASE.");}return;}
    active=true;enableControls(true);startTracePlayback();start.textContent="PAUSE DRILL";$("phase").textContent="DRILL ACTIVE";$("call-title").textContent="Step off."; $("call-copy").textContent="Left foot first. Match the pulse, then alternate.";lastBeatAt=performance.now();timer=setInterval(tick,interval);if(squad)squadVoice("INSTRUCTOR: COMPANY… ATTENTION!");tick();setFeedback("Drill underway. The eight-actor training squad is marching on the shared cadence.");}
  function restart(){active=false;stopTracePlayback();clearInterval(timer);clearTimeout(beatTimeout);timer=null;beatTimeout=null;beat=steps=hits=misses=streak=best=callCount=facingMisses=0;expected="left";pendingFacing=null;lastBeatAt=0;facingIndex="front";attemptTakenThisBeat=false;enableControls(false);start.textContent="BEGIN DRILL ↗";$("phase").textContent="STANDBY";if(squad){squad.classList.remove("marching");squad.dataset.phase="left";squadVoice("SQUAD STANDING BY");}$("call-title").textContent="At ease.";$("call-copy").textContent="Press Begin Drill when you are ready. Watch the cadence indicator before taking your first step.";$("facing-prompt").textContent="When a facing call is issued, respond with the matching direction. Command intent and your responded orientation remain distinct.";lights.forEach(x=>x.classList.remove("on"));$("player-ghost").style.transform="translate(-50%,-50%)";$("facing-indicator").textContent=arrows.front;$("formation-hint").textContent="Stand on the marked position, facing forward.";cueFoot();updateMetrics();setFeedback("Instructor standing by. This exercise uses a visual metronome; no sound or motion sensor is required.");}
  left.addEventListener("click",()=>step("left"));right.addEventListener("click",()=>step("right"));
  facingButtons.forEach(button=>button.addEventListener("click",()=>respondFacing(button.dataset.facing)));
  start.addEventListener("click",begin);reset.addEventListener("click",restart);
  tempo.addEventListener("input",()=>{updateTempo();if(active){clearInterval(timer);timer=setInterval(tick,interval);setFeedback("Cadence adjusted to "+tempo.value+" beats per minute.");}});
  document.addEventListener("keydown",event=>{if(event.repeat||event.target.matches("input,button"))return;if(event.key.toLowerCase()==="f")step("left");if(event.key.toLowerCase()==="j")step("right");});
  updateTempo();cueFoot();updateMetrics();
})();