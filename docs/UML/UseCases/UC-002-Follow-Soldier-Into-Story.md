# UC-002 — Follow a Soldier into a Campaign Story

**Status:** planned cross-repository use case.

## Actor and goal

A visitor wants to understand how an individual's service history relates to a larger historical event or campaign, and to see that event from more than one perspective.

## Trigger and preconditions

- Visitor is viewing a soldier dossier.
- StoryBuilder contains a linked campaign, character, or scene record.
- The link identifies its canon/proposal status.
- Any claimed simulation event has a resolvable raWWar event identity.

## Successful outcome

1. Visitor follows a campaign/story reference from the dossier.
2. The archive opens the linked StoryBuilder narrative record.
3. The narrative presents the soldier's perspective alongside other relevant perspectives.
4. The view distinguishes operational facts, fictional canon, proposals, recollections, and interpretation.

## Alternatives and failures

- No story exists: show that no linked story is available.
- Story is a proposal: show its proposal status; do not present it as canon.
- Simulation event is not yet available: retain an explicit unresolved event reference; do not invent an event ID.
- Conflicting accounts: preserve each source and route continuity resolution through StoryBuilder.

## Evidence

- **Planned:** no cross-repository story navigation is implemented in the current static archive.
- **Coordination record:** [StoryBuilder issue #39](https://github.com/TrentBest/StoryBuilder/issues/39).
- **Acceptance evidence:** linked StoryBuilder record, explicit canon status, and raWWar event provenance where applicable.
