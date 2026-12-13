# UC-003 — Trace Service-Event Provenance and Corrections

**Status:** implemented as a synthetic-fixture presentation example; live event ingestion is not implemented.

## Actor and goal

A visitor or reviewer wants to understand where a service-history assertion came from, whether it is illustrative or authoritative, and how a later correction relates to an earlier assertion.

## Trigger and preconditions

- Visitor opens a personnel dossier.
- The dossier carries a visible synthetic-fixture label.
- The local fixture contains a record-lineage envelope and service-event evidence.

## Successful outcome

1. The visitor inspects the dossier's source system label, fixture record ID, local source reference, observation label, evidence class, and authority boundary.
2. The visitor distinguishes typed, time-bounded relationship edges from the organizational hierarchy.
3. The visitor inspects a service event's stable fixture ID, event type, time label, source label, evidence status, and summary.
4. When an event is superseded, the visitor can see the prior assertion and the identifier of the later fixture event that supersedes it.
5. The visitor understands that a correction relationship preserves history rather than silently overwriting the earlier assertion.

## Alternatives and failures

- No lineage envelope: show provenance as unavailable; do not invent a source.
- Unknown source or event ID: preserve the unknown state rather than fabricating an identifier.
- Conflicting accounts: keep each account distinct and route fictional continuity questions through StoryBuilder; do not rewrite an operational event.
- Live raWWar contract unavailable: keep fixtures visibly synthetic and do not imply that the local example is a live event feed.

## Evidence

- **Fixture implementation:** `assets/archive.js` defines typed relationship edges, record-lineage envelopes, and service-event evidence for the three synthetic dossiers.
- **Presentation implementation:** `assets/archive.js` renders relationship edges, record lineage, event IDs, status, source labels, and supersession references.
- **Structural verification:** `scripts/validate_site.py` checks the fixture fields and presentation markers.
- **Not proven:** authoritative raWWar event identity, an upstream event schema, live correction ingestion, StoryBuilder perspective links, or operational audit storage.