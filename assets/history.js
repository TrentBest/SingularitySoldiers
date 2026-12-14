(() => {
"use strict";
const beats=[
 ["01 / ARRIVAL — THE ANCIENT WORLD","Welcome to the Service Archive. Across human time, organized soldiers defended cities, guarded routes, and served changing communities and states.","ANCIENT NEAR EAST","ancient","Soldiers<br><em>Across Time.</em>"],
 ["02 / PURPOSE — CLASSICAL ARMIES","This archive exists to examine the people, institutions, capabilities, and consequences behind military service—not to reduce a soldier to a uniform or a statistic.","CLASSICAL MEDITERRANEAN","classical","The soldier<br><em>and the state.</em>"],
 ["03 / COMPOSITION — MEDIEVAL EURASIA","Campaign capability emerges from alliances, intelligence, remounts, river fleets, specialists, and supply. The archive connects historical evidence to soldier learning while keeping fiction and operational simulation records distinct.","MEDIEVAL EURASIA","medieval","An army<br><em>is a system.</em>"],
 ["04 / PROOF — POWDER TO INDUSTRY","Six source-linked case studies trace changing service contexts from Neo-Assyrian siege infantry to a 2014 equipment comparison. The silhouettes are illustrative; the linked records carry the historical evidence.","EARLY MODERN → INDUSTRIAL AGE","early-modern-industrial","Singularity<br><em>Soldiers.</em>"],
 ["05 / HANDOFF — THE CONTEMPORARY SOLDIER","The tools change; human judgment, responsibility, and consequence remain. Explore the six sourced eras, inspect the evidence, then enter the Kublai Yuan field reconstruction.","CONTEMPORARY","contemporary","Explore<br><em>the record.</em>"]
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