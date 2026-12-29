(() => {
  "use strict";
  const canvas = document.querySelector("#world");
  const ctx = canvas.getContext("2d", { alpha: false });
  const $ = (id) => document.getElementById(id);
  const arrival = $("arrival");
  const pause = $("pause-screen");
  const projection = $("projection");
  const prompt = $("prompt");
  const sector = $("sector");
  const coordinates = $("coordinates");
  const keys = new Set();
  const introBeats = [
    ["A soldier is<br><em>more than a unit.</em>", "Enter the archive built around the person behind the callsign — and the systems, choices, and consequences that shape a life of service.", "ARRIVAL SEQUENCE / 01"],
    ["One person.<br><em>A whole system.</em>", "Identity, organization, authority, qualification, readiness, equipment, and sustainment are connected — but they are not interchangeable.", "PURPOSE / 02"],
    ["One truth.<br><em>Clear boundaries.</em>", "raWWar owns simulation truth. SingularitySoldiers explains the soldier domain. StoryBuilder owns fictional history and canon.", "COMPOSITION / 03"],
    ["Evidence before<br><em>assertion.</em>", "The people and records in this outpost are synthetic teaching fixtures. No live raWWar soldier data is connected.", "PROOF / 04"],
    ["The archive is<br><em>open.</em>", "Explore the terminals, inspect a dossier, and follow the evidence into the field manual or personnel archive.", "EXPLORE / 05"]
  ];
  const terminals = [
    { id:"identity", x:3.5, y:3.5, title:"Identity & belonging", kicker:"ARCHIVE TERMINAL / 001", copy:"A soldier exists within relationships: stable identity, faction, sub-faction, organization, facility, unit, and time-bounded assignment. The hierarchy is a teaching model; real attachments and command relationships need explicit records.", color:"#74dce9", link:"index.html#organization" },
    { id:"capability", x:6.5, y:3.5, title:"Capability & readiness", kicker:"ARCHIVE TERMINAL / 002", copy:"Qualification is demonstrated capability. Authorization is permission. Readiness is contextual availability. Equipment condition and sustainment affect what can actually be done. The dossier fixtures illustrate these distinctions; they are not real certifications or simulation state.", color:"#e8bd75", link:"index.html#systems" },
    { id:"memory", x:9.5, y:3.5, title:"Service & memory", kicker:"ARCHIVE TERMINAL / 003", copy:"A service record connects activities and outcomes to their sources. StoryBuilder preserves fictional history, canon status, characters, campaigns, and scenes. Narrative perspective must never overwrite an operational event.", color:"#b69bff", link:"index.html#stories" },
    { id:"leap", x:6.5, y:7.0, title:"Leap Across Time", kicker:"LEAP CHAMBER / FICTIONAL PREVIEW", copy:"The archive becomes a passage between lives. Each leap places you inside a soldier\u2019s circumstances; resolve a human dilemma to continue. This first destination is an explicitly fictional near-future orbital rescue coordination exercise, not a historical event or live operational procedure.", color:"#83d7c2", link:"orbital-rescue.html" }
  ];
  const map = [
    "############",
    "#..........#",
    "#..........#",
    "#..........#",
    "#..........#",
    "#..........#",
    "#..........#",
    "#..........#",
    "#..........#",
    "#..........#",
    "#..........#",
    "############"
  ];
  const player = { x:6.0, y:9.0, angle:-Math.PI/2 };
  let width=0, height=0, dpr=1, running=false, introTimer=null, beat=0, last=0, selected=null, helpVisible=false;
  const fov=Math.PI/3;
  function resize(){
    const rect=canvas.getBoundingClientRect(); dpr=Math.min(window.devicePixelRatio||1,1.7);
    width=rect.width; height=rect.height; canvas.width=Math.max(1,Math.floor(width*dpr)); canvas.height=Math.max(1,Math.floor(height*dpr));
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function wallAt(x,y){const mx=Math.floor(x),my=Math.floor(y);return !map[my]||map[my][mx]!==".";}
  function castRay(angle){
    const sin=Math.sin(angle),cos=Math.cos(angle); let dist=0,hitSide=0,hitX=0;
    const step=0.035;
    while(dist<18){dist+=step;const x=player.x+cos*dist,y=player.y+sin*dist;if(wallAt(x,y)){hitSide=Math.abs((x-Math.floor(x))-.5)>Math.abs((y-Math.floor(y))-.5)?1:0;hitX=hitSide?y-Math.floor(y):x-Math.floor(x);break;}}
    return {dist:Math.max(.05,dist*Math.cos(angle-player.angle)),side:hitSide,hitX};
  }
  function drawWorld(){
    const horizon=height*.49;
    const sky=ctx.createLinearGradient(0,0,0,horizon);sky.addColorStop(0,"#07101b");sky.addColorStop(1,"#182c3c");ctx.fillStyle=sky;ctx.fillRect(0,0,width,horizon);
    const floor=ctx.createLinearGradient(0,horizon,0,height);floor.addColorStop(0,"#172a35");floor.addColorStop(1,"#050a11");ctx.fillStyle=floor;ctx.fillRect(0,horizon,width,height-horizon);
    const strips=Math.max(160,Math.floor(width/2));const depth=[];
    for(let i=0;i<strips;i++){
      const cameraX=(2*i/strips)-1;const rayAngle=player.angle+Math.atan(cameraX*Math.tan(fov/2));const hit=castRay(rayAngle);depth[i]=hit.dist;
      const lineH=Math.min(height*2,height/hit.dist);const y=horizon-lineH/2;
      const seam=Math.floor(hit.hitX*7)%2;const shade=Math.max(24,130-hit.dist*10-(hit.side?20:0)-seam*8);
      ctx.fillStyle=`rgb(${Math.floor(shade*.56)},${Math.floor(shade*.82)},${shade})`;ctx.fillRect(i*width/strips,y,width/strips+1,lineH);
      const glow=Math.max(0,1-hit.dist/8)*.12;ctx.fillStyle=`rgba(108,220,235,${glow})`;ctx.fillRect(i*width/strips,y,width/strips+1,2);
      ctx.fillStyle="rgba(3,8,14,.28)";ctx.fillRect(i*width/strips,y+lineH*.82,width/strips+1,Math.max(1,lineH*.18));
    }
    const visible=terminals.map(t=>{const dx=t.x-player.x,dy=t.y-player.y;let a=Math.atan2(dy,dx)-player.angle;while(a>Math.PI)a-=Math.PI*2;while(a< -Math.PI)a+=Math.PI*2;return {...t,dist:Math.hypot(dx,dy),angle:a};}).filter(t=>Math.abs(t.angle)<fov*.85&&t.dist>.3).sort((a,b)=>b.dist-a.dist);
    let aim=null,best=.16;
    for(const t of visible){
      const screenX=width*(.5+Math.tan(t.angle)/Math.tan(fov/2)*.5);const size=Math.min(height*.68,height/(t.dist*.92));const x=screenX-size*.32,y=horizon-size*.76;
      const col=Math.max(0,Math.min(strips-1,Math.floor(screenX/width*strips)));
      if(depth[col]&&depth[col]<t.dist*.88)continue;
      ctx.save();ctx.shadowColor=t.color;ctx.shadowBlur=18;ctx.fillStyle="#0b1b29";ctx.strokeStyle=t.color;ctx.lineWidth=2;
      ctx.fillRect(x,y,size*.64,size*.76);ctx.strokeRect(x,y,size*.64,size*.76);
      ctx.fillStyle=t.color;ctx.fillRect(x+size*.1,y+size*.1,size*.44,size*.035);
      ctx.shadowBlur=0;ctx.fillStyle="rgba(220,244,249,.9)";ctx.font=`bold ${Math.max(8,size*.085)}px monospace`;ctx.textAlign="center";ctx.fillText("ARCHIVE",x+size*.32,y+size*.3);
      ctx.fillStyle=t.color;ctx.beginPath();ctx.arc(x+size*.32,y+size*.48,size*.09,0,Math.PI*2);ctx.fill();
      ctx.restore();
      if(Math.abs(t.angle)<best){best=Math.abs(t.angle);aim=t;}
    }
    selected=aim;
    if(aim){prompt.textContent=`[ CLICK ] INSPECT ${aim.title.toUpperCase()}`;prompt.classList.add("ready");}else{prompt.textContent="LOOK TOWARD A TERMINAL · LEFT CLICK TO INSPECT";prompt.classList.remove("ready");}
    sector.textContent=player.y<5?"PERSONNEL TERMINALS":player.y<7?"ARCHIVE RING":"ARRIVAL CHAMBER";
    coordinates.textContent=`GRID ${String(Math.floor(player.x)).padStart(2,"0")} : ${String(Math.floor(player.y)).padStart(2,"0")}`;
    drawGrid();
  }
  function drawGrid(){
    const horizon=height*.49;ctx.strokeStyle="rgba(112,205,218,.11)";ctx.lineWidth=1;
    for(let i=1;i<=9;i++){const p=i/10;const y=horizon+(height-horizon)*p*p;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(width,y);ctx.stroke();}
    for(let i=-8;i<=8;i++){ctx.beginPath();ctx.moveTo(width*.5+i*width*.035,horizon);ctx.lineTo(width*.5+i*width*.17,height);ctx.stroke();}
  }
  function move(dt){
    const speed=2.2*dt,turn=1.85*dt;
    if(keys.has("ArrowLeft"))player.angle-=turn;if(keys.has("ArrowRight"))player.angle+=turn;
    const forward=(keys.has("w")||keys.has("W")||keys.has("ArrowUp")?1:0)-(keys.has("s")||keys.has("S")||keys.has("ArrowDown")?1:0);
    const strafe=(keys.has("d")||keys.has("D")?1:0)-(keys.has("a")||keys.has("A")?1:0);
    const dx=(Math.cos(player.angle)*forward+Math.cos(player.angle+Math.PI/2)*strafe)*speed;
    const dy=(Math.sin(player.angle)*forward+Math.sin(player.angle+Math.PI/2)*strafe)*speed;
    if(!wallAt(player.x+dx+.18,player.y)&&!wallAt(player.x+dx-.18,player.y))player.x+=dx;
    if(!wallAt(player.x,player.y+dy+.18)&&!wallAt(player.x,player.y+dy-.18))player.y+=dy;
  }
  function frame(now){
    if(!running)return;const dt=Math.min(.05,(now-last)/1000||0);last=now;move(dt);drawWorld();requestAnimationFrame(frame);
  }
  function start(){arrival.classList.add("hidden");pause.hidden=true;running=true;last=performance.now();requestAnimationFrame(frame);}
  function pauseGame(){if(!running)return;running=false;keys.clear();pause.hidden=false;}
  function showIntro(){running=false;pause.hidden=true;projection.hidden=true;arrival.classList.remove("hidden");beat=0;showBeat();clearInterval(introTimer);introTimer=setInterval(()=>{beat++;if(beat>=introBeats.length){clearInterval(introTimer);return;}showBeat();},4200);}
  function showBeat(){const b=introBeats[beat];$("arrival-title").innerHTML=b[0];$("arrival-copy").textContent=b[1];$("arrival-index").textContent=b[2];$("arrival-progress").style.width=`${(beat+1)/introBeats.length*100}%`;}
  function inspect(){if(!selected)return;const t=selected;$("projection-kicker").textContent=t.kicker;$("projection-title").textContent=t.title;$("projection-copy").textContent=t.copy;$("projection-link").href=t.link;projection.hidden=false;}
  function closeProjection(){projection.hidden=true;}
  $("explore").addEventListener("click",()=>{clearInterval(introTimer);start();});
  $("replay").addEventListener("click",showIntro);$("replay-pause").addEventListener("click",showIntro);
  $("resume").addEventListener("click",start);$("projection-close").addEventListener("click",closeProjection);
  $("help-toggle").addEventListener("click",()=>{helpVisible=!helpVisible;$("controls-help").classList.toggle("show",helpVisible);});
  document.querySelectorAll("[data-hold]").forEach(button=>{
    const key=button.dataset.hold;
    button.addEventListener("pointerdown",event=>{event.preventDefault();keys.add(key);button.setPointerCapture(event.pointerId);});
    const release=()=>keys.delete(key);
    button.addEventListener("pointerup",release);button.addEventListener("pointercancel",release);button.addEventListener("lostpointercapture",release);
  });
  canvas.addEventListener("click",inspect);
  window.addEventListener("keydown",e=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key))e.preventDefault();if(e.key==="Escape"){if(!projection.hidden)closeProjection();else pauseGame();return;}if(!projection.hidden)return;keys.add(e.key);});
  window.addEventListener("keyup",e=>keys.delete(e.key));window.addEventListener("blur",()=>keys.clear());
  window.addEventListener("resize",resize);resize();drawWorld();showBeat();
  // Intro remains silent; audio is intentionally absent until rights-cleared assets and user-initiated playback are available.
})();
