# UC-001 — Inspect a Personnel Dossier

**Status:** human-authored use case for the static fixture archive.

## Actor and goal

A visitor wants to understand who a soldier is, what role they hold, which capabilities are represented, and what service context is associated with the record.

## Trigger and preconditions

- Visitor opens the Personnel Archive.
- At least one dossier fixture is available.
- The interface visibly states that the displayed data is illustrative and not live raWWar data.

## Successful outcome

1. Visitor filters or searches the roster.
2. Visitor selects a dossier.
3. The archive displays identity, assignment, organization, readiness, qualification examples, equipment context, and a service timeline.
4. The fixture label remains visible in the dossier.

## Alternatives and failures

- No matching record: show an explicit empty state; do not invent a match.
- Data unavailable: show source-unavailable status; do not substitute fixture data into a live-data view.
- Stale or invalid live record: show validation/freshness status and preserve source identity.
- Keyboard-only visitor: search, filters, and dossier selection remain keyboard operable.

## Evidence

- **Fixture:** current static roster and dossier rendering.
- **Not proven:** live raWWar integration, operational qualification, real service events, or runtime soldier behavior.
- **Verification:** run `python scripts/validate_site.py` and inspect the archive in a browser.
