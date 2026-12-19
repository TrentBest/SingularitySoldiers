# CiAi and Workflow Integration

**Status:** CiAi-assisted Pages deployment handoff is now integrated on `development`. ADP enrollment remains explicitly deferred until the owner has ADP working and chooses to enroll this repository.

## Repository-local build and evidence

SingularitySoldiers is a static historical archive and Experience repository, not a NuGet library or .NET runtime. Its local gate validates the artifacts it actually ships: HTML structure and unique IDs; local asset/document links; accessibility labels and reduced-motion support; JavaScript syntax and fixture schema; documentation links/evidence labels; and a complete Pages artifact build without publishing it.

A passing static-site check is not proof of raWWar integration, simulation behavior, narrative canon, browser/device acceptance, historical review, or production deployment.

## CiAi's role now: reusable deployment handoff, not ADP enrollment

The repository now delegates the final Pages deployment job to CiAi's reusable workflow:

```yaml
uses: TrentBest/TheSingularityWorkshop.CiAi/.github/workflows/deploy-pages.yml@1f47f5b2a3e806ba0ab70fcc2d5ca53e48bdabdf
```

The reference is pinned to a full commit SHA. This is the same reusable deployment handoff used by ConstructorBots; its successful consumer run is recorded in [CiAi issue #91](https://github.com/TrentBest/TheSingularityWorkshop.CiAi/issues/91). The handoff owns only the final deployment action. SingularitySoldiers still owns its site-specific validation, build, artifact staging, and upload.

The current integration is deliberately narrower than the planned CiAi `WithPages()` declaration/plan/workflow-generation capability. Do not claim that the broader fluent builder or deterministic plan API has shipped, and do not add a CiAi NuGet dependency to this static-site repository.

## Current workflow contract

`.github/workflows/pages.yml` remains `workflow_dispatch` only. Its jobs are:

1. **Build:** check out the selected revision, validate with `scripts/validate_site.py`, stage with `scripts/build_site.py`, configure Pages, and upload the `site/` artifact.
2. **Deploy:** after the build succeeds, call the pinned CiAi reusable workflow, which deploys the caller's uploaded Pages artifact into the `github-pages` environment.

The reusable workflow is a deployer, not a site builder, historical reviewer, StoryBuilder author, or ADP participant. GitHub Actions remains the execution and provider-evidence authority. The GitHub Pages deployment policy in CiAi is `Automatic + None`: do not invent an additional environment-approval gate as part of this integration. The repository's current `workflow_dispatch` trigger remains the explicit operational entry point; dispatch is still a separate owner-controlled action and is not performed by a successful build or by this documentation change.

## Readiness and publication

Before dispatching the final candidate:

- identify the exact `development` SHA and confirm both Archive Verification and Sith Policy on that exact SHA;
- inspect the complete staged `site/` artifact for public release;
- confirm repository Pages configuration and the `github-pages` environment;
- complete desktop/mobile browser, keyboard, screen-reader, and reduced-motion review;
- complete historical-source and reconstruction review;
- recheck StoryBuilder's current destination route/readiness and any authored narrative contribution;
- present the exact SHA, workflow run, artifact evidence, target route, and known limitations for owner review.

A successful build or artifact upload is not a public deployment. After an authorized dispatch, verify the provider deployment identity, result, URL, and live route separately. No Pages dispatch or deployment is claimed here.

## ADP — deliberately deferred

The current `.ciai/repository.json` declaration intentionally retains `adp: null` and `observerProfile: null`. Leave those values unchanged. Do not register this repository for ADP, create an observer profile, or add speculative dependencies as a prerequisite for CiAi-assisted Pages deployment. ADP enrollment is a later, explicit owner decision once ADP is operational.

## CiAi coordination

The reusable Pages capability and its consumer requirements are tracked in [CiAi issue #91](https://github.com/TrentBest/TheSingularityWorkshop.CiAi/issues/91), with related extraction and consumer work in [#63](https://github.com/TrentBest/TheSingularityWorkshop.CiAi/issues/63), provider diagnostics in [#42](https://github.com/TrentBest/TheSingularityWorkshop.CiAi/issues/42), and read-only consumer pilots in [#64](https://github.com/TrentBest/TheSingularityWorkshop.CiAi/issues/64). SingularitySoldiers consumes the existing deployer; it does not create a parallel deployment engine.

The reusable deployer is now integrated, but the broader `WithPages()` plan-generation and evidence-observation capability is not thereby proven as a consumer integration. Keep those claims separate.

## Branch policy

The permanent target remains exactly `development` and `master`. The observed repository refs are currently `development` and bootstrap `main`; `main` remains the default branch and its tree contains only `README.md`. The read-only Sith Policy workflow reports this deviation. Do not rename/delete branches or change the default branch through an unsupported or unapproved path.

## Operational boundaries

- No ADP enrollment or observer profile.
- No NuGet package dependency or publication.
- No automatic merge, release, branch mutation, default-branch change, or branch deletion.
- No Pages dispatch or deployment as a side effect of validation, artifact upload, or CiAi coordination.
- Keep the public declaration and documentation honest about the current 2D ray-cast prototype and all unverified integrations.
