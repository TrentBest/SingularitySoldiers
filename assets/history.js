(() => {
"use strict";
const beats=[
 ["01 / THRESHOLD — THE ANCIENT WORLD","Before the modern uniform, organized soldiers defended cities, guarded routes, and served the first states. This archive begins with the human record.","ANCIENT NEAR EAST","ancient","Soldiers<br><em>Across Time.</em>"],
 ["02 / REVEAL — CLASSICAL ARMIES","Citizen forces and professional legions show how discipline, engineering, training, and supply became institutional strengths.","CLASSICAL MEDITERRANEAN","classical","The soldier<br><em>and the state.</em>"],
 ["03 / DEMONSTRATION — MEDIEVAL EURASIA","Steppe mobility and imperial campaigns depended on alliances, intelligence, remounts, river fleets, and specialists across many peoples. Kublai's Yuan host is one such complex system.","MEDIEVAL EURASIA","medieval","An army<br><em>is a system.</em>"],
 ["04 / IDENTITY — POWDER TO INDUSTRY","SingularitySoldiers is a soldier-domain archive for history, service, training, and evidence. Gunpowder, industry, and mass mobilization changed the soldier's world.","EARLY MODERN → INDUSTRIAL AGE","early-modern-industrial","Singularity<br><em>Soldiers.</em>"],
 ["05 / INVITATION — THE CONTEMPORARY SOLDIER","The tools change; human judgment, responsibility, and consequence remain. Explore six sourced eras, inspect the evidence, then enter the Kublai Yuan field reconstruction.","CONTEMPORARY","contemporary","Explore<br><em>the record.</em>"]
];
let beat=0,timer=null,paused=false;const $=id=>document.getElementById(id),reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function show(){const b=beats[beat];$("sequence").textContent=b[0];$("cinema-copy").textContent=b[1];$("era-label").textContent=b[2];$("progress").style.width=((beat+1)/beats.length*100)+"%";document.querySelector(".figure-stage").dataset.era=b[3];$("main-title").innerHTML=b[4];$("next").textContent=beat===beats.length-1?"EXPLORE THE ARCHIVE ↓":"NEXT BEAT ↗";$("pause").textContent=paused?"RESUME":"PAUSE";$("pause").setAttribute("aria-pressed",String(paused));$("pause").disabled=reducedMotion||beat===beats.length-1;}
function stop(){if(timer!==null){window.clearInterval(timer);timer=null;}}
function startTimer(){if(reducedMotion||paused||timer!==null||beat===beats.length-1)return;timer=window.setInterval(()=>{if(beat<beats.length-1){beat++;show();}else stop();},5500);}
function advance(){if(beat===beats.length-1){stop();$("eras").scrollIntoView({behavior:reducedMotion?"auto":"smooth"});return;}beat++;show();if(beat===beats.length-1)stop();else if(!paused){stop();startTimer();}}
function play(){stop();beat=0;paused=false;show();startTimer();}
function togglePause(){if(reducedMotion)return;paused=!paused;if(paused)stop();else startTimer();show();}
$("next").addEventListener("click",advance);
$("skip").addEventListener("click",stop);
$("replay").addEventListener("click",event=>{event.preventDefault();play();$("cinema").scrollIntoView({behavior:reducedMotion?"auto":"smooth"});});
$("pause").addEventListener("click",togglePause);
$("pause").hidden=reducedMotion;
play();
})();