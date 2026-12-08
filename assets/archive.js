const personnel = [
  {
    id: "FIX-001", initials: "SV", name: "Sera Venn", callsign: "LANTERN", grade: "Field Specialist", role: "Reconnaissance / observation", category: "field", unit: "EXAMPLE · 4TH SURVEY COMPANY", status: "ON ASSIGNMENT", readiness: "CONDITIONAL", years: "04.2",
    assignment: "Forward survey element", organization: "Illustrative Expeditionary Group", specialty: "Observation and field reporting",
    qualifications: ["Field observation · fixture", "Navigation basics · fixture", "First response · fixture"],
    equipment: "Survey kit / comms / field sustainment",
    timeline: [
      ["T+000", "Entered service record", "Synthetic personnel fixture created for the archive demo."],
      ["T+014", "Field observation exercise", "Example activity used to demonstrate qualification evidence."],
      ["T+031", "Assignment review", "Illustrative readiness assessment; not a simulation event."]
    ]
  },
  {
    id: "FIX-002", initials: "OV", name: "Orin Vale", callsign: "ANVIL", grade: "Technical Specialist", role: "Field engineering / recovery", category: "field", unit: "EXAMPLE · 4TH SURVEY COMPANY", status: "STANDBY", readiness: "LIMITED", years: "06.8",
    assignment: "Mobility and recovery section", organization: "Illustrative Expeditionary Group", specialty: "Infrastructure assessment and recovery",
    qualifications: ["Engineering fundamentals · fixture", "Recovery operations · fixture", "Equipment inspection · fixture"],
    equipment: "Engineering pack / diagnostic tools / service kit",
    timeline: [
      ["T+000", "Entered service record", "Synthetic personnel fixture created for the archive demo."],
      ["T+020", "Equipment inspection exercise", "Example activity used to demonstrate an evidence trail."],
      ["T+044", "Maintenance hold", "Illustrative equipment/readiness relationship; not a live record."]
    ]
  },
  {
    id: "FIX-003", initials: "NR", name: "Niko Rell", callsign: "MENDER", grade: "Medical Specialist", role: "Medical support / recovery", category: "support", unit: "EXAMPLE · 2ND SUPPORT DETACHMENT", status: "AVAILABLE", readiness: "READY · FIXTURE", years: "08.1",
    assignment: "Mobile support element", organization: "Illustrative Expeditionary Group", specialty: "Field care and recovery coordination",
    qualifications: ["Medical support basics · fixture", "Evacuation coordination · fixture", "Care documentation · fixture"],
    equipment: "Medical support kit / transport interface",
    timeline: [
      ["T+000", "Entered service record", "Synthetic personnel fixture created for the archive demo."],
      ["T+018", "Care coordination exercise", "Example activity used to demonstrate a service event."],
      ["T+052", "Readiness certification example", "Synthetic qualification evidence; not a real certification."]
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
    const haystack = [person.name, person.callsign, person.role, person.unit, person.id].join(" ").toLowerCase();
    return matchesFilter && haystack.includes(term);
  });
}

function renderList() {
  const people = visiblePeople();
  if (!people.length) {
    list.innerHTML = '<div class="empty-results"><strong>No matching dossier</strong>Try another name, role, or unit.</div>';
    return;
  }
  list.innerHTML = people.map(person => `
    <button class="person-card ${person.id === selectedId ? "selected" : ""}" type="button" data-id="${escapeHtml(person.id)}" aria-pressed="${person.id === selectedId}">
      <span class="person-avatar">${escapeHtml(person.initials)}</span>
      <span><span class="person-name">${escapeHtml(person.name)}</span><span class="person-role">${escapeHtml(person.role)}</span><span class="person-unit">${escapeHtml(person.unit)}</span></span>
      <span class="person-side"><b>${escapeHtml(person.id)}</b><small>${escapeHtml(person.status)}</small></span>
    </button>`).join("");
}

function renderDossier(person) {
  if (!person) {
    panel.innerHTML = '<div class="panel-empty"><span class="empty-symbol">◎</span><p>SELECT A PERSONNEL RECORD</p><small>Choose a dossier to inspect its record and context.</small></div>';
    return;
  }
  panel.innerHTML = `
    <div class="dossier-content">
      <div class="dossier-top">
        <div><span class="dossier-label">PERSONNEL DOSSIER / ${escapeHtml(person.id)}</span><h3 class="dossier-name">${escapeHtml(person.name)}</h3><div class="dossier-sub">${escapeHtml(person.grade)} · ${escapeHtml(person.callsign)}</div></div>
        <span class="fixture-stamp">SYNTHETIC FIXTURE</span>
      </div>
      <div class="dossier-stats">
        <div class="dossier-stat"><span>ASSIGNMENT</span><b>${escapeHtml(person.status)}</b></div>
        <div class="dossier-stat"><span>READINESS</span><b>${escapeHtml(person.readiness)}</b></div>
        <div class="dossier-stat"><span>SERVICE INDEX</span><b>${escapeHtml(person.years)}</b></div>
      </div>
      <div class="dossier-section"><h4>ORGANIZATION & ROLE</h4><div class="dossier-sub">${escapeHtml(person.organization)} / ${escapeHtml(person.unit)}</div><p class="dossier-sub">Assignment: ${escapeHtml(person.assignment)}<br>Specialty: ${escapeHtml(person.specialty)}</p></div>
      <div class="dossier-section"><h4>QUALIFICATION EVIDENCE</h4><div class="qual-list">${person.qualifications.map(item => `<span class="qual-chip">${escapeHtml(item)}</span>`).join("")}</div></div>
      <div class="dossier-section"><h4>EQUIPMENT CONTEXT</h4><p class="dossier-sub">${escapeHtml(person.equipment)}</p></div>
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
