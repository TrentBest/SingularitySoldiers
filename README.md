<!-- The Singularity Workshop moniker -->
<p align="center">
  <a href="https://github.com/TrentBest">
    <img src="https://raw.githubusercontent.com/TrentBest/TheSingularityWorkshop.Visualize/development/docs/assets/moniker.svg" alt="The Singularity Workshop — animated moniker" width="720" />
  </a>
</p>

# SingularitySoldiers

**The people behind the campaign. The systems behind the soldier. The stories that survive them.**

SingularitySoldiers is a **consumer, integration example, and learning experience** for the soldier-facing capabilities of [raWWar](https://github.com/TrentBest/raWWar) and the wider Workshop. It demonstrates how to compose ecosystem functionality into an inspectable personnel archive, training experience, and narrative-facing companion. It does not own the underlying simulation, behavior, physics, roleplaying rules, or canon.

This repository is being revived from an empty GitHub repository. There is no committed Unity implementation here to preserve or claim as working software. The first milestone establishes the consumer boundary, evidence rules, and an interactive browser experience. Live soldier data remains blocked on an authoritative read contract in raWWar ([issue #18](https://github.com/TrentBest/raWWar/issues/18)).

## ✦ Signature Experience — Leap Across Time

The next product direction is **Leap Across Time**: an immersive first-person journey in which the player leaps between soldiers across ancient history, industrial and modern service, near-future possibilities, and far-future science fiction. Each chapter presents a distinct soldier and human dilemma; resolving it earns the next leap. This is not a kill-count campaign. Dilemmas may involve protection, logistics, engineering, communication, navigation, recovery, or difficult choices as well as combat.

GitHub Pages is intended to host the first playable desktop FPS proof. AnyApp desktop and MyVR are intended host targets for the same portable Experience, subject to their actual integration contracts. The current cinematic and historical prototypes are groundwork, not a claim that this cross-era FPS already exists. See [Leap Across Time](docs/EXPERIENCE_LEAP_ACROSS_TIME.md) and [implementation issue #8](https://github.com/TrentBest/SingularitySoldiers/issues/8).

## ✳️ 00 — Identity

SingularitySoldiers is not a second combat simulator, an isolated character creator, or a collection of disconnected lore pages.

It is an **application-level consumer**: a place to see how authoritative soldier records, shared behavior, roleplaying definitions, and narrative references can be brought together for people to explore. Domain implementations remain in their owning repositories.

The archive should ultimately be useful to three audiences:

- **Players and visitors** who want to meet the people behind the battle.
- **Designers and researchers** who want to understand the organization, behavior, logistics, and consequences of a soldier at scale.
- **Developers and educators** who want a source-grounded explanation of the technology and its boundaries.

## 🟦 01 — What it represents

A soldier is more than a mesh, loadout, or health bar. The domain spans:

- **Identity and belonging** — individual, faction, sub-faction, organization, unit, and assignment.
- **Role and authority** — duties, orders, permissions, command relationships, and rules of engagement.
- **Capability and readiness** — skills, qualifications, certifications, equipment, medical/readiness state, and prerequisites.
- **Behavior and decisions** — current state, goals, context, constraints, shared gestures, and individual variation.
- **Sustainment** — ammunition, equipment condition, supply, maintenance, transport, and recovery.
- **Service and consequence** — deployments, actions, learning, injuries, survival, loss, and the people affected.
- **Memory and narrative** — verified events, personal perspectives, institutional records, disputed accounts, and later remembrance.

These are domain areas to model and verify, not a claim that all are already implemented in raWWar.

## 🟣 02 — Why a separate companion exists

raWWar is the authoritative war simulation and owns the runtime behavior and persistent consequences of its soldiers. That experience needs to remain focused on running the war.

SingularitySoldiers gives the soldier domain room to be explained, explored, compared, and taught without moving simulation ownership into a documentation or presentation repository.

The distinction is deliberate:

> raWWar determines what happened. SingularitySoldiers helps people understand who was involved, what shaped their capabilities, and what those events meant.

A record shown here must eventually be traceable to an authoritative raWWar identity or event. Until that integration exists, sample records are explicitly marked as illustrative fixtures.

## 🩵 03 — How the Workshop fits together

| System | Owns |
|---|---|
| [raWWar](https://github.com/TrentBest/raWWar) | Soldier simulation, world state, orders as executed, combat outcomes, and persistent consequences |
| **SingularitySoldiers** | Consumer adapters, integration examples, archive/training presentation, and developer learning material; no authoritative domain implementation |
| [SURPS](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem) | Shared roleplaying ontology, rules, sourcebook schema/registry, and authoritative book content |
| [StoryBuilder](https://github.com/TrentBest/StoryBuilder) | World bible, historical continuity, characters, campaigns, scenes, and narrative provenance |
| [FSM_API](https://github.com/TrentBest/FSM_API) | Finite-state-machine and state/context primitives where adopted by the owning runtime |
| [Gestures](https://github.com/TrentBest/TheSingularityWorkshop.Gestures) | Shared behavior foundations and controlled variation, where the actual package contract supports it |
| [Physics](https://github.com/TrentBest) | Physical interaction and consequences |
| [Renderer](https://github.com/TrentBest/TheSingularityWorkshop.Renderer) / [Visualize](https://github.com/TrentBest/TheSingularityWorkshop.Visualize) | Rendering and visual representation; neither becomes the owner of soldier simulation |
| [StoryBuilder](https://github.com/TrentBest/StoryBuilder) + [CiAi](https://github.com/TrentBest/TheSingularityWorkshop.CiAi) | Narrative coordination and governed development automation, respectively |

The exact package/API integrations are **planned until source and tests prove them**. This repository must not invent dependency contracts or imply that a link is an executable integration.

## 🟢 04 — See it in a minute

The new [Experience Constellation](experiences.html) is the portfolio entrance: 31 data-driven concepts across six era families, each with a distinct player loop, decisions, replay hooks, readiness, and accessibility path. All remain concepts, not playable releases. The new [Human Military History Observatory](atlas.html) is the historical domain entrance. It introduces eleven connected research lenses and loads the versioned reconstruction catalog, exposing claim-level sources and reconstruction limits. The catalog currently contains one source-checked Yuan campaign profile; empty areas remain explicit research gaps rather than invented coverage.

The visitor journey now begins with the [3D Soldier Arrival](arrival.html): four synthetic soldier situations rendered through the pinned Workshop Visualize WebGPU backend with a Renderer-generated representation policy manifest. Visitors can then enter [Soldiers Across Time](history.html), a skippable historical cinematic and era archive, or the first-person [Kublai Yuan host reconstruction](imperial-host.html) for the opening phase of the Southern Song conquest (1274–1276; completed in 1279). It also demonstrates the **Archive Outpost**, **Personnel Archive**, and **Training Barracks** as local consumer-side teaching prototypes. The [SURPS Reader](sourcebooks.html) is an integration preview for the authoritative SURPS repository—not a local sourcebook publisher. The [Field Manual](field-manual.html) explains domain ownership and evidence boundaries. The new root Arrival is a bounded Visualize WebGPU consumer using a Renderer-generated representation-policy artifact. Its four scenes map pinned Gestures local-position traces into a consumer-owned cuboid rig; it is not a live Renderer observer/frame/bucket handoff, multi-rig Gestures runtime, raWWar feed, or Physics result. The older Outpost and Yuan Host remain 2D prototypes.

The initial exhibit uses clearly labeled fictional fixtures to demonstrate the shape of the experience. It will not present fabricated records as live raWWar data. The dossier examples also demonstrate time-bounded relationship edges, fixture lineage, and a supersession trail; these remain synthetic teaching data, not live raWWar records.

The historical cinematic, Yuan Host field reconstruction, first-person outpost, archive, Barracks lesson, field manual, validation script, and continuous development-branch Pages workflow now live in this public repository. The three Yuan Host landmarks can be opened directly through keyboard-focusable Field Notes; closing a note restores focus to its originating control. These are source-level behaviors awaiting browser and assistive-technology review. Exact-head CI now passes the site validator, syntax checks for all six visitor scripts (including the observatory atlas), and complete Pages payload inspection. Every push to `development` now builds and publishes the preview through the pinned CiAi handoff; manual dispatch still requires an exact reviewed SHA and repeats syntax/payload checks. Browser/device/accessibility and StoryBuilder scene acceptance remain separate gates. **Development Pages publication is now push-triggered.** The preview intentionally leads full feature acceptance; browser/device/accessibility, historical-source, and StoryBuilder scene acceptance remain separate gates and must be represented honestly.

## 🟧 05 — Human Military History Observatory

The long-term destination is a source-grounded historical observatory, not merely a battle gallery or a single-era simulator. It connects regional chronologies, people, institutions, service, material culture, logistics, medicine, geography, civilian experience, and consequences. Each time-specific experience is defined by a versioned reconstruction profile that separates historical claims from interpretation, visual reconstruction, fiction, and simulation. The first catalog profile is the source-checked Yuan Southern Song campaign window; it deliberately does not invent camp geometry or troop placement.

- [Human Military History Observatory domain](docs/HUMAN_MILITARY_HISTORY_ATLAS.md)
- [Reconstruction profile contract](contracts/historical-reconstruction-profile.v1.schema.json)
- [Reconstruction catalog](data/historical-reconstruction-catalog.v1.json)

The atlas is not yet a comprehensive global history or a complete authoring/reconstruction tool. The current catalog contains one profile; broader regional coverage and reusable visitor tooling remain planned.

## 🟪 06 — Documentation and evidence

Start here:

- [Documentation index](DOCUMENTATION_INDEX.md)
- [Living Soldier Experience](docs/LIVING_SOLDIER_EXPERIENCE.md)
- [Domain model](docs/DOMAIN.md)
- [Architecture and ownership](docs/ARCHITECTURE.md)
- [Record and event provenance](docs/RECORD_PROVENANCE.md)
- [Machine-readable Pages declaration draft](experience.declaration.json)
- [Pages experience declaration](docs/PAGES_EXPERIENCE.md)
- [Historical experience and evidence policy](docs/HISTORICAL_EXPERIENCE.md)
- [Story and campaign coordination](docs/STORY_COORDINATION.md)
- [Implementation status and evidence](docs/IMPLEMENTATION_STATUS.md)
- [CiAi repository declaration](docs/CI_AI_INTEGRATION.md)
- [SURPS reader integration preview](sourcebooks.html)
- [Workshop Systems Atlas](integration.html) — domain ownership and the consumer composition path.
- [Consumer composition guide](docs/CONSUMER_COMPOSITION.md) — developer-facing integration boundaries and evidence gates.
- [Published Consumer Guide](consumer-guide.html) — a visitor-facing explanation of the adapter and composition pattern.
- [SURPS ownership and consumer handoff](docs/SURPS_SOURCEBOOKS.md)
- [SURPS sourcebook contract issue #19](https://github.com/TrentBest/TheSingularityWorkshop.SingularityUniversalRoleplayingSystem/issues/19)
- [Gallery](docs/GALLERY.md)
- [Training Barracks architecture](docs/TRAINING_BARRACKS.md)

Documentation follows the Workshop's [FSM_COS Documentation Standard](https://github.com/TrentBest/TheSingularityWorkshop.FSM_COS/blob/master/DOCUMENTATION_STANDARD.md): source-backed claims, explicit evidence classes, honest diagrams, a reader-first journey, and no pretending that plans are implemented features.

## Current status

**Revival bootstrap**

- Repository state at revival: empty; no source files or commits were available.
- Domain and ownership contract: documented.
- Browser experience: Soldiers Across Time cinematic, Kublai Yuan Host field reconstruction, first-person outpost, searchable fixture-driven archive, and local marching/facing training prototype implemented; browser review and CI verification remain outstanding.
- Live raWWar data integration: not implemented.
- StoryBuilder continuity: coordination contract documented; no new canon is asserted here.
- CI / CiAi: repository-local validation, read-only Sith reporting, and CiAi manifest/progress declarations are configured; the reusable CiAi validator and ADP enrollment remain disabled. Exact-head Archive Verification and Sith Policy now execute successfully; the previous runner-assignment failures are resolved. ADP enrollment remains disabled.
- GitHub Pages: push-triggered on `development`, with source validation, visitor-script syntax checks, complete payload inspection, and the pinned CiAi deployment handoff; manual dispatch remains exact-SHA gated.

---

**Build the soldier. Understand the system. Remember the person.**

<!-- THE SINGULARITY WORKSHOP FOOTER -->
<p align="center"><img src="https://raw.githubusercontent.com/TrentBest/FSM_API/master/Documentation/Branding/TheSingularityWorkshop.png" alt="The Singularity Workshop avatar" width="200" /></p>
