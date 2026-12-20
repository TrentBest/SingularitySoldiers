(() => {
  "use strict";
  const catalogUrl = "data/experience-portfolio.v1.json";
  const container = document.getElementById("experience-families");
  const status = document.getElementById("portfolio-status");
  const count = document.getElementById("experience-count");

  function addText(parent, tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = value;
    parent.append(node);
    return node;
  }

  function render(catalog) {
    if (catalog.schema !== "singularity-soldiers.experience-portfolio.v1" ||
        catalog.status !== "proposal-catalog-not-canonical-experiences-manifest" ||
        !Array.isArray(catalog.families) || !Array.isArray(catalog.experiences)) {
      throw new Error("The portfolio catalog has an unsupported contract.");
    }
    const knownFamilies = new Set(catalog.families.map(item => item.id));
    if (catalog.experiences.some(item => !knownFamilies.has(item.family) || item.status !== "concept")) {
      throw new Error("The portfolio contains an unknown family or unsupported release status.");
    }
    const fragment = document.createDocumentFragment();
    for (const family of catalog.families) {
      const section = document.createElement("section");
      section.id = family.id;
      addText(section, "div", "eyebrow", family.title);
      addText(section, "h2", "", family.title);
      addText(section, "p", "", family.description);
      const grid = document.createElement("div");
      grid.className = "grid";
      for (const experience of catalog.experiences.filter(item => item.family === family.id)) {
        const card = document.createElement("article");
        addText(card, "div", "meta", experience.classification.replaceAll("-", " ") + " · " + experience.status);
        addText(card, "h3", "", experience.title);
        addText(card, "p", "", experience.fantasy);
        addText(card, "p", "role", "Player role: " + experience.role);
        addText(card, "p", "loop", "Play loop: " + experience.loop.join(" → "));
        addText(card, "p", "decisions", "Decisions: " + experience.decisions.join(" · "));
        addText(card, "p", "replay", "Replay: " + experience.replay);
        addText(card, "p", "meta", "Session target: " + experience.duration + " · Readiness: " + experience.readiness);
        if (experience.brief) {
          const link = document.createElement("a");
          link.href = experience.brief;
          link.textContent = "Read experience brief";
          card.append(link);
        }
        grid.append(card);
      }
      section.append(grid);
      fragment.append(section);
    }
    container.replaceChildren(fragment);
    count.textContent = String(catalog.experiences.length);
    status.textContent = "Loaded " + catalog.experiences.length + " proposed experiences across " + catalog.families.length + " eras. None is represented as a playable release.";
  }

  fetch(catalogUrl, { cache: "no-store" })
    .then(response => {
      if (!response.ok) throw new Error("Portfolio catalog request failed: " + response.status);
      return response.json();
    })
    .then(render)
    .catch(error => {
      status.textContent = "The portfolio catalog could not be loaded. Please use the design brief linked below. " + error.message;
      status.setAttribute("role", "alert");
    });
})();
