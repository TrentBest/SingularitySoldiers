/**
 * Static archive presentation fixtures.
 * These records are synthetic and are never operational raWWar data.
 */
const personnel = [
  {
    id: "FIX-001", initials: "SV", name: "Sera Venn", callsign: "LANTERN", grade: "Field Specialist", role: "Reconnaissance / observation", category: "field", status: "ON ASSIGNMENT", readiness: "CONDITIONAL", serviceIndex: "04.2",
    organization: { faction: "Illustrative Coalition", subFaction: "Frontier Service", organization: "Expeditionary Group", facility: "Survey Station 04", unit: "4th Survey Company" },
    assignment: { title: "Forward survey element", period: "Fixture period T+031", reportsTo: "Example Survey Section Lead" },
    relationships: [
      { type: "reports-to", target: "Example Survey Section Lead", effectivePeriod: "T+024–T+031", status: "illustrative" },
      { type: "temporary-attachment", target: "River Survey Cell", effectivePeriod: "T+028–T+031", status: "illustrative" }
    ],
    recordLineage: { sourceSystem: "SingularitySoldiers local fixture", sourceRecord: "FIX-001", sourceRef: "assets/archive.js#FIX-001", observedAt: "Fixture snapshot T+031", evidenceClass: "fixture", authority: "not operational" },
    serviceEvidence: [
      { id: "EVT-FIX-001", when: "T+014", type: "training activity", status: "illustrative", source: "Synthetic exercise log", summary: "Observation exercise used to demonstrate qualification evidence.", supersedes: null },
      { id: "EVT-FIX-002", when: "T+031", type: "readiness review", status: "illustrative", source: "Synthetic personnel fixture", summary: "Readiness assessment recorded as conditional for this example.", supersedes: null }
    ],
    authority: { permissions: ["Field observation", "Route reporting", "Emergency first response"], constraints: ["No independent tasking", "Report through assigned command chain"] },
    qualifications: [
      { name: "Field observation", evidence: "Example exercise record", status: "Illustrative" },
      { name: "Navigation basics", evidence: "Example assessment", status: "Illustrative" },
      { name: "First response", evidence: "Example training entry", status: "Illustrative" }
    ],
    readinessDetail: { person: "Available for assigned duty", equipment: "Inspection due", support: "Routine supply", assignment: "Role-compatible", assessedAt: "Fixture time T+031" },
    equipment: [{ name: "Survey kit", condition: "Serviceable · fixture" }, { name: "Communications set", condition: "Serviceable · fixture" }, { name: "Field sustainment pack", condition: "Inspection due · fixture" }],
    sustainment: { supply: "Routine", maintenance: "Inspection scheduled", transport: "Assigned element transport" },
    behavior: { state: "Observing", intent: "Maintain assigned observation task", context: "Example order, visibility, route, and support conditions" },
    timeline: [
      ["T+000", "Service record opened", "Synthetic personnel fixture created for the archive demo."],
      ["T+014", "Field observation exercise", "Example activity used to demonstrate qualification evidence."],
      ["T+031", "Assignment review", "Illustrative readiness assessment; not a simulation event."]
    ]
  },
  {
    id: "FIX-002", initials: "OV", name: "Orin Vale", callsign: "ANVIL", grade: "Technical Specialist", role: "Field engineering / recovery", category: "field", status: "STANDBY", readiness: "LIMITED", serviceIndex: "06.8",
    organization: { faction: "Illustrative Coalition", subFaction: "Frontier Service", organization: "Expeditionary Group", facility: "Survey Station 04", unit: "4th Survey Company" },
    assignment: { title: "Mobility and recovery section", period: "Fixture period T+044", reportsTo: "Example Engineering Section Lead" },
    relationships: [
      { type: "reports-to", target: "Example Engineering Section Lead", effectivePeriod: "T+038–T+044", status: "illustrative" },
      { type: "temporary-attachment", target: "Recovery Works Group", effectivePeriod: "T+040–T+044", status: "illustrative" }
    ],
    recordLineage: { sourceSystem: "SingularitySoldiers local fixture", sourceRecord: "FIX-002", sourceRef: "assets/archive.js#FIX-002", observedAt: "Fixture snapshot T+044", evidenceClass: "fixture", authority: "not operational" },
    serviceEvidence: [
      { id: "EVT-FIX-003", when: "T+020", type: "equipment inspection", status: "superseded", source: "Synthetic maintenance exercise", summary: "Earlier inspection state retained for audit in this example.", supersedes: null },
      { id: "EVT-FIX-004", when: "T+044", type: "maintenance review", status: "illustrative", source: "Synthetic personnel fixture", summary: "Later review records an open inspection hold and limited readiness.", supersedes: "EVT-FIX-003" }
    ],
    authority: { permissions: ["Infrastructure assessment", "Equipment inspection", "Recovery coordination"], constraints: ["Worksite safety clearance required", "No reassignment without command approval"] },
    qualifications: [
      { name: "Engineering fundamentals", evidence: "Example training record", status: "Illustrative" },
      { name: "Recovery operations", evidence: "Example practical assessment", status: "Illustrative" },
      { name: "Equipment inspection", evidence: "Example maintenance entry", status: "Illustrative" }
    ],
    readinessDetail: { person: "Available", equipment: "Maintenance hold", support: "Recovery support requested", assignment: "Limited until inspection clears", assessedAt: "Fixture time T+044" },
    equipment: [{ name: "Engineering pack", condition: "Serviceable · fixture" }, { name: "Diagnostic tools", condition: "Inspection due · fixture" }, { name: "Service kit", condition: "Assigned · fixture" }],
    sustainment: { supply: "Priority resupply requested", maintenance: "Open inspection hold", transport: "Recovery vehicle allocation pending" },
    behavior: { state: "Awaiting clearance", intent: "Prepare recovery task without entering restricted worksite", context: "Example maintenance hold and safety constraint" },
    timeline: [
      ["T+000", "Service record opened", "Synthetic personnel fixture created for the archive demo."],
      ["T+020", "Equipment inspection exercise", "Example activity used to demonstrate an evidence trail."],
      ["T+044", "Maintenance hold", "Illustrative equipment/readiness relationship; not a live record."]
    ]
  },
  {
    id: "FIX-003", initials: "NR", name: "Niko Rell", callsign: "MENDER", grade: "Medical Specialist", role: "Medical support / recovery", category: "support", status: "AVAILABLE", readiness: "READY · FIXTURE", serviceIndex: "08.1",
    organization: { faction: "Illustrative Coalition", subFaction: "Frontier Service", organization: "Support Command", facility: "Mobile Support Hub", unit: "2nd Support Detachment" },
    assignment: { title: "Mobile support element", period: "Fixture period T+052", reportsTo: "Example Support Detachment Lead" },
    relationships: [
      { type: "reports-to", target: "Example Support Detachment Lead", effectivePeriod: "T+046–T+052", status: "illustrative" },
      { type: "supports", target: "4th Survey Company", effectivePeriod: "T+049–T+052", status: "illustrative" }
    ],
    recordLineage: { sourceSystem: "SingularitySoldiers local fixture", sourceRecord: "FIX-003", sourceRef: "assets/archive.js#FIX-003", observedAt: "Fixture snapshot T+052", evidenceClass: "fixture", authority: "not operational" },
    serviceEvidence: [
      { id: "EVT-FIX-005", when: "T+018", type: "care coordination exercise", status: "illustrative", source: "Synthetic exercise log", summary: "Example activity demonstrates service context without recording a real care event.", supersedes: null },
      { id: "EVT-FIX-006", when: "T+052", type: "readiness review", status: "illustrative", source: "Synthetic personnel fixture", summary: "Synthetic readiness assessment; not a real certification or medical record.", supersedes: null }
    ],
    authority: { permissions: ["Field care coordination", "Evacuation coordination", "Care documentation"], constraints: ["Operate within assigned medical scope", "Escalate beyond-scope cases through medical authority"] },
    qualifications: [
      { name: "Medical support basics", evidence: "Example training record", status: "Illustrative" },
      { name: "Evacuation coordination", evidence: "Example exercise record", status: "Illustrative" },
      { name: "Care documentation", evidence: "Example evaluation", status: "Illustrative" }
    ],
    readinessDetail: { person: "Available", equipment: "Serviceable", support: "Routine supply", assignment: "Role-compatible", assessedAt: "Fixture time T+052" },
    equipment: [{ name: "Medical support kit", condition: "Serviceable · fixture" }, { name: "Transport interface", condition: "Serviceable · fixture" }, { name: "Care documentation terminal", condition: "Serviceable · fixture" }],
    sustainment: { supply: "Routine medical resupply", maintenance: "Scheduled checks", transport: "Mobile support vehicle" },
    behavior: { state: "Available for support", intent: "Maintain readiness and respond to assigned care requests", context: "Example support posture and tasking constraints" },
    timeline: [
      ["T+000", "Service record opened", "Synthetic personnel fixture created for the archive demo."],
      ["T+018", "Care coordination exercise", "Example activity used to demonstrate a service event."],
      ["T+052", "Readiness review", "Synthetic qualification/readiness example; not a real certification."]
    ]
  }
];

const list = document.querySelector("#personnel-list");
const panel = document.querySelector("#dossier-panel");
const search = document.querySelector("#person-search");
const filters = [...document.querySelectorAll(".filter-tab")];
let activeFilter = "all";
let selectedId = null;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}

function visiblePeople() {
  const term = (search?.value || "").trim().toLowerCase();
  return personnel.filter(person => {
    const matchesFilter = activeFilter === "all" || person.category === activeFilter;
    const haystack = [person.name, person.callsign, person.role, person.organization.unit, person.id].join(" ").toLowerCase();
    return matchesFilter && haystack.includes(term);
  });
}

function renderList() {
  const people = visiblePeople();
  if (!people.length) {
    selectedId = null;
    list.innerHTML = '<div class="empty-results"><strong>No matching dossier</strong>Try another name, role, or unit.</div>';
    renderDossier(null);
    return;
  }

  // Keep the selected dossier inside the active filter/search result set.
  // A hidden record must never remain displayed as though it matched.
  if (!people.some(person => person.id === selectedId)) {
    selectedId = people[0].id;
  }

  list.innerHTML = people.map(person => `
    <button class="person-card ${person.id === selectedId ? "selected" : ""}" type="button" data-id="${escapeHtml(person.id)}" aria-pressed="${person.id === selectedId}">
      <span class="person-avatar">${escapeHtml(person.initials)}</span>
      <span><span class="person-name">${escapeHtml(person.name)}</span><span class="person-role">${escapeHtml(person.role)}</span><span class="person-unit">${escapeHtml(person.organization.unit.toUpperCase())}</span></span>
      <span class="person-side"><b>${escapeHtml(person.id)}</b><small>${escapeHtml(person.status)}</small></span>
    </button>`).join("");

  renderDossier(people.find(person => person.id === selectedId));
}

function chips(items, className = "qual-chip") {
  return items.map(item => `<span class="${className}">${escapeHtml(item)}</span>`).join("");
}

function renderDossier(person) {
  if (!person) {
    panel.innerHTML = '<div class="panel-empty"><span class="empty-symbol">◎</span><p>SELECT A PERSONNEL RECORD</p><small>Choose a dossier to inspect its record and context.</small></div>';
    return;
  }
  const org = person.organization;
  panel.innerHTML = `
    <div class="dossier-content">
      <div class="dossier-top">
        <div><span class="dossier-label">PERSONNEL DOSSIER / ${escapeHtml(person.id)}</span><h3 class="dossier-name">${escapeHtml(person.name)}</h3><div class="dossier-sub">${escapeHtml(person.grade)} · ${escapeHtml(person.callsign)}</div></div>
        <span class="fixture-stamp">SYNTHETIC FIXTURE</span>
      </div>
      <div class="dossier-stats">
        <div class="dossier-stat"><span>ASSIGNMENT</span><b>${escapeHtml(person.status)}</b></div>
        <div class="dossier-stat"><span>READINESS</span><b>${escapeHtml(person.readiness)}</b></div>
        <div class="dossier-stat"><span>SERVICE INDEX</span><b>${escapeHtml(person.serviceIndex)}</b></div>
      </div>
      <div class="dossier-section"><h4>ORGANIZATIONAL CHAIN</h4><p class="dossier-sub">${escapeHtml(org.faction)} → ${escapeHtml(org.subFaction)} → ${escapeHtml(org.organization)} → ${escapeHtml(org.facility)} → ${escapeHtml(org.unit)}</p></div>
      <div class="dossier-section"><h4>RELATIONSHIP EDGES · TIME-BOUNDED</h4><div class="evidence-list">${person.relationships.map(edge => '<div class="evidence-row"><span><b>' + escapeHtml(edge.type) + ' → ' + escapeHtml(edge.target) + '</b><small>Effective period: ' + escapeHtml(edge.effectivePeriod) + '</small></span><em>' + escapeHtml(edge.status) + '</em></div>').join("")}</div><p class="detail-note">Relationship edges are separate from the illustrative organizational hierarchy; temporary attachments and support links do not rewrite unit membership.</p></div>
      <div class="dossier-section"><h4>RECORD LINEAGE</h4><div class="detail-grid">
        <div class="detail-row"><span class="detail-key">Source</span><span class="detail-value">${escapeHtml(person.recordLineage.sourceSystem)}</span></div>
        <div class="detail-row"><span class="detail-key">Record</span><span class="detail-value">${escapeHtml(person.recordLineage.sourceRecord)}</span></div>
        <div class="detail-row"><span class="detail-key">Reference</span><span class="detail-value">${escapeHtml(person.recordLineage.sourceRef)}</span></div>
        <div class="detail-row"><span class="detail-key">Observed</span><span class="detail-value">${escapeHtml(person.recordLineage.observedAt)}</span></div>
        <div class="detail-row"><span class="detail-key">Evidence</span><span class="detail-value">${escapeHtml(person.recordLineage.evidenceClass)} · ${escapeHtml(person.recordLineage.authority)}</span></div>
      </div><p class="detail-note">This local lineage envelope describes a synthetic fixture only. It is not an upstream raWWar source identity, revision, or runtime observation.</p></div>
      <div class="dossier-section"><h4>ASSIGNMENT & AUTHORITY</h4><div class="detail-grid">
        <div class="detail-row"><span class="detail-key">Assignment</span><span class="detail-value">${escapeHtml(person.assignment.title)}</span></div>
        <div class="detail-row"><span class="detail-key">Period</span><span class="detail-value">${escapeHtml(person.assignment.period)}</span></div>
        <div class="detail-row"><span class="detail-key">Reports to</span><span class="detail-value">${escapeHtml(person.assignment.reportsTo)}</span></div>
      </div><div class="record-tags">${chips(person.authority.permissions)}</div><p class="detail-note">Constraints: ${escapeHtml(person.authority.constraints.join(" · "))}</p></div>
      <div class="dossier-section"><h4>QUALIFICATION EVIDENCE</h4><div class="evidence-list">${person.qualifications.map(q => `<div class="evidence-row"><span><b>${escapeHtml(q.name)}</b><small>${escapeHtml(q.evidence)}</small></span><em>${escapeHtml(q.status)}</em></div>`).join("")}</div></div>
      <div class="dossier-section"><h4>READINESS DIMENSIONS</h4><div class="detail-grid">
        <div class="detail-row"><span class="detail-key">Person</span><span class="detail-value">${escapeHtml(person.readinessDetail.person)}</span></div>
        <div class="detail-row"><span class="detail-key">Equipment</span><span class="detail-value">${escapeHtml(person.readinessDetail.equipment)}</span></div>
        <div class="detail-row"><span class="detail-key">Support</span><span class="detail-value">${escapeHtml(person.readinessDetail.support)}</span></div>
        <div class="detail-row"><span class="detail-key">Assignment</span><span class="detail-value">${escapeHtml(person.readinessDetail.assignment)}</span></div>
        <div class="detail-row"><span class="detail-key">Assessed</span><span class="detail-value">${escapeHtml(person.readinessDetail.assessedAt)}</span></div>
      </div></div>
      <div class="dossier-section"><h4>EQUIPMENT & SUSTAINMENT</h4><div class="evidence-list">${person.equipment.map(item => `<div class="evidence-row"><span><b>${escapeHtml(item.name)}</b><small>Assigned equipment</small></span><em>${escapeHtml(item.condition)}</em></div>`).join("")}</div><p class="detail-note">Supply: ${escapeHtml(person.sustainment.supply)} · Maintenance: ${escapeHtml(person.sustainment.maintenance)} · Transport: ${escapeHtml(person.sustainment.transport)}</p></div>
      <div class="dossier-section"><h4>BEHAVIOR SNAPSHOT · FIXTURE</h4><div class="detail-grid">
        <div class="detail-row"><span class="detail-key">Observed state</span><span class="detail-value">${escapeHtml(person.behavior.state)}</span></div>
        <div class="detail-row"><span class="detail-key">Intent</span><span class="detail-value">${escapeHtml(person.behavior.intent)}</span></div>
        <div class="detail-row"><span class="detail-key">Context</span><span class="detail-value">${escapeHtml(person.behavior.context)}</span></div>
      </div></div>
      <div class="dossier-section"><h4>SERVICE EVENT EVIDENCE</h4><div class="evidence-list">${person.serviceEvidence.map(item => '<div class="evidence-row"><span><b>' + escapeHtml(item.id) + ' · ' + escapeHtml(item.type) + '</b><small>' + escapeHtml(item.when) + ' — ' + escapeHtml(item.summary) + ' Source: ' + escapeHtml(item.source) + (item.supersedes ? ' · Supersedes: ' + escapeHtml(item.supersedes) : '') + '</small></span><em>' + escapeHtml(item.status) + '</em></div>').join("")}</div><p class="detail-note">Superseded fixture assertions remain visible for audit; this demonstrates correction lineage, not an operational event store.</p></div>
      <div class="dossier-section"><h4>SERVICE RECORD · ILLUSTRATIVE EVENTS</h4><div class="timeline">${person.timeline.map(item => `<div class="timeline-item"><time>${escapeHtml(item[0])}</time><div><strong>${escapeHtml(item[1])}</strong><small>${escapeHtml(item[2])}</small></div></div>`).join("")}</div></div>
    </div>`;
}

list.addEventListener("click", event => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  selectedId = button.dataset.id;
  renderList();
  renderDossier(personnel.find(person => person.id === selectedId));
});

filters.forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  filters.forEach(item => item.classList.toggle("active", item === button));
  renderList();
}));

search.addEventListener("input", renderList);
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === "Escape" && document.activeElement === search) {
    search.value = "";
    renderList();
    search.blur();
  }
});

renderList();
