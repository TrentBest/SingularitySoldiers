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

## Latest verified repository state

- Active branch: `development`; current observed head: `7ee3b1d914679437e096595ba3b5ad415cedeaa1`.
- Default branch remains `main`; observed branch set is `main` + `development`, not the required `development` + `master`.
- Repository visibility remains private.
- The archive and visitor-facing [Field Manual](../field-manual.html) are committed. Dossiers now expose organizational chain, assignment/authority, qualification evidence, readiness dimensions, equipment condition, sustainment, behavior context, and service history. The Pages build stages only the archive, field manual, and required assets.
- Latest Archive Verification run: [latest Archive Verification attempt #48007895712](https://github.com/TrentBest/SingularitySoldiers/actions/runs/48007895712) (cancelled during subsequent rapid commits); the prior run #480078? is not a completed validation. GitHub reported the job as failed with `runner_id=0` and no step records. The validation script therefore has not been executed by that workflow; this is not evidence that the script's checks failed.
- Pages deployment workflow is manual-only, with the deploy action pinned to a verified v4 commit. No deployment dispatch or deployment has occurred.
- GitHub Pages eligibility for this private repository depends on the account plan; the published site is publicly accessible even when the source repository is private, subject to GitHub's plan/enterprise controls. See [GitHub Pages availability](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

The JavaScript source was syntax-parsed during repository inspection, and the HTML IDs, fixture warning, reduced-motion stylesheet, field-manual link, and domain-field markers were checked. These source-level checks do not replace executing the repository's Python validator or a browser review.
