# CiAi and Workflow Integration

**Status:** CiAi-assisted release preparation is in scope now. ADP enrollment is explicitly deferred until the owner has the ADP system working and chooses to enroll this repository.

## Repository-local evidence gate

SingularitySoldiers is a static historical archive and Experience repository, not a NuGet library or .NET runtime. Its local gate validates the artifacts it actually ships: HTML structure and unique IDs; local asset/document links; accessibility labels and reduced-motion support; JavaScript syntax and fixture schema; documentation links/evidence labels; and a complete Pages artifact build without publishing it.

A passing static-site check is not proof of raWWar integration, simulation behavior, narrative canon, browser/device acceptance, or production deployment.

## CiAi's role now: release preparation, not ADP enrollment

Use CiAi as the Workshop's policy/evidence and deployment-readiness assistant without pretending this repository is an ADP participant.

For this repository, the immediate CiAi-assisted workflow is:

1. Identify the exact candidate commit on `development`.
2. Read the repository's declared workflows and required checks; verify the exact-SHA Archive Verification and Sith Policy results.
3. Confirm that the Pages workflow builds and validates the complete static artifact, and inspect the staged artifact contents.
4. Check repository policy and report branch/configuration deviations without silently mutating refs or settings.
5. Collect the remaining human acceptance evidence: desktop/mobile browser review, keyboard and screen-reader review, historical-source review, StoryBuilder readiness/continuity, and public-content review.
6. Present the exact candidate SHA, evidence, known gaps, and intended Pages target for owner review.
7. Only after the owner approves the candidate and deployment, invoke the manual Pages workflow through the authorized GitHub Actions path and verify the resulting public route.

GitHub Actions remains the execution/evidence authority for workflow runs. CiAi can coordinate and interpret those gates; it does not replace Actions, make a green build equivalent to a deployment, or grant itself publication authority.

The current repository declaration has `adp: null`, `observerProfile: null`, and empty dependency/relationship/extension lists. Leave that state unchanged for now. **Do not register this repository for ADP, create an observer profile, or add speculative dependencies as a prerequisite for CiAi-assisted Pages preparation.** ADP enrollment is a later, explicit owner decision once ADP itself is operational.

## CiAi capability coordination

The reusable Pages capability is already tracked in [CiAi issue #91](https://github.com/TrentBest/TheSingularityWorkshop.CiAi/issues/91), with related extraction/pilot work in [#63](https://github.com/TrentBest/TheSingularityWorkshop.CiAi/issues/63), provider diagnostics in [#42](https://github.com/TrentBest/TheSingularityWorkshop.CiAi/issues/42), and read-only consumer pilots in [#64](https://github.com/TrentBest/TheSingularityWorkshop.CiAi/issues/64). SingularitySoldiers requirements were handed to #91; do not create a parallel deployment engine or duplicate those workstreams.

CiAi's reusable capability is not yet proven as a consumer integration here. Until it is ready and accepted, keep the current repository-owned Pages workflow intact. The immediate collaboration target is a read-only/dry-run readiness report bound to the exact source SHA, workflow, artifact, and deployment evidence. No CiAi package dependency or ADP enrollment is required for this coordination.

## Current Pages workflow

`.github/workflows/pages.yml` is `workflow_dispatch` only. It:

- validates the source with `scripts/validate_site.py`;
- stages the visitor-facing site with `scripts/build_site.py`;
- uploads the `site/` artifact;
- deploys through the GitHub Pages environment.

There is no push/PR auto-deployment. Keep it that way until an explicitly reviewed deployment design says otherwise. A successful build or artifact upload is not a public deployment.

No Pages deployment is claimed by this document. Do not dispatch the workflow merely because CI is green. The owner must review the exact candidate and explicitly authorize the deployment action.

## Branch policy

The permanent target remains exactly `development` and `master`. The observed repository refs are currently `development` and bootstrap `main`; the latter remains the default branch and its tree contains only `README.md`. The read-only Sith Policy workflow reports this deviation. Do not rename/delete branches or change the default branch through an unsupported or unapproved path.

## ADP — deliberately deferred

When the owner later confirms that ADP is working and wants SingularitySoldiers enrolled, define the approved profile, observer configuration, dependency relationships, immutable workflow approval SHA where required, allowed repository scope, validation/evidence contract, and excluded actions. Until then, `adp: null` is intentional, not a blocker to the release-preparation work described above.

## Current exact-head evidence

On commit `1c4966916789c2de0778521c472da8a01a4048b6`:

- Sith Policy run [50433744155](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50433744155) completed successfully.
- Archive Verification run [50433744198](https://github.com/TrentBest/SingularitySoldiers/actions/runs/50433744198) completed successfully.

These are exact-head workflow results for that revision only. They do not establish browser/device/accessibility acceptance, StoryBuilder acceptance, Pages configuration readiness, or deployment.

## Remaining deployment acceptance

Before asking the owner to approve dispatch:

- confirm GitHub Pages settings and the `github-pages` environment;
- inspect every file staged into `site/` for public release;
- complete desktop/mobile and keyboard/screen-reader review;
- complete historical-source and reconstruction review;
- recheck StoryBuilder's current destination route/readiness and narrative contribution;
- run both required checks against the exact final candidate SHA;
- present the candidate SHA, artifact evidence, public URL target, and known limitations.

## Operational boundaries

CiAi and GitHub Actions must not infer permission to publish, deploy, release packages, delete branches, or change repository settings from a successful validation run. NuGet release control remains separate. The Pages deployment is a distinct, manually authorized operation.
