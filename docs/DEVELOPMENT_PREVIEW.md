# Development Preview and Multi-Host Experience

**Status:** development preview is configured for continuous GitHub Pages publication from `development`. This is a live work-in-progress surface, not a release or a claim that every integration is complete.

## Preview policy

Every push to `development` triggers the Pages workflow. The workflow:

1. Rejects any ref other than `development`.
2. Requires an exact reviewed SHA for manual dispatch; push-triggered publication uses the exact pushed commit.
3. Runs the repository validator.
4. Checks every visitor JavaScript entry point with Node syntax validation.
5. Builds the public `site/` payload and verifies required pages, assets, data, and schemas.
6. Hands the artifact to the pinned CiAi reusable Pages deployment workflow.

The first deployment attempt exposed a bad full-SHA pin for `actions/setup-node`: GitHub could not resolve the reference, so the job failed during action preparation before any build step. The pin is corrected to the verified v4.4.0 commit, and the Pages payload inspection now explicitly requires every visitor stylesheet as well as every script. The exact-head rerun is tracked in Actions; deployment remains unclaimed until the deploy job and live URL are verified.

This intentionally publishes the evolving prototype before all product acceptance gates are complete. Historical uncertainty, synthetic records, proposed narrative, missing provider integrations, and accessibility/browser-review status must remain visible in the experience. A successful build is not evidence of browser QA, and a workflow run is not evidence of deployment until its deployment job succeeds.

This preview policy does not authorize NuGet publication, package release, `master` mutation, or ADP enrollment.

## One Experience, multiple manifestations

SingularitySoldiers is moving toward one portable, Experiences-owned artifact—not separate desktop, browser, headset, server, and console copies.

```text
Experiences-owned portable manifest + configuration + immutable content identity
                                  |
                                  v
                 repository artifact resolution / cache
                                  |
                                  v
                            FSM_COS
                                  |
                                  v
                         RuntimeAssembly
                                  |
                                  v
                         FSM_Execution
                                  |
              +-------------------+-------------------+
              |                   |                   |
           AnyApp               WebApp               MyVR
        desktop host        browser host         headset host
              |                   |                   |
              +-------------------+-------------------+
                                  |
                    optional declared workloads
                                  |
                              ServerApp

       ConsoleApp: optional operator/local companion, only when needed
```

Host roles are intentionally asymmetric:

- **Experiences** owns the portable Experience definition, authored semantics, identity, immutable artifact, and host-independent requirements.
- **AnyApp, WebApp, and MyVR** are peer manifestations of the same Experience. Each owns its platform lifecycle and presentation; none owns a parallel Experience format or execution kernel.
- **ServerApp** is optional remote compute for explicitly delegable work, not a required client or a substitute for local frame-critical work.
- **ConsoleApp** remains an optional local operator/companion candidate. It is not a mandatory launcher or a second runtime.
- **SingularitySoldiers** owns the soldier-domain meaning, historical research, source notes, training/archive content, and read-only consumer projections.

## Canonical work is upstream

The portable Experience definition belongs in [TheSingularityWorkshop.Experiences issue #84](https://github.com/TrentBest/TheSingularityWorkshop.Experiences/issues/84). The local consumer integration is tracked in [SingularitySoldiers issue #5](https://github.com/TrentBest/SingularitySoldiers/issues/5).

Experiences already has a v1 host-neutral manifest schema: canonical artifact ontology strings + exact versions + SHA-256 roots, and semantic capability requirements. Its historical `bundleId` property is a string ontology, never a numeric handle. However, the Experience-level immutable publication identity and canonical byte/hash boundary remain open in [Experiences #74](https://github.com/TrentBest/TheSingularityWorkshop.Experiences/issues/74), while the Repository/cache/FSM_COS handoff remains in [Experiences #55](https://github.com/TrentBest/TheSingularityWorkshop.Experiences/issues/55). Do not treat the schema's numeric `experienceId`, a Git blob SHA, or an artifact-root digest as a substitute for the complete Experience artifact identity. SingularitySoldiers will not create a local duplicate or guess an ID/hash while those upstream contracts are unresolved.

These work items reuse existing host work rather than cloning it:

- [AnyApp #65](https://github.com/TrentBest/AnyApp/issues/65) and [#72](https://github.com/TrentBest/AnyApp/issues/72)
- [WebApp #14](https://github.com/TrentBest/TheSingularityWorkshop.WebApp/issues/14)
- [MyVR #27](https://github.com/TrentBest/TheSingularityWorkshop.MyVR/issues/27) and [#42](https://github.com/TrentBest/TheSingularityWorkshop.MyVR/issues/42)
- [ServerApp #5](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/issues/5) and [#29](https://github.com/TrentBest/TheSingularityWorkshop.ServerApp/issues/29)
- [FSM_API.ConsoleApp #3](https://github.com/TrentBest/FSM_API.ConsoleApp/issues/3)

The existing `experience.declaration.json` remains a StoryBuilder destination declaration, not a substitute for the canonical portable Experience manifest. Do not add host-local numeric slots, repository-local handles, mutable branch URLs, secrets, or credentials to the portable artifact.

## Integration boundaries that remain real

- raWWar must supply authoritative soldier/event identities and read semantics before live operational records can appear.
- StoryBuilder owns fictional canon and authored scenes; its records remain separately identified from real-world historical research.
- SURPS owns rules and sourcebook registration/content.
- Gestures owns reusable motion procedures and provider lifecycle; this consumer must not invent a package/API.
- Renderer and Visualize own representation policy and visual execution; the current Yuan Host remains a 2D ray-cast prototype until a supported scene-content path is proven.
- Physics owns physical consequences; the local training lesson is not a physics or qualification authority.

The objective is not to make this repository another host. It is to make the soldier Experience portable, source-grounded, and demonstrably consumable by the Workshop hosts.
