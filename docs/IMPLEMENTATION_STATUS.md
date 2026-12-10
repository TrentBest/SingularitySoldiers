# Implementation Status and Evidence

Update this ledger whenever source, tests, or deployment state changes. Last evidence refresh: 2026-12-10T02:46:20Z.

## Repository revival baseline

- Repository: `TrentBest/SingularitySoldiers`
- Initial GitHub state observed: private repository, empty contents, no commits, no branches.
- Bootstrap: initial README commit on `main`; `development` branch created from that commit. Active work is on `development`.
- Existing source recovery: no committed Unity project or source was found in this repository.
- raWWar baseline: the inspected project is a Unity starter; the current `Packages/manifest.json` lists Unity packages but no documented soldier/event read API was found in the inspected README or manifest. Upstream contract tracked in [raWWar issue #18](https://github.com/TrentBest/raWWar/issues/18).

## Capability ledger

| Capability | Status | Evidence / next proof |
|---|---|---|
| Soldier domain vocabulary | Human-authored domain model | [Domain](DOMAIN.md); validate against raWWar source as it evolves |
| Simulation ownership boundary | Source-checked | [Architecture](ARCHITECTURE.md) |
| Soldier schema/API | Blocked on upstream contract | [raWWar issue #18](https://github.com/TrentBest/raWWar/issues/18); derive consumer adapter from source and tests, never guess |
| Live soldier data | Not implemented | Requires authoritative raWWar read contract and adapter |
| Event provenance | Target contract | [Record provenance](RECORD_PROVENANCE.md) |
| StoryBuilder coordination | Proposed workflow; cinematic contract mapped; stable destination registration pending | [Story coordination](STORY_COORDINATION.md), [Pages experience declaration](PAGES_EXPERIENCE.md); StoryBuilder has not assigned a destinationId |
| Soldiers Across Time / historical archive | Local six-era cinematic/timeline prototype with distinct illustrative silhouettes; historical source review and browser QA pending | [History exhibit](../history.html), [research brief](HISTORICAL_EXPERIENCE.md); real-world historical research kept separate from StoryBuilder canon |
| Kublai Yuan Host first-person reconstruction | Local canvas FPS prototype; schematic camp and landmark projections; historical detail review and browser QA pending | [Imperial Host](../imperial-host.html), [research brief](HISTORICAL_EXPERIENCE.md); Kublai Khan's Southern Song campaign (1274–1276); Atwood's reported 100,000-man 1274 levy is explicitly scoped as a campaign figure, not an empire-wide census or “largest ever” claim |
| First-person Archive Outpost | Implemented prototype; browser review pending | [Outpost](../outpost.html), [Gallery](GALLERY.md); no live simulation or Renderer/Visualize integration |
| Searchable dossier archive | Implemented with synthetic fixtures; selection remains synchronized with search/filter results | [Gallery](GALLERY.md); browser review pending |
| Training Barracks / marching module | Local browser lesson prototype; real Gestures/VR integration blocked on upstream contract | [Training architecture](TRAINING_BARRACKS.md), [Barracks](../barracks.html), [Gestures issue #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44); browser review and interaction verification pending |
| Systems Atlas / Consumer Guide | Visitor-facing ownership map and composition guide implemented; source-checked only | [Systems Atlas](../integration.html), [Consumer Guide](../consumer-guide.html), [maintainer composition guide](CONSUMER_COMPOSITION.md); no live package/API integrations claimed |
| SURPS consumption | Reader integration preview only; canonical SURPS sourcebook schema/registry/consumer contract not yet verified | [Consumer handoff](SURPS_SOURCEBOOKS.md), [Reader preview](../sourcebooks.html), [SURPS issue #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19); local manuscript is exploratory input, not a registered book |
| Automated site validation | Workflow configured; runner assignment blocked | Latest job has runner_id 0, empty runner name, and no steps; this is not evidence that the validator failed. Repository/account Actions settings or runner provisioning remain unresolved |
| CiAi declarations | Implemented; validation pending | [Manifest](../.ciai/repository.json), [progress](../.ciai/progress.json), [integration boundary](CI_AI_INTEGRATION.md); ADP remains null/disabled |
| GitHub Pages | Not deployed | Manual-only staging/deployment workflow prepared; no dispatch performed |

## Evidence rules

**Verified** means built or run against a named commit with reproducible steps. **Source-checked** means inspected in source but not executed. **Fixture** means synthetic data used to test or demonstrate the interface. **Conceptual** means authored design, not an implementation claim. **Planned** means accepted next work, not yet present.

A workflow file existing is not proof that it passed. A successful site build is not proof that the page is deployed. A displayed dossier is not proof of live raWWar integration. A first-person browser scene is not proof of Renderer/Visualize integration.

## Immediate next steps

1. Resolve GitHub Actions runner/startup failure so the validator, JavaScript syntax checks, and Pages artifact inspection actually execute.
2. Review Soldiers Across Time and the Imperial Host in desktop/mobile browsers; validate historical claims, movement, collision, touch controls, landmark interaction, and reduced-motion behavior.
3. Review the outpost and Barracks in desktop and mobile browsers; verify movement, collision, terminal selection, marching cadence, facing calls, keyboard focus, and reduced-motion behavior.
4. Refine the scene against StoryBuilder's cinematic contract and owner feedback.
5. Obtain the canonical SURPS sourcebook discovery/reader contract; keep sourcebook authorship and registration in SURPS, not this consumer repository.
6. Complete the first proposed StoryBuilder campaign record with two perspectives and a continuity ledger.
7. Define a source-derived raWWar soldier/event contract before building a live adapter.
8. Resolve the bootstrap branch exception and register the repo with CiAi ADP.
9. Verify private-repository Pages eligibility and repository settings before any deployment.

## Coordination and operational follow-up

- StoryBuilder narrative hand-off: [issue #39](https://github.com/TrentBest/StoryBuilder/issues/39); latest comment clarifies SURPS book ownership and keeps this repo on consumer/presentation duty.
- raWWar authoritative soldier/event read contract: [issue #18](https://github.com/TrentBest/raWWar/issues/18)
- SURPS sourcebook schema/registry/reader contract: [issue #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19)
- Gestures public consumer contract: [issue #44](https://github.com/TrentBest/TheSingularityWorkshop.Gestures/issues/44)
- Actions startup / branch-policy exception: [issue #1](https://github.com/TrentBest/SingularitySoldiers/issues/1)
- Pages workflow: manual-only; no deployment dispatch has occurred.

## Latest observed repository state at this checkpoint

- Active branch: `development`; default branch remains `main`; the observed branch set is `main` + `development`, not the required `development` + `master`.
- Repository visibility remains private.
- Latest inspected Archive Verification run: [run 48459155768](https://github.com/TrentBest/SingularitySoldiers/actions/runs/48459155768), on `638fcb2fca34c30e7bd3a54f294da3b108be0003`. GitHub reports failure; the raw job record has `runner_id: 0`, an empty runner name, and `steps: []`. It failed before any checkout or validation step was assigned. The workflow's Python validator, Node syntax checks (archive, outpost, barracks, history, and imperial-host), and Pages artifact staging therefore remain unexecuted in GitHub Actions.
- Latest inspected Sith Policy run: [run 48459155801](https://github.com/TrentBest/SingularitySoldiers/actions/runs/48459155801), on `638fcb2fca34c30e7bd3a54f294da3b108be0003`. Its raw job record likewise has `runner_id: 0`, an empty runner name, and `steps: []`; no policy step executed. The workflow remains read-only and checks for exactly development + master; the observed inventory remains main + development. No branch mutation was attempted.
- Pages workflow remains manual-only, with pinned actions. No deployment dispatch or deployment has occurred.
- The Pages staging script previously omitted `barracks.html` despite the archive linking to it. It now stages the visitor-facing archive, outpost, barracks, field manual, SURPS reader preview, shared assets, and `.nojekyll`. The SURPS reader preview is a consumer integration surface; local exploratory manuscript material is not staged as a published book. The canonical sourcebook contract is tracked in [SURPS issue #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19). The verification workflow checks the staged artifact's required files. This correction is source-checked but awaits a successful Actions run.
- The Pages site is intended to be public. Do not change repository visibility merely to make Pages eligible; confirm the account plan and Pages settings first.

The Soldiers Across Time historical archive, Imperial Host FPS reconstruction, first-person outpost, searchable archive, Barracks marching/facing prototype, and SURPS consumer-reader preview are committed to `development`; browser execution, responsive review, Gestures/VR integration, CiAi contract validation, CI execution, and Pages artifact inspection remain outstanding.

See [issue #1](https://github.com/TrentBest/SingularitySoldiers/issues/1) for subsequent Actions startup observations; a documentation-only commit can itself trigger another run.

### Training and Gestures evidence note

The connected public repository TrentBest/TheSingularityWorkshop.Gestures was inspected on its master branch. Its current tree contains a README, license, policy assets, and policy workflow only; no implementation source or public API contract was present to integrate. The Barracks therefore demonstrates the intended training interaction locally and explicitly does not claim to call Gestures. Revisit package integration when Gestures exposes source, tests, and a documented contract.


### Historical experience checkpoint

The [Soldiers Across Time](../history.html) page and [Imperial Host](../imperial-host.html) first-person exhibit are source-committed. The first reconstruction is now Kublai Khan's Southern Song campaign (1274–1276). Christopher P. Atwood reports a 100,000-man levy in 1274; the UI and research brief explicitly label this as a source-attributed campaign figure, not an empire-wide military census or proof of the largest army ever assembled. The scene now emphasizes mixed contingents, river fleets, shipbuilding, siege logistics, and supply. Genghis Khan's earlier Khwarazmian campaign remains a separate possible exhibit.

The scene is a schematic browser reconstruction with three inspectable landmarks. It does not yet claim surveyed historical camp geography, a precise headcount, live raWWar data, or StoryBuilder canon. The opening is aligned to StoryBuilder's five-beat grammar with skip/replay and reduced-motion handling; the stable StoryBuilder destinationId remains unassigned. Source review and desktop/mobile browser QA remain outstanding. StoryBuilder issue #39 contains the framing and destination-registration request.
