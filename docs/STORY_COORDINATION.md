# Story and Campaign Coordination

**Status: coordination proposal grounded in StoryBuilder's current story foundation. This document does not establish new canon.**

## StoryBuilder is the narrative authority

StoryBuilder separates the Experience build record from fictional canon. It tracks worlds, characters, factions, places, timelines, lore, narrative rules, and campaigns. Its current Story Foundation is explicitly a working premise, not immutable canon.

SingularitySoldiers consumes that distinction rather than building a competing world bible.

## Narrative scale

StoryBuilder's current foundation describes a speculative alternate future that begins near our era, passes through global rupture and recovery, develops a cooperative Earth-centered civilization, expands through the Solar System and into other star systems, and eventually reaches a far-future civilization whose homeworld has become unlocatable to its descendants.

That is the broad historical spine, not a detailed raWWar campaign chronology. Specific soldier factions, units, wars, dates, battle outcomes, and individual biographies must be established through StoryBuilder's continuity process and linked to simulation evidence where they purport to describe operational events.

## Story windows to develop

These are **proposed editorial windows**, not accepted events or dates:

1. **Before the fracture** — institutions, service traditions, and the people who inherit later consequences.
2. **The rupture and aftermath** — how military organizations are constrained, reorganized, held accountable, or dissolved.
3. **Reconstruction and settlement** — new security responsibilities as civilization rebuilds.
4. **The Solar System frontier** — distance, logistics, local authority, and the changing meaning of service.
5. **Interstellar expansion** — divergent institutions, long communication delays, and different military traditions.
6. **The far-future campaign era** — how inherited doctrine and old records are understood by people far removed from their origin.

Each window can support multiple perspectives where justified: an individual soldier, commander, logistics specialist, medical/recovery role, civilian, and institutional historian.

## StoryBuilder hand-off

For each story or campaign, the StoryBuilder record should identify working title and premise; time period and chronology references; locations, factions, organizations, and characters; canonical/proposed/disputed/deprecated status; scenes, participant roles, choices, and consequences; operational event IDs where the story references raWWar activity; and source material/open continuity questions.

SingularitySoldiers provides the soldier-focused view: dossier, role context, qualifications, service record, and perspectives linked to that person. It links back to StoryBuilder for the world and campaign record.

## Canon discipline

The Story Foundation is working intent, not automatic canon. Proposed arcs remain proposed until StoryBuilder records acceptance. Simulation outcomes are not invented to make a story more dramatic. Fictional scenes may dramatize an event but cannot change its event record. Qualifications and experience are not granted by narrative convenience. Contradictions are recorded and resolved through continuity review.

## First collaboration slice

The first useful collaboration is a small StoryBuilder campaign record with one clearly labeled proposed historical window, one unit and a small cast, one scene from two perspectives, a continuity ledger distinguishing known facts/proposals/open questions, and a mapping table reserved for future raWWar event IDs. This proves the collaboration model without asserting unsupported war history.

## Pages experience hand-off

The visitor-facing opening and exploration flow follows StoryBuilder's proposed [Cinematic Pages Experience Contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/CINEMATIC_PAGES_EXPERIENCE_CONTRACT.md) and [Ecosystem Narrative Charter](https://github.com/TrentBest/StoryBuilder/blob/development/docs/ECOSYSTEM_NARRATIVE_CHARTER.md). SingularitySoldiers chooses first-person exploration because the soldier archive is an explorable place of records and perspectives.

The current browser prototype implements a skippable five-beat arrival and three interactive archive terminals. Its scene is illustrative: no authoritative raWWar soldier/event feed, StoryBuilder workspace feed, Renderer backend, Visualize backend, or CreatorNetwork media delivery is connected. Audio is intentionally absent; the scene remains silent and understandable without it. The next StoryBuilder collaboration slice should supply a proposed campaign record, a small cast and unit, and two perspectives with explicit proposal/canon status. Operational event IDs remain placeholders until raWWar exposes them.

The outpost's visitor sequence is: arrival; purpose; composition and ownership; illustrative proof; and handoff into the dossier archive, field manual, or StoryBuilder campaign record. This is a repository-owned prototype and does not imply that StoryBuilder authored or approved new canon.

## Coordination thread

The initial hand-off is tracked in [StoryBuilder issue #39](https://github.com/TrentBest/StoryBuilder/issues/39). It asks StoryBuilder to develop one proposed historical window and a small multi-perspective campaign slice without asserting new canon or inventing raWWar event IDs.


## Historical archive and the real-world / fictional boundary

The new [Soldiers Across Time](../history.html) visitor path and [Imperial Host](../imperial-host.html) first-person exhibit cover real-world military history. Those claims are researched and sourced by SingularitySoldiers; StoryBuilder is not treated as the authority for real historical facts. The provisional immersive window is Kublai Khan's Southern Song campaign (1274–1276). A reference work reports a 100,000-man levy in 1274; this is a source-attributed campaign figure, not an empire-wide census or proof of the largest army ever assembled. The scene emphasizes mixed contingents, river fleets, shipbuilding, siege logistics, and supply. Genghis Khan's earlier Khwarazmian campaign remains a separate historical period and is not conflated with the Yuan campaign.

StoryBuilder may contribute an optional narrative framing device for the transition into the archive, provided that it is clearly labeled as fictional framing and does not modify StoryBuilder canon. The existing proposed future campaign slice remains a separate StoryBuilder-owned narrative task. The request is recorded in [issue #39](https://github.com/TrentBest/StoryBuilder/issues/39). The history pages use their own research brief, source links, uncertainty labels, and reconstruction disclaimers.

The current Pages source contains local cinematic/timeline and first-person camp prototypes. Exact-head static CI and Pages staging inspection now pass; desktop/mobile browser QA, screen-reader review, scholarly source review, StoryBuilder destination registration, and deployment remain outstanding.


## Cinematic contract alignment and destination registration

The historical entry now uses five beats aligned to StoryBuilder's shared contract: Arrival, Purpose, Composition, Proof, and Handoff. It is a silent, approximately 27.5-second sequence, with Skip / Explore now, manual next-beat, replay, and reduced-motion behavior. Six illustrative era silhouettes are used to convey the passage of time; they are not uniform references. The first-person Yuan field exhibit declares WASD/arrows, click-to-inspect, Escape-to-pause, and mobile touch controls. Desktop/mobile QA remains pending.

The field exhibit's source and evidence boundaries are documented in [Historical Experience](HISTORICAL_EXPERIENCE.md). StoryBuilder has assigned and registered the stable destinationId `singularity-soldiers-archive`; its canonical route remains null and readiness unverified. StoryBuilder's authored scene/beat manifest is now available as a separate read-only narrative contract, but no fictional scene is currently mapped to this historical exhibit. See [Pages Experience Declaration](PAGES_EXPERIENCE.md), [Authored scene/beat contract](https://github.com/TrentBest/StoryBuilder/blob/development/docs/AUTHORED_SCENE_BEAT_CONTRACT.md), and [issue #39](https://github.com/TrentBest/StoryBuilder/issues/39).


## Expanded historical observatory collaboration — 2026-12-18

SingularitySoldiers is expanding into a Human Military History Observatory spanning regional chronologies, people, institutions, service, material culture, logistics, medicine, civilian experience, and long-term consequences. The new [historical atlas domain](HUMAN_MILITARY_HISTORY_ATLAS.md) and versioned [historical reconstruction profile contract](../contracts/historical-reconstruction-profile.v1.schema.json) keep real-world historical claims and reconstruction choices owned by SingularitySoldiers. StoryBuilder's role is reusable narrative grammar and explicitly fictional framing only. The first source-checked profile is the Yuan Southern Song campaign window; it does not establish camp geometry or a complete force roster. See [StoryBuilder issue #39](https://github.com/TrentBest/StoryBuilder/issues/39) for the expanded collaboration brief.
