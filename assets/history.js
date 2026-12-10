(() => {
"use strict";
const beats=[
 ["SEQUENCE 01 / THE FIRST FORMATIONS","Before the uniform, before the nation-state, people organized to defend, raid, conquer, protect, and survive.","ANCIENT WORLD"],
 ["SEQUENCE 02 / EMPIRES AND PROFESSIONAL ARMIES","Across centuries, command, training, equipment, and the obligations of service changed with the societies that sustained them.","CLASSICAL & MEDIEVAL WORLDS"],
 ["SEQUENCE 03 / MOBILITY AND LOGISTICS","A force is more than the people who fight. Animals, roads, food, tools, intelligence, medicine, and repair shape what an army can do.","MOBILITY / SUPPLY / COMMAND"],
 ["SEQUENCE 04 / INDUSTRIAL SCALE","Industry and mass mobilization transformed warfare, while the individual soldier remained subject to human limits and consequences.","INDUSTRIAL AGE"],
 ["SEQUENCE 05 / THE HUMAN RECORD","Explore the evidence. Separate what historians know, what they estimate, and what this exhibit reconstructs.","THE ARCHIVE IS OPEN"]
];
let beat=0;const $=id=>document.getElementById(id);
function show(){const b=beats[beat];$("sequence").textContent=b[0];$("cinema-copy").textContent=b[1];$("era-label").textContent=b[2];$("progress").style.width=((beat+1)/beats.length*100)+"%";$("main-title").innerHTML=beat===0?"Soldiers<br><em>Across Time.</em>":beat===1?"The shape<br><em>of service.</em>":beat===2?"An army<br><em>is a system.</em>":beat===3?"Scale changes.<br><em>People remain.</em>":"History needs<br><em>evidence.</em>";}
$("next").addEventListener("click",()=>{beat=(beat+1)%beats.length;show();if(beat===beats.length-1)$("next").textContent="REPLAY CINEMATIC ↻";else $("next").textContent="CONTINUE THE JOURNEY ↗";});
show();
})();