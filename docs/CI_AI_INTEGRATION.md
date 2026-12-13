# CiAi and Workflow Integration

**Status: repository-local static validation is the first gate. Full CiAi autonomous-pipeline integration is not yet configured.**

## Repository-local gate

SingularitySoldiers is a static archive and documentation repository, not a NuGet library or .NET runtime. Its first gate validates the artifacts it actually ships: HTML structure and unique IDs; local asset/document links; accessibility labels and reduced-motion support; JavaScript syntax and fixture schema; documentation links/evidence labels; and a complete Pages artifact build without publishing it.

A passing static-site check is not proof of raWWar integration, simulation behavior, narrative canon, or production deployment.

## CiAi relationship

The Workshop's CiAi repository contains its own .NET contract-verification workflow and an advisory Sith Policy workflow. The package-specific build/pack gate is not directly applicable to this static site. Do not copy a NuGet pipeline or manufacture a package merely to claim CiAi adoption.

The repository has a read-only Sith Policy workflow based on CiAi's advisory branch inventory approach. It does not mutate refs or publish generated files. The observed branch inventory is `development` + `main`, so it correctly reports a deviation from the permanent `development` + `master` policy. No branch mutation is automated.

The intended next integration path is:
1. retain a small repository-local validation workflow;
2. adopt CiAi's repository/branch policy reporting in read-only mode;
3. register this repository with the Workshop's autonomous development pipeline when its actual profile/approval contract is available;
4. require immutable target-SHA evidence for automated gates;
5. keep publication, release, branch deletion, and Pages deployment behind their own explicit gates.

## Branch policy

The Workshop's stated long-term policy is exactly `development` and `master`. This repository was created with an empty default `main` branch. Its initial bootstrap commit is on `main`, and `development` was created from that commit. The available GitHub connector does not expose branch rename/delete or default-branch administration. Do not claim compliance or delete/rename refs through an unsupported path.

A read-only policy report should expose the observed branch inventory. Resolve the initial `main` bootstrap branch through an explicit repository-administration step before claiming permanent Sith compliance. No branch deletion is automated.

## Deployment gate

The Pages workflow is intentionally manual-only. It validates and stages the complete visitor-facing experience into a `site/` artifact: the personnel archive, first-person outpost, Training Barracks, Field Manual, and their shared assets. It does not stage maintainer Markdown documentation, workflow files, scripts, or repository metadata. It is not triggered by push or pull request.

The workflow may build and deploy only when a maintainer deliberately dispatches it from the intended revision after reviewing the artifact. The repository owner has now authorized a first deployment after readiness gates pass. This integration has not dispatched the workflow; no deployment is claimed.

## Future ADP contract

Before connecting this repository to the autonomous pipeline, record the selected CiAi profile and exact configuration entry point; immutable approved workflow SHA where required; allowed paths and repository scope; validation commands/evidence outputs; actions explicitly excluded from automation; and who authorizes Pages deployment and release operations.

The pipeline must not infer authorization to publish, release, deploy, or delete a branch from a successful test run.

## Open operational follow-up

[SingularitySoldiers issue #1](https://github.com/TrentBest/SingularitySoldiers/issues/1) tracks the historical Actions startup failure and initial branch-policy exception. Runner assignment is now working. Exact-head Archive Verification [49043490127](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49043490127) passed the validator, JavaScript syntax checks, and Pages staging inspection; Sith Policy [49043490302](https://github.com/TrentBest/SingularitySoldiers/actions/runs/49043490302) also passed its read-only branch inventory. Earlier runner_id 0 failures are historical. The Pages deployment workflow remains manual-only and has not been dispatched.

## GitHub Pages visibility and eligibility

The repository is now public. GitHub Pages is available for public repositories on GitHub Free. The public source repository and any deployed Pages site should be treated as publicly accessible. See [GitHub's Pages availability and publishing guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

Before the first deployment:
- confirm the repository's Pages source/environment settings and public-site expectations;
- confirm the Pages site should be public;
- review every staged file for sensitive or private content;
- enable/configure Pages in repository settings;
- only then dispatch the manual workflow from the reviewed revision.

The repository visibility is now public by owner action. Pages deployment settings must still be verified independently; no deployment has yet occurred.
