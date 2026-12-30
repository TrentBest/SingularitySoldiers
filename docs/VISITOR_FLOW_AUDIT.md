# Visitor Flow and Accessibility Source Audit

**Status:** source-level review complete for the current static Pages routes; browser, device, and assistive-technology acceptance remains open.

## Visitor entry and route map

| Route | Primary purpose | Main onward paths | Return / direct-access path |
|---|---|---|---|
| `index.html` | Archive front door and synthetic personnel/organization teaching records | Across Time, Yuan Host, Outpost, Systems Atlas, Consumer Guide, Training, SURPS Reader | Primary navigation and section anchors |
| `history.html` | Five-beat historical arrival and six source-linked era studies | Yuan Host reconstruction, source references | Archive link; Skip / Explore now; replay and pause |
| `imperial-host.html` | Kublai Yuan campaign field reconstruction | Three inspectable campaign landmarks and their source notes | Return to historical archive; skip directly to Field Notes |
| `outpost.html` | First-person archive terminal / consumer-side fixture experience | Personnel archive, Systems Atlas, Training, Field Manual, StoryBuilder, Quiet Deck | Existing skip path and explicit return-to-archive links |
| `orbital-rescue.html` | The Quiet Deck: synthetic, evidence-led crew coordination and handover scenario | Replay with a different approach; Leap Chamber / Outpost | Explicit replay and return-to-Leap-Chamber links |
| `barracks.html` | Local marching/facing training prototype | Outpost, Archive, Field Manual | New skip-to-training-content path |
| `field-manual.html` | Domain, ownership, and evidence reference | Outpost, Systems Atlas, Barracks, Archive | Existing skip path and section navigation |
| `integration.html` | Systems Atlas and composition boundaries | Outpost, Consumer Guide, other consumer references | New skip-to-content path and Archive navigation |
| `consumer-guide.html` | Developer-facing consumer composition guide | Systems Atlas, Outpost, Field Manual | New skip-to-content path and Personnel navigation |
| `sourcebooks.html` | SURPS consumer/reader preview | Authoritative SURPS repository and contract issue | New skip-to-reader-content path and Archive navigation |

## Source-level accessibility changes

- Added a visible-on-focus skip link to the Archive front door, Training Barracks, SURPS Reader, Systems Atlas, Consumer Guide, and Yuan Host.
- The Yuan Host skip link targets the persistent Field Notes landmark chooser, not the canvas-only movement path. The target is programmatically focusable and retains the existing three direct-access landmark buttons.
- Added reduced-motion-aware skip-link transitions and visible focus treatment to the corresponding stylesheets.
- The history cinematic retains Skip / Explore now, replay, manual next-beat, pause/resume, and no-autoplay behavior when reduced motion is requested.
- The Yuan Host canvas remains keyboard-focusable; Enter/Space activates the selected landmark, and closing Field Notes restores focus to the initiating control.
- The Quiet Deck stage label is a polite live status region. Its stage heading is programmatically focusable, and focus moves there only when the scenario advances or replays; selecting an option does not steal focus.

## Evidence boundary and remaining acceptance

This is a source inspection and validator-backed consistency check. It does not prove actual browser focus order, screen-reader announcements, mobile viewport behavior, touch target usability, or assistive-technology compatibility. Those require desktop browser, iOS Safari, Android Chrome, keyboard-only, and screen-reader review.

The experiences remain static browser teaching surfaces. Synthetic personnel/service records are not raWWar operational records; the SURPS Reader is not an authoritative sourcebook feed; the Yuan Host remains a 2D ray-cast prototype rather than a spatial 3D Renderer/Visualize integration. A successful static validator or Pages artifact build must not be presented as runtime or deployment acceptance.
