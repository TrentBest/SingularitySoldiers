(() => {
"use strict";
const $ = (id) => document.getElementById(id);
const lensButtons = [...document.querySelectorAll("[data-lens]")];
const search = $("profile-search");
const list = $("profile-list");
const count = $("catalog-count");
const note = $("lens-note");
let profiles = [];
let activeLens = "all";
const lensTerms = {
 people:["people","identity","person","participant","biography"],
 organization:["command","coordination","institution","organization","authority"],
 service:["service","training","daily life","deployment","experience"],
 conflict:["campaign","conflict","operation","war","siege"],
 material:["material","ship","shipbuilding","equipment","armor","weapon"],
 logistics:["logistics","sustainment","supply","transport","labor"],
 health:["health","medicine","care","injury","recovery"],
 society:["society","civilian","family","community","displacement"],
 geography:["geography","river","terrain","climate","place"],
 technology:["technology","naval","construction","invention","adaptation"],
 memory:["consequence","memory","aftermath","legacy","remembrance"]
};
function profileText(profile) {
 return [profile.title,profile.summary,...(profile.themes||[]),...(profile.claims||[]).map(c=>c.statement),...(profile.sources||[]).map(s=>s.citation)].join(" ").toLowerCase();
}
function matches(profile) {
 const query=search.value.trim().toLowerCase();
 const text=profileText(profile);
 const lensMatch=activeLens==="all" || (lensTerms[activeLens]||[]).some(term=>text.includes(term));
 return lensMatch && (!query || text.includes(query));
}
function safeUrl(value) {\n try { const url = new URL(String(value), window.location.href); return url.protocol === "https:" ? url.href : "#"; } catch { return "#"; }\n}\nfunction safe(value) {
 return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function render() {
 const visible=profiles.filter(matches);
 count.textContent=visible.length+" OF "+profiles.length+" PROFILES";
 if(!visible.length) {
  list.innerHTML='<div class="notice">No profile matches this lens and search. This is a coverage gap, not an invitation to invent a historical example. Try another lens or clear the search.</div>';
  return;
 }
 list.innerHTML=visible.map(profile=>{
  const claims=(profile.claims||[]).map(claim=>'<article class="claim"><strong>'+safe(claim.statement)+'</strong><p>'+safe(claim.evidenceClass.replaceAll("-"," ").toUpperCase())+' · '+safe(claim.scope)+'</p><p>UNCERTAINTY: '+safe(claim.uncertainty)+'</p></article>').join("");
  const sources=(profile.sources||[]).map(source=>'<a href="'+safeUrl(source.url)+'" target="_blank" rel="noopener noreferrer">'+safe(source.citation)+' ↗</a>').join("");
  const tags=(profile.themes||[]).map(theme=>'<span class="tag">'+safe(theme.replaceAll("-"," ").toUpperCase())+'</span>').join("");
  return '<article class="profile"><div><div class="profile-meta">'+safe(profile.temporalScope.label)+' · '+safe(profile.status.toUpperCase())+'</div><h3>'+safe(profile.title)+'</h3><p>'+safe(profile.summary)+'</p><p class="scope"><strong>GEOGRAPHY:</strong> '+safe(profile.geography.label)+'<br><strong>PRECISION:</strong> '+safe(profile.temporalScope.precision)+'<br><strong>RECONSTRUCTION:</strong> '+safe(profile.reconstruction.mode.replaceAll("-"," "))+'<br><strong>SPATIAL STATUS:</strong> '+safe(profile.reconstruction.spatialStatus.replaceAll("-"," "))+'</p><h4>LEARNING OBJECTIVES</h4><ul>'+profile.learningObjectives.map(item=>'<li>'+safe(item)+'</li>').join("")+'</ul><h4>RESEARCH SOURCES</h4><div class="sources-list">'+sources+'</div><div class="tag-list">'+tags+'</div></div><div><h4>CLAIM LEDGER · '+(profile.claims||[]).length+' ASSERTIONS</h4><div class="claims">'+claims+'</div><h4>RECONSTRUCTION LIMITS</h4><ul>'+profile.reconstruction.prohibitedInferences.map(item=>'<li>'+safe(item)+'</li>').join("")+'</ul></div></article>';
 }).join("");
}
lensButtons.forEach(button=>button.addEventListener("click",()=>{
 activeLens=button.dataset.lens;
 lensButtons.forEach(item=>item.classList.toggle("active",item===button));
 note.textContent=activeLens==="all"?"Showing the complete domain. The current catalog is intentionally small; uncovered areas remain visible rather than being filled with invented history.":"Filtering the current profile catalog by "+button.querySelector("strong").textContent+". A zero-result lens is an explicit research gap, not a claim that the topic is absent from history.";
 render();
}));
search.addEventListener("input",render);
fetch("data/historical-reconstruction-catalog.v1.json")
 .then(response=>{if(!response.ok)throw new Error("Catalog request failed: "+response.status);return response.json();})
 .then(data=>{profiles=Array.isArray(data.profiles)?data.profiles:[];render();})
 .catch(error=>{count.textContent="CATALOG UNAVAILABLE";list.innerHTML='<div class="notice">The historical profile catalog could not be loaded. The source-first exhibits remain available through <a href="history.html">Soldiers Across Time</a>. Details: '+safe(error.message)+'</div>';});
})();
