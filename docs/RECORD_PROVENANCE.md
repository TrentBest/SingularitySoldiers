# Record and Event Provenance

**Status: target contract and policy; no live raWWar record ingestion is implemented.**

A soldier archive becomes trustworthy only when a visitor can distinguish an authoritative operational record from a teaching example, an authored story, or an interpretation.

## Evidence classes

| Class | Meaning | May be shown as current operational truth? |
|---|---|---|
| Live source record | Read-only data from an authoritative raWWar source with identity and revision/time | Yes, with source and freshness displayed |
| Runtime observation | Captured state/event from a named simulation run | Only for the stated run and observation time |
| Fixture | Synthetic data used by tests or the static exhibit | No; visibly label as illustrative |
| Story proposal | Authored material not accepted into canon | No; show as proposal |
| Canonical story | StoryBuilder-approved fictional continuity | Yes as fiction, with provenance and canon status |
| Interpretation | Analysis or perspective about a source event | Never replace the source event |

## Minimum provenance envelope

A future record projection should carry source system and record ID, schema/contract version, source revision or event sequence, observed-at timestamp and effective-time range, evidence class, projection/adapter version, validation outcome, and a resolvable source reference where available.

Do not invent a source ID, timestamp, version, or checksum. If the source does not provide a field, mark it unknown or omit it.

## Consumer fixture demonstration

The current personnel archive demonstrates a local lineage envelope containing a fixture source label, fixture record ID, local source reference, observation label, evidence class, and explicit non-operational authority. It also demonstrates typed relationship edges with effective periods and service-event evidence with stable fixture IDs, source labels, status, and optional supersession references. These values are authored synthetic examples in `assets/archive.js`; they are not raWWar identifiers, a published interchange schema, or proof of live ingestion.

The fixture set intentionally retains an earlier Orin Vale maintenance assertion and shows a later review superseding it. The earlier assertion remains visible so the consumer can teach auditability without silently rewriting history.

## Event corrections

Operational history should not be silently rewritten by the archive. If an event is corrected, preserve the source's correction relationship and show the latest authoritative view while allowing the earlier assertion to be audited. If an event is disputed, distinguish the dispute from the source record.

StoryBuilder may compose multiple perspectives around one event. Each perspective retains its author/source, status, and relationship to the event. A character's recollection is not automatically a simulation fact.

## Fixture policy

The first archive uses synthetic profiles to demonstrate layout and interaction. Fixtures must use clearly fictional names and identifiers, carry a visible "ILLUSTRATIVE FIXTURE — NOT LIVE raWWar DATA" label, never imply a real deployment/qualification/event, remain isolated from any future live adapter, and be replaceable without changing the view contract.

## Trust failure states

The archive must explicitly represent source unavailable, record not found, stale observation, schema mismatch, duplicate/conflicting identity, event sequence gap, and projection validation failure. A graceful empty state is more trustworthy than invented data.
