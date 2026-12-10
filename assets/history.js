(() => {
"use strict";
const beats=[
 ["SEQUENCE 01 / THE ANCIENT WORLD","City walls, shield lines, spears, and the first states: organized service took many forms long before the modern uniform.","ANCIENT NEAR EAST","ancient","The first<br><em>formations.</em>"],
 ["SEQUENCE 02 / CLASSICAL ARMIES","Citizen forces and professional legions show how discipline, engineering, training, and supply became institutional strengths.","CLASSICAL MEDITERRANEAN","classical","The soldier<br><em>and the state.</em>"],
 ["SEQUENCE 03 / MEDIEVAL EURASIA","Mounted warfare and steppe empires depended on mobility, remounts, intelligence, logistics, and cooperation across peoples.","MEDIEVAL EURASIA","medieval","Mobility<br><em>changes everything.</em>"],
 ["SEQUENCE 04 / EARLY MODERN","Gunpowder, artillery, naval power, and drill reshaped the relationship between armies, technology, and the state.","EARLY MODERN","early-modern","Powder<br><em>and formation.</em>"],
 ["SEQUENCE 05 / INDUSTRIAL AGE","Railways, factories, conscription, communications, and medicine transformed the scale and consequences of war.","INDUSTRIAL AGE","industrial","Industry<br><em>changes scale.</em>"],
 ["SEQUENCE 06 / CONTEMPORARY","Networked forces rely on sensors, distributed logistics, joint operations, and people still making decisions under pressure.","CONTEMPORARY","contemporary","The human<br><em>record remains.</em>"]
];
let beat=0,timer=null;const $=id=>document.getElementById(id),reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function show(){const b=beats[beat];$("sequence").textContent=b[0];$("cinema-copy").textContent=b[1];$("era-label").textContent=b[2];$("progress").style.width=((beat+1)/beats.length*100)+"%";document.querySelector(".figure-stage").dataset.era=b[3];$("main-title").innerHTML=b[4];$("next").textContent=beat===beats.length-1?"EXPLORE THE ARCHIVE ↓":"NEXT BEAT ↗";$("replay").hidden=beat!==beats.length-1;}
function stop(){if(timer!==null){window.clearInterval(timer);timer=null;}}
function advance(){if(beat===beats.length-1){stop();$("eras").scrollIntoView({behavior:reducedMotion?"auto":"smooth"});return;}beat++;show();if(beat===beats.length-1)stop();}
function play(){stop();beat=0;show();if(!reducedMotion)timer=window.setInterval(()=>{if(beat<beats.length-1){beat++;show();}else stop();},5500);}
$("next").addEventListener("click",advance);
$("skip").addEventListener("click",stop);
$("replay").addEventListener("click",event=>{event.preventDefault();play();$("cinema").scrollIntoView({behavior:reducedMotion?"auto":"smooth"});});
play();
})();