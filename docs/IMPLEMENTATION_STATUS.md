# Implementation Status and Evidence

Update this ledger whenever source, tests, or deployment state changes.

## Repository revival baseline

- Repository: `TrentBest/SingularitySoldiers`
- Initial GitHub state observed: private repository, empty contents, no commits, no branches.
- Bootstrap: initial README commit on `main`; `development` branch created from that commit. Active work is on `development`.
- Existing source recovery: no committed Unity project or source was found in this repository.
- raWWar baseline: inspected repository tree is a Unity project starter with a sample scene and FSM_API plugin; no soldier implementation was found in that tree.

## Capability ledger

| Capability | Status | Evidence / next proof |
|---|---|---|
| Soldier domain vocabulary | Human-authored domain model | [Domain](DOMAIN.md); validate against raWWar source as it evolves |
| Simulation ownership boundary | Source-checked | [Architecture](ARCHITECTURE.md) |
| Soldier schema/API | Planned | Derive from raWWar source and tests; do not publish a guessed contract |
| Live soldier data | Not implemented | Requires authoritative raWWar read contract and adapter |
| Event provenance | Target contract | [Record provenance](RECORD_PROVENANCE.md) |
| StoryBuilder coordination | Proposed workflow | [Story coordination](STORY_COORDINATION.md) |
| Static archive UI | Implemented as a static fixture-driven exhibit | [Gallery](GALLERY.md); browser review pending |
| Automated site validation | Workflow configured; execution unverified | GitHub Actions job failed before runner steps were reported; inspect repository Actions availability/startup |
| CiAi ADP registration | Not configured | Requires actual approved profile and immutable workflow contract |
| GitHub Pages | Not deployed | Manual-only staging/deployment workflow prepared; no dispatch performed |

## Evidence rules

**Verified** means built or run against a named commit with reproducible steps. **Source-checked** means inspected in source but not executed. **Fixture** means synthetic data used to test or demonstrate the interface. **Conceptual** means authored design, not an implementation claim. **Planned** means accepted next work, not yet present.

A workflow file existing is not proof that it passed. A successful site build is not proof that the page is deployed. A displayed dossier is not proof of live raWWar integration.

## Immediate next steps

1. Complete the static archive and its validation script.
2. Run validation locally and through GitHub Actions.
3. Review the exhibit and revise against the Workshop visual bar.
4. Coordinate the first proposed campaign record with StoryBuilder.
5. Define a source-derived raWWar soldier/event contract before building a live adapter.
6. Resolve the bootstrap branch exception and register the repo with CiAi ADP.
7. Request deployment approval only after the experience is ready.

## Coordination and operational follow-up

- StoryBuilder narrative hand-off: [issue #39](https://github.com/TrentBest/StoryBuilder/issues/39)
- Actions startup / branch-policy exception: [issue #1](https://github.com/TrentBest/SingularitySoldiers/issues/1)
- Pages workflow: manual-only; no deployment dispatch has occurred.

## Latest observed repository state before this implementation pass

- Active branch: `development`; default branch remains `main`; the observed branch set is `main` + `development`, not the required `development` + `master`.
- Repository visibility remains private.
- Latest observed Archive Verification run for the preceding revision: [run #48008018371](https://github.com/TrentBest/SingularitySoldiers/actions/runs/48008018371). GitHub reported the job failed, but the connector returned no step records or job logs. This does not establish that the validator itself failed.
- Latest observed Sith Policy run: [run #48008018376](https://github.com/TrentBest/SingularitySoldiers/actions/runs/48008018376). Its runner/step outcome still needs diagnosis.
- Pages workflow remains manual-only, with pinned actions. No deployment dispatch or deployment has occurred.
- The Pages site is intended to be public. Do not change repository visibility merely to make Pages eligible; confirm the account plan and Pages settings first.

The first-person outpost and its touch controls are committed to `development`; browser execution, responsive review, CI execution, and Pages artifact inspection remain outstanding.