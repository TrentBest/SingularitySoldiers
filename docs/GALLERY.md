# Gallery

**A soldier is a person in a system, not a unit icon.** The archive lets a visitor move from an individual dossier to the organization, capability, behavior, sustainment, and history that explain that person's place in the campaign.

## Exhibit 01 — Personnel archive

**Status: fixture-driven initial implementation.**

The archive presents synthetic soldier dossiers. It demonstrates identity, organizational chain, assignment, authority/permissions, qualification evidence, readiness dimensions, equipment condition, sustainment, behavior snapshot, and service timeline.

**It proves:** the static interface can organize and explain a soldier-domain record.

**It does not prove:** raWWar implements these fields, the records exist in a simulation, or the UI is connected to live data.

## Exhibit 02 — Organizational chain

**Status: conceptual model.**

`Faction → Sub-faction → Organization → Facility / Unit → Individual`

The hierarchy teaches where a soldier belongs. Temporary attachments, command relationships, and task assignments require separate relationship edges.

## Exhibit 03 — Capability and readiness

**Status: conceptual model with fixture examples.**

The exhibit separates qualifications (evidence-backed capability), authorization (permission to act), readiness (contextual availability), and equipment state (what is actually assigned and serviceable).

## Exhibit 04 — Service and memory

**Status: conceptual model with fixture events.**

The timeline distinguishes operational events from later interpretation and narrative perspective. Corrections and disputes retain provenance rather than silently rewriting history.

## Reproduce

Open [index.html](../index.html) in a modern browser. The site uses local HTML, CSS, and JavaScript only. It requires no build tool or network connection for the core archive.

For validation, run `python scripts/validate_site.py`. All people and service events in the initial exhibit are fictional fixtures.

## Field manual

The visitor-facing [Field Manual](../field-manual.html) summarizes the domain, ownership boundaries, evidence classes, and StoryBuilder continuity rules in a Pages-compatible HTML document. The full maintainer documentation remains in the repository's Markdown reference set.
