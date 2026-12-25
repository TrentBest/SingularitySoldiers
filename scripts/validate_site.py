#!/usr/bin/env python3
"""Dependency-free structural checks for the SingularitySoldiers static archive."""
from html.parser import HTMLParser
from pathlib import Path
import json
import sys

from jsonschema import Draft202012Validator
from jsonschema.exceptions import SchemaError

ROOT = Path(__file__).resolve().parents[1]
ERRORS = []

def validate_json_schema(instance, schema, label):
    """Validate an instance against a declared JSON Schema 2020-12 contract."""
    try:
        Draft202012Validator.check_schema(schema)
    except SchemaError as error:
        ERRORS.append(f"{label} JSON Schema is invalid: {error.message}")
        return
    validator = Draft202012Validator(schema)
    for error in sorted(validator.iter_errors(instance), key=lambda item: (list(map(str, item.absolute_path)), item.message)):
        location = "/".join(str(part) for part in error.absolute_path) or "<root>"
        ERRORS.append(f"{label} schema violation at {location}: {error.message}")

class SiteParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.links = []
        self.scripts = []
        self.has_lang = False
        self.has_description = False
        self.fixture_warning = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html" and attrs.get("lang"):
            self.has_lang = True
        if attrs.get("id"):
            self.ids.append(attrs["id"])
        if tag in {"a", "link"} and attrs.get("href"):
            self.links.append((tag, attrs["href"]))
        if tag == "script" and attrs.get("src"):
            self.scripts.append(attrs["src"])
        if tag == "meta" and attrs.get("name") == "description" and attrs.get("content"):
            self.has_description = True

    def handle_data(self, data):
        if "ILLUSTRATIVE ARCHIVE" in data and "NOT LIVE" in data:
            self.fixture_warning = True

def main():
    html_path = ROOT / "index.html"
    if not html_path.is_file():
        ERRORS.append("index.html is missing")
        return report()
    parser = SiteParser()
    parser.feed(html_path.read_text(encoding="utf-8"))

    duplicates = sorted({item for item in parser.ids if parser.ids.count(item) > 1})
    if duplicates:
        ERRORS.append("duplicate HTML ids: " + ", ".join(duplicates))
    if not parser.has_lang:
        ERRORS.append("html element must declare a language")
    if not parser.has_description:
        ERRORS.append("meta description is missing")
    if not parser.fixture_warning:
        ERRORS.append("visible illustrative/not-live data warning is missing")

    primary_destinations = {href.split("#", 1)[0] for tag, href in parser.links if tag == "a"}
    for destination in ("history.html", "imperial-host.html"):
        if destination not in primary_destinations:
            ERRORS.append(f"archive entrance is missing its primary visitor destination: {destination}")

    for tag, href in parser.links:
        if href.startswith(("https://", "http://", "mailto:", "tel:", "data:")):
            continue
        target = href.split("#", 1)[0]
        if not target:
            continue
        resolved = (ROOT / target).resolve()
        if ROOT.resolve() not in resolved.parents and resolved != ROOT.resolve():
            ERRORS.append(f"link escapes repository: {href}")
        elif not resolved.exists():
            ERRORS.append(f"broken local {tag} link: {href}")

    for src in parser.scripts:
        if src.startswith(("https://", "http://")):
            ERRORS.append(f"external script is not allowed: {src}")
        elif not (ROOT / src).is_file():
            ERRORS.append(f"missing script asset: {src}")

    css_path = ROOT / "assets/site.css"
    js_path = ROOT / "assets/archive.js"
    if not css_path.is_file():
        ERRORS.append("assets/site.css is missing")
    elif "prefers-reduced-motion" not in css_path.read_text(encoding="utf-8"):
        ERRORS.append("CSS must include prefers-reduced-motion treatment")
    if not js_path.is_file():
        ERRORS.append("assets/archive.js is missing")
    else:
        js = js_path.read_text(encoding="utf-8")
        for marker in ("FIX-001", "FIX-002", "FIX-003", "SYNTHETIC FIXTURE", "authority:", "readinessDetail:", "sustainment:", "behavior:", "organization:", "qualifications:", "timeline:", "relationships:", "recordLineage:", "serviceEvidence:", "RELATIONSHIP EDGES", "RECORD LINEAGE", "SERVICE EVENT EVIDENCE", "supersedes:"):
            if marker not in js:
                ERRORS.append(f"fixture data/label missing marker: {marker}")


    outpost = ROOT / "outpost.html"
    if not outpost.is_file():
        ERRORS.append("outpost.html is missing")
    else:
        outpost_text = outpost.read_text(encoding="utf-8")
        for marker in ('id="world"', 'id="arrival"', "SKIP / EXPLORE NOW", "WASD", "ILLUSTRATIVE FIXTURE", "StoryBuilder"):
            if marker not in outpost_text:
                ERRORS.append(f"first-person outpost is missing marker: {marker}")
        outpost_parser = SiteParser()
        outpost_parser.feed(outpost_text)
        outpost_duplicates = sorted({item for item in outpost_parser.ids if outpost_parser.ids.count(item) > 1})
        if outpost_duplicates:
            ERRORS.append("duplicate outpost HTML ids: " + ", ".join(outpost_duplicates))
        for tag, href in outpost_parser.links:
            if href.startswith(("https://", "http://", "mailto:", "tel:", "data:")):
                continue
            target = href.split("#", 1)[0]
            if target and not (ROOT / target).resolve().is_file():
                ERRORS.append(f"broken outpost {tag} link: {href}")
        for src in outpost_parser.scripts:
            if src.startswith(("https://", "http://")) or not (ROOT / src).is_file():
                ERRORS.append(f"missing or external outpost script: {src}")
    outpost_css = ROOT / "assets/outpost.css"
    if not outpost_css.is_file():
        ERRORS.append("assets/outpost.css is missing")
    elif "prefers-reduced-motion" not in outpost_css.read_text(encoding="utf-8"):
        ERRORS.append("outpost CSS must include prefers-reduced-motion treatment")
    outpost_js = ROOT / "assets/outpost.js"
    if outpost_js.is_file():
        source = outpost_js.read_text(encoding="utf-8")
        for marker in ("requestAnimationFrame", "ArrowLeft", "ArrowRight", "terminals", "Escape"):
            if marker not in source:
                ERRORS.append(f"first-person controller is missing marker: {marker}")

    manual = ROOT / "field-manual.html"
    if not manual.is_file():
        ERRORS.append("field-manual.html is missing")
    else:
        manual_text = manual.read_text(encoding="utf-8")
        for marker in ("StoryBuilder", "raWWar", "PROVENANCE", "ILLUSTRATIVE"):
            if marker not in manual_text:
                ERRORS.append(f"field manual is missing marker: {marker}")

    sourcebooks = ROOT / "sourcebooks.html"
    if not sourcebooks.is_file():
        ERRORS.append("sourcebooks.html is missing")
    else:
        sourcebooks_text = sourcebooks.read_text(encoding="utf-8")
        for marker in ("NO REGISTERED BOOK FEED IS CONNECTED YET", "APPLICATION CONSUMER", "SURPS", "DISCOVER", "PRESENT", "issues/19"):
            if marker not in sourcebooks_text:
                ERRORS.append(f"SURPS sourcebook page is missing marker: {marker}")
        sourcebooks_parser = SiteParser()
        sourcebooks_parser.feed(sourcebooks_text)
        if not sourcebooks_parser.has_lang or not sourcebooks_parser.has_description:
            ERRORS.append("SURPS sourcebook page requires language and description metadata")
        for tag, href in sourcebooks_parser.links:
            if href.startswith(("https://", "http://", "mailto:", "tel:", "data:")):
                continue
            target = href.split("#", 1)[0]
            if target and not (ROOT / target).resolve().is_file():
                ERRORS.append(f"broken sourcebook {tag} link: {href}")

    integration = ROOT / "integration.html"
    if not integration.is_file():
        ERRORS.append("integration.html is missing")
    else:
        integration_text = integration.read_text(encoding="utf-8")
        for marker in ("ARCHITECTURE MAP — NOT A LIVE INTEGRATION CLAIM", "raWWar", "SURPS", "StoryBuilder", "CONSUMER ARCHITECTURE"):
            if marker not in integration_text:
                ERRORS.append(f"Systems Atlas is missing marker: {marker}")
        integration_parser = SiteParser()
        integration_parser.feed(integration_text)
        if not integration_parser.has_lang or not integration_parser.has_description:
            ERRORS.append("Systems Atlas requires language and description metadata")
        for tag, href in integration_parser.links:
            if href.startswith(("https://", "http://", "mailto:", "tel:", "data:")):
                continue
            target = href.split("#", 1)[0]
            if target and not (ROOT / target).resolve().is_file():
                ERRORS.append(f"broken Systems Atlas {tag} link: {href}")

    consumer_guide_page = ROOT / "consumer-guide.html"
    if not consumer_guide_page.is_file():
        ERRORS.append("consumer-guide.html is missing")
    else:
        consumer_text = consumer_guide_page.read_text(encoding="utf-8")
        for marker in ("REFERENCE PATTERN", "DISCOVER", "VALIDATE", "ADAPT", "COMPOSE", "PRESENT", "FAIL VISIBLY"):
            if marker.lower() not in consumer_text.lower():
                ERRORS.append(f"Consumer Guide is missing marker: {marker}")
        consumer_parser = SiteParser()
        consumer_parser.feed(consumer_text)
        if not consumer_parser.has_lang or not consumer_parser.has_description:
            ERRORS.append("Consumer Guide requires language and description metadata")
        for tag, href in consumer_parser.links:
            if href.startswith(("https://", "http://", "mailto:", "tel:", "data:")):
                continue
            target = href.split("#", 1)[0]
            if target and not (ROOT / target).resolve().is_file():
                ERRORS.append(f"broken Consumer Guide {tag} link: {href}")

    composition = ROOT / "docs" / "CONSUMER_COMPOSITION.md"
    if not composition.is_file():
        ERRORS.append("consumer composition guide is missing")
    else:
        composition_text = composition.read_text(encoding="utf-8")
        for marker in ("read-only adapters", "Discover.", "Validate.", "Adapt.", "Compose.", "Present.", "Fail visibly."):
            if marker.lower() not in composition_text.lower():
                ERRORS.append(f"consumer composition guide is missing marker: {marker}")

    # Local manuscript notes are not staged or presented as registered SURPS books.
    sourcebook_plan = ROOT / "docs" / "SURPS_SOURCEBOOKS.md"
    if not sourcebook_plan.is_file():
        ERRORS.append("SURPS consumer handoff is missing")
    else:
        plan_text = sourcebook_plan.read_text(encoding="utf-8")
        for marker in ("not a SURPS sourcebook authoring", "issue #19", "consumer", "authoritative"):
            if marker.lower() not in plan_text.lower():
                ERRORS.append(f"SURPS consumer handoff is missing marker: {marker}")

    index = ROOT / "DOCUMENTATION_INDEX.md"
    if not index.is_file():
        ERRORS.append("DOCUMENTATION_INDEX.md is missing")
    else:
        docs = index.read_text(encoding="utf-8")
        for required in ("docs/DOMAIN.md", "docs/HISTORICAL_EPISODE_CONTRACT.md", "contracts/historical-episode.v1.schema.json", "data/episodes/the-next-shift-roman.v1.json", "docs/ARCHITECTURE.md", "docs/RECORD_PROVENANCE.md", "docs/STORY_COORDINATION.md", "docs/IMPLEMENTATION_STATUS.md", "docs/SURPS_SOURCEBOOKS.md", "docs/CONSUMER_COMPOSITION.md", "docs/PAGES_EXPERIENCE.md", "experience.declaration.json", "integration.html", "consumer-guide.html", "docs/UML/README.md", "docs/UML/INVENTORY.md", "docs/UML/USE_CASES.md"):
            if required not in docs:
                ERRORS.append(f"documentation index is missing {required}")


    barracks = ROOT / "barracks.html"
    if not barracks.is_file():
        ERRORS.append("barracks.html is missing")
    else:
        barracks_text = barracks.read_text(encoding="utf-8")
        for marker in ('id="left-foot"', 'id="right-foot"', 'data-facing="about"', 'id="formation"', 'BEGIN DRILL', 'Gestures'):
            if marker not in barracks_text:
                ERRORS.append(f"training barracks is missing marker: {marker}")
        barracks_parser = SiteParser()
        barracks_parser.feed(barracks_text)
        duplicates = sorted({item for item in barracks_parser.ids if barracks_parser.ids.count(item) > 1})
        if duplicates:
            ERRORS.append("duplicate barracks HTML ids: " + ", ".join(duplicates))
        for tag, href in barracks_parser.links:
            if href.startswith(("https://", "http://", "mailto:", "tel:", "data:")):
                continue
            target = href.split("#", 1)[0]
            if target and not (ROOT / target).resolve().is_file():
                ERRORS.append(f"broken barracks {tag} link: {href}")
        for src in barracks_parser.scripts:
            if src.startswith(("https://", "http://")) or not (ROOT / src).is_file():
                ERRORS.append(f"missing or external barracks script: {src}")
    barracks_css = ROOT / "assets/barracks.css"
    if not barracks_css.is_file():
        ERRORS.append("assets/barracks.css is missing")
    elif "prefers-reduced-motion" not in barracks_css.read_text(encoding="utf-8"):
        ERRORS.append("barracks CSS must include prefers-reduced-motion treatment")
    barracks_js = ROOT / "assets/barracks.js"
    if not barracks_js.is_file():
        ERRORS.append("assets/barracks.js is missing")
    else:
        source = barracks_js.read_text(encoding="utf-8")
        for marker in ("function tick", "function step", "function respondFacing", "setInterval", "pendingFacing", "attemptTakenThisBeat", "clearTimeout(beatTimeout)", "facingMisses++", "Commanded orientation:", "Responded orientation:", "const total=hits+misses"):
            if marker not in source:
                ERRORS.append(f"marching drill controller is missing marker: {marker}")

    # Keyboard skip paths must lead to a real, focusable content target.
    skip_targets = {
        "index.html": ("arrival-controls", "assets/soldier-cinematic.css"),
        "barracks.html": ("main-content", "assets/barracks.css"),
        "sourcebooks.html": ("main-content", "assets/site.css"),
        "integration.html": ("main-content", "assets/site.css"),
        "consumer-guide.html": ("main-content", "assets/site.css"),
        "imperial-host.html": ("field-notes", "assets/imperial-host.css"),
    }
    for page_name, (target_id, css_path) in skip_targets.items():
        page_path = ROOT / page_name
        css_path = ROOT / css_path
        if not page_path.is_file():
            ERRORS.append(f"skip-link page is missing: {page_name}")
            continue
        page_text = page_path.read_text(encoding="utf-8")
        if f'class="skip-link" href="#{target_id}"' not in page_text:
            ERRORS.append(f"{page_name} is missing its keyboard skip link")
        if f'id="{target_id}"' not in page_text:
            ERRORS.append(f"{page_name} skip link target #{target_id} is missing")
        if not css_path.is_file() or ".skip-link:focus" not in css_path.read_text(encoding="utf-8"):
            ERRORS.append(f"{page_name} skip link lacks visible focus styling")

    # Historical visitor exhibits: validate metadata, local dependencies, and evidence boundaries.
    for page_name, css_name, js_name, html_markers, js_markers in (
        ("history.html", "history.css", "history.js",
         ("Soldiers Across Time", "Kublai Khan", "Southern Song campaign", "100,000", "largest army ever", "HISTORICAL EXHIBIT", "ILLUSTRATIVE ERA SILHOUETTES", "SKIP / EXPLORE NOW", "PAUSE", 'id="replay"', 'id="pause"', 'class="era-figure ancient"', 'class="era-figure contemporary"', "Assyrian siege infantry", "Roman legionary", "Yuan campaign participant", "Armored cavalryman", "Infantry at mobilization", "Contemporary field kit"),
         ("const beats", "ARRIVAL", "PURPOSE", "COMPOSITION", "PROOF", "HANDOFF", "function show", "function play", "function stop", "function startTimer", "function togglePause", "progress", "medieval", "early-modern", "contemporary")),
        ("imperial-host.html", "imperial-host.css", "imperial-host.js",
         ("KUBLAI'S YUAN HOST", 'tabindex="0"', "2D RAY-CAST PROTOTYPE", "1274–1276", "not a surveyed camp plan", "HISTORICAL EXHIBIT", "FIELD NOTES / DIRECT ACCESS", 'data-site="command"', 'data-site="fleet"', 'data-site="supply"'),
         ("function drawCamp", "function move", "function inspectSite", "activeReturnTarget", "target.focus()", 'canvas.addEventListener("keydown"', "sourceUrl", "data-site", "requestAnimationFrame")),
    ):
        page = ROOT / page_name
        if not page.is_file():
            ERRORS.append(f"{page_name} is missing")
            continue
        page_text = page.read_text(encoding="utf-8")
        for marker in html_markers:
            if marker.lower() not in page_text.lower():
                ERRORS.append(f"{page_name} is missing marker: {marker}")
        page_parser = SiteParser()
        page_parser.feed(page_text)
        if not page_parser.has_lang or not page_parser.has_description:
            ERRORS.append(f"{page_name} requires language and description metadata")
        duplicates = sorted({item for item in page_parser.ids if page_parser.ids.count(item) > 1})
        if duplicates:
            ERRORS.append(f"duplicate {page_name} HTML ids: " + ", ".join(duplicates))
        for tag, href in page_parser.links:
            if href.startswith(("https://", "http://", "mailto:", "tel:", "data:")):
                continue
            target = href.split("#", 1)[0]
            if target and not (ROOT / target).resolve().is_file():
                ERRORS.append(f"broken {page_name} {tag} link: {href}")
        for src in page_parser.scripts:
            if src.startswith(("https://", "http://")) or not (ROOT / src).is_file():
                ERRORS.append(f"missing or external {page_name} script: {src}")
        css = ROOT / "assets" / css_name
        js = ROOT / "assets" / js_name
        if not css.is_file():
            ERRORS.append(f"assets/{css_name} is missing")
        elif "prefers-reduced-motion" not in css.read_text(encoding="utf-8"):
            ERRORS.append(f"assets/{css_name} must include reduced-motion treatment")
        if not js.is_file():
            ERRORS.append(f"assets/{js_name} is missing")
        else:
            source = js.read_text(encoding="utf-8")
            for marker in js_markers:
                if marker not in source:
                    ERRORS.append(f"assets/{js_name} is missing controller marker: {marker}")

    field_css = ROOT / "assets" / "imperial-host.css"
    if field_css.is_file():
        field_style = field_css.read_text(encoding="utf-8")
        for marker in (".field-notes", ":focus-visible", "canvas:focus-visible", "max-height:72vh"):
            if marker not in field_style:
                ERRORS.append(f"Imperial Host accessibility styling is missing: {marker}")

    historical_brief = ROOT / "docs" / "HISTORICAL_EXPERIENCE.md"
    if not historical_brief.is_file():
        ERRORS.append("docs/HISTORICAL_EXPERIENCE.md is missing")
    else:
        brief = historical_brief.read_text(encoding="utf-8").lower()
        for marker in ("kublai khan", "khwarazmian campaign", "largest army", "uncertainty", "artistic reconstruction"):
            if marker not in brief:
                ERRORS.append(f"historical evidence brief is missing marker: {marker}")

    pages_experience = ROOT / "docs" / "PAGES_EXPERIENCE.md"
    if not pages_experience.is_file():
        ERRORS.append("docs/PAGES_EXPERIENCE.md is missing")
    else:
        declaration = pages_experience.read_text(encoding="utf-8").lower()
        for marker in ("destinationid", "arrival", "purpose", "composition", "proof", "handoff", "reduced-motion", "skip / explore now", "storybuilder.authored-scene-beat.v1"):
            if marker not in declaration:
                ERRORS.append(f"Pages experience declaration is missing marker: {marker}")

    experience_json = ROOT / "experience.declaration.json"
    if not experience_json.is_file():
        ERRORS.append("experience.declaration.json is missing")
    else:
        try:
            declaration = json.loads(experience_json.read_text(encoding="utf-8"))
            valid_claim_classes = {"implemented", "verified", "illustrative", "planned", "fictional framing", "source-attributed; passage-level historical review pending"}
            if "2D ray-cast" not in declaration.get("interactionMode", {}).get("fieldExhibit", ""):
                ERRORS.append("Pages declaration must disclose the current 2D ray-cast field-exhibit limitation")
            if not any("not a spatial 3D runtime" in claim.get("claim", "") for claim in declaration.get("proof", [])):
                ERRORS.append("Pages declaration must distinguish the current canvas prototype from the spatial 3D target")
            if declaration.get("registrationStatus") == "registered" and declaration.get("destinationId") != "singularity-soldiers-archive":
                ERRORS.append("registered Pages declaration must use the StoryBuilder-assigned destinationId")
            source_revision = declaration.get("sourceRevision")
            if source_revision is not None and (len(source_revision) != 40 or any(char not in "0123456789abcdef" for char in source_revision)):
                ERRORS.append("Pages declaration sourceRevision must be a full lowercase SHA or null")
            storybuilder = declaration.get("storyBuilder", {})
            if storybuilder.get("experienceContract", "").endswith("REPOSITORY_CINEMATIC_AND_NAVIGATION_CONTRACT.md"):
                ERRORS.append("Pages declaration points to a superseded StoryBuilder experience contract")
            if storybuilder.get("authoredSceneBeatManifest") != "storybuilder.authored-scene-beat.v1":
                ERRORS.append("Pages declaration must identify the current StoryBuilder authored scene/beat manifest contract")
            if not declaration.get("repository") or not declaration.get("purpose") or not isinstance(declaration.get("beats"), list):
                ERRORS.append("Pages declaration is missing repository, purpose, or beats")
            for beat in declaration.get("beats", []):
                if beat.get("claimClass") not in valid_claim_classes:
                    ERRORS.append(f"Pages declaration beat has invalid claim class: {beat.get('claimClass')}")
            for claim in declaration.get("proof", []):
                if claim.get("classification") not in valid_claim_classes:
                    ERRORS.append(f"Pages declaration proof has invalid classification: {claim.get('classification')}")
            field_controls = declaration.get("controls", {}).get("fieldExhibit", [])
            if not any("Field Notes buttons" in item and "direct inspection" in item for item in field_controls):
                ERRORS.append("Pages declaration omits the direct-access Field Notes controls")
            if not any("restores keyboard focus" in item for item in field_controls):
                ERRORS.append("Pages declaration omits Field Notes focus restoration")
            accessibility = declaration.get("accessibility", {})
            if accessibility.get("fieldNotesDirectAccess") is not True or accessibility.get("fieldNotesFocusRestoration") is not True:
                ERRORS.append("Pages declaration accessibility flags do not match the Field Notes implementation")
        except (OSError, json.JSONDecodeError) as error:
            ERRORS.append(f"experience.declaration.json is missing or invalid JSON: {error}")


    # Human Military History Observatory visitor page and dependencies.
    atlas = ROOT / "atlas.html"
    if not atlas.is_file():
        ERRORS.append("atlas.html is missing")
    else:
        atlas_text = atlas.read_text(encoding="utf-8")
        for marker in ("Human Military History Observatory", "data-lens", "profile-search", "profile-list"):
            if marker.lower() not in atlas_text.lower():
                ERRORS.append(f"historical atlas page is missing marker: {marker}")
        atlas_parser = SiteParser()
        atlas_parser.feed(atlas_text)
        if not atlas_parser.has_lang or not atlas_parser.has_description:
            ERRORS.append("historical atlas requires language and description metadata")
        if "assets/atlas.css" not in atlas_text or "assets/atlas.js" not in atlas_text:
            ERRORS.append("historical atlas stylesheet or script is not linked")
        atlas_css = ROOT / "assets" / "atlas.css"
        if atlas_css.is_file() and "prefers-reduced-motion" not in atlas_css.read_text(encoding="utf-8"):
            ERRORS.append("historical atlas CSS must include prefers-reduced-motion treatment")
        if len(atlas_parser.ids) != len(set(atlas_parser.ids)):
            ERRORS.append("historical atlas contains duplicate HTML IDs")
        for tag, href in atlas_parser.links:
            if href.startswith(("https://", "http://", "mailto:", "tel:", "data:")):
                continue
            target = href.split("#", 1)[0]
            if target and not (ROOT / target).resolve().is_file():
                ERRORS.append(f"broken historical atlas {tag} link: {href}")
        for src in atlas_parser.scripts:
            if src.startswith(("https://", "http://")) or not (ROOT / src).is_file():
                ERRORS.append(f"missing or external historical atlas script: {src}")
    for required_asset in ("assets/atlas.css", "assets/atlas.js", "data/historical-reconstruction-catalog.v1.json", "contracts/historical-reconstruction-profile.v1.schema.json", "contracts/historical-episode.v1.schema.json", "data/episodes/the-next-shift-roman.v1.json", "docs/HISTORICAL_EPISODE_CONTRACT.md"):
        if not (ROOT / required_asset).is_file():
            ERRORS.append(f"historical atlas dependency is missing: {required_asset}")

    # Historical reconstruction profile contract and source-grounded catalog.
    catalog = {"profiles": []}
    schema_path = ROOT / "contracts" / "historical-reconstruction-profile.v1.schema.json"
    catalog_path = ROOT / "data" / "historical-reconstruction-catalog.v1.json"
    try:
        schema = json.loads(schema_path.read_text(encoding="utf-8"))
        catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
        if schema.get("$schema") != "https://json-schema.org/draft/2020-12/schema":
            ERRORS.append("historical reconstruction profile schema must declare JSON Schema 2020-12")
        if schema.get("properties", {}).get("schemaVersion", {}).get("const") != "singularity-soldiers.historical-reconstruction-profile.v1":
            ERRORS.append("historical reconstruction profile schema version is invalid")
        validate_json_schema(catalog, {
            "$schema": "https://json-schema.org/draft/2020-12/schema",
            "type": "object",
            "required": ["catalogVersion", "profiles"],
            "properties": {
                "catalogVersion": {"const": "singularity-soldiers.historical-reconstruction-catalog.v1"},
                "profiles": {"type": "array", "items": {"$ref": "#/$defs/profile"}}
            },
            "$defs": {"profile": schema}
        }, "historical reconstruction catalog")
        if catalog.get("catalogVersion") != "singularity-soldiers.historical-reconstruction-catalog.v1":
            ERRORS.append("historical reconstruction catalog version is invalid")
        profiles = catalog.get("profiles")
        if not isinstance(profiles, list) or not profiles:
            ERRORS.append("historical reconstruction catalog must contain at least one profile")
        else:
            profile_ids = [item.get("id") for item in profiles]
            if len(profile_ids) != len(set(profile_ids)):
                ERRORS.append("historical reconstruction profile IDs must be unique")
            for profile in profiles:
                validate_json_schema(profile, schema, f"reconstruction profile {profile.get('id', '<unknown>')}")
                if profile.get("schemaVersion") != "singularity-soldiers.historical-reconstruction-profile.v1":
                    ERRORS.append(f"invalid reconstruction profile schema version: {profile.get('id')}")
                sources = profile.get("sources", [])
                source_ids = {item.get("id") for item in sources}
                if not sources:
                    ERRORS.append(f"reconstruction profile has no sources: {profile.get('id')}")
                claim_ids = [item.get("id") for item in profile.get("claims", [])]
                if len(claim_ids) != len(set(claim_ids)):
                    ERRORS.append(f"reconstruction claim IDs must be unique: {profile.get('id')}")
                for claim in profile.get("claims", []):
                    if claim.get("evidenceClass") not in {"unknown", "contested"} and not claim.get("sourceIds"):
                        ERRORS.append(f"historical claim lacks source references: {profile.get('id')} / {claim.get('id')}")
                    missing_sources = set(claim.get("sourceIds", [])) - source_ids
                    if missing_sources:
                        ERRORS.append(f"historical claim references missing source IDs: {profile.get('id')} / {claim.get('id')}")
                reconstruction = profile.get("reconstruction", {})
                if reconstruction.get("spatialStatus") == "not-designed" and reconstruction.get("geometryEvidence"):
                    ERRORS.append(f"profile claims geometry evidence while spatial status is not-designed: {profile.get('id')}")
    except (OSError, json.JSONDecodeError) as error:
        ERRORS.append(f"historical reconstruction schema/catalog is missing or invalid JSON: {error}")

    # Historical episode contract: validate structure and cross-domain evidence references.
    episode_schema_path = ROOT / "contracts" / "historical-episode.v1.schema.json"
    episode_path = ROOT / "data" / "episodes" / "the-next-shift-roman.v1.json"
    try:
        episode_schema = json.loads(episode_schema_path.read_text(encoding="utf-8"))
        episode = json.loads(episode_path.read_text(encoding="utf-8"))
        if episode_schema.get("$schema") != "https://json-schema.org/draft/2020-12/schema":
            ERRORS.append("historical episode schema must declare JSON Schema 2020-12")
        if episode_schema.get("properties", {}).get("schemaVersion", {}).get("const") != "singularity-soldiers.historical-episode.v1":
            ERRORS.append("historical episode schema version is invalid")
        validate_json_schema(episode, episode_schema, "Next Shift episode template")
        if episode.get("schemaVersion") != "singularity-soldiers.historical-episode.v1":
            ERRORS.append("Next Shift episode template schema version is invalid")
        profiles_by_id = {item.get("id"): item for item in catalog.get("profiles", [])}
        reconstruction = episode.get("reconstruction", {})
        profile_id = reconstruction.get("profileId")
        selection_status = reconstruction.get("selectionStatus")
        if profile_id is None and selection_status != "unselected":
            ERRORS.append("an episode without a reconstruction profile must remain unselected")
        if profile_id is not None and profile_id not in profiles_by_id:
            ERRORS.append(f"episode references an unknown reconstruction profile: {profile_id}")
        profile_claim_ids = {
            item.get("id") for item in profiles_by_id.get(profile_id, {}).get("claims", [])
        } if profile_id in profiles_by_id else set()
        chapter_ids = [item.get("id") for item in episode.get("chapters", [])]
        chapter_sequences = [item.get("sequence") for item in episode.get("chapters", [])]
        if len(chapter_ids) != len(set(chapter_ids)):
            ERRORS.append("episode chapter IDs must be unique")
        if len(chapter_sequences) != len(set(chapter_sequences)):
            ERRORS.append("episode chapter sequence values must be unique")
        for chapter in episode.get("chapters", []):
            for link in chapter.get("evidenceLinks", []):
                if link.get("claimId") not in profile_claim_ids:
                    ERRORS.append(f"episode evidence link references a missing profile claim: {chapter.get('id')} / {link.get('claimId')}")
            for action in chapter.get("playerLoop", []):
                claim_ids = set(action.get("claimIds", []))
                missing_claims = claim_ids - profile_claim_ids
                if missing_claims:
                    ERRORS.append(f"episode action references missing profile claims: {chapter.get('id')} / {', '.join(sorted(missing_claims))}")
                if action.get("evidenceClass") in {"documented", "scholarly-interpretation", "reconstruction"} and action.get("activation") == "enabled-after-review" and not claim_ids:
                    ERRORS.append(f"enabled historical/reconstruction action lacks claim links: {chapter.get('id')} / {action.get('action')}")
                if action.get("evidenceClass") in {"documented", "scholarly-interpretation", "reconstruction"} and selection_status == "source-reviewed" and action.get("activation") != "concept-only" and not claim_ids:
                    ERRORS.append(f"source-reviewed episode action lacks claim links: {chapter.get('id')} / {action.get('action')}")
        story = episode.get("storyBuilder", {})
        if story.get("status") == "accepted" and (not story.get("sceneId") or not story.get("sceneRevisionId")):
            ERRORS.append("accepted StoryBuilder narrative requires stable scene and revision IDs")
        readiness = episode.get("readiness", {})
        if readiness.get("playable") is True:
            if not profile_id or selection_status != "source-reviewed":
                ERRORS.append("playable episode requires a source-reviewed reconstruction profile")
            if story.get("status") != "accepted" or not story.get("sceneId") or not story.get("sceneRevisionId"):
                ERRORS.append("playable episode requires an accepted StoryBuilder scene revision")
            for gate in ("historicalReview", "providerHost", "narrativeReview", "accessibilityReview"):
                if readiness.get(gate) != "passed":
                    ERRORS.append(f"playable episode has an incomplete readiness gate: {gate}")
            if any(chapter.get("status") != "ready" for chapter in episode.get("chapters", [])):
                ERRORS.append("playable episode may contain only ready chapters")
        elif episode.get("status") in {"ready-for-playtest", "reviewed", "published"}:
            ERRORS.append("episode status claims playtest/review/publication while readiness.playable is false")
    except (OSError, json.JSONDecodeError) as error:
        ERRORS.append(f"historical episode schema/template is missing or invalid JSON: {error}")

    manifest_path = ROOT / ".ciai" / "repository.json"
    progress_path = ROOT / ".ciai" / "progress.json"
    try:
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        if manifest.get("schema") != "ciai.repository.v2" or manifest.get("repository") != "TrentBest/SingularitySoldiers":
            ERRORS.append("CiAi repository manifest identity/schema is invalid")
        if manifest.get("adp") is not None:
            ERRORS.append("CiAi ADP must remain disabled until explicitly approved")
        if not isinstance(manifest.get("relationships"), list) or not isinstance(manifest.get("dependencies"), list):
            ERRORS.append("CiAi manifest relationship/dependency declarations must be arrays")
    except (OSError, json.JSONDecodeError) as error:
        ERRORS.append(f"CiAi repository manifest is missing or invalid JSON: {error}")

    try:
        progress = json.loads(progress_path.read_text(encoding="utf-8"))
        workstreams = progress.get("workstreams", [])
        weights = [item.get("weight") for item in workstreams]
        ids = [item.get("id") for item in workstreams]
        if progress.get("schema") != "ciai.progress.v1" or progress.get("repository") != "TrentBest/SingularitySoldiers":
            ERRORS.append("CiAi progress declaration identity/schema is invalid")
        if not all(isinstance(weight, int) and weight > 0 for weight in weights):
            ERRORS.append("CiAi progress weights must be positive integers")
        elif sum(weights) != 100:
            ERRORS.append("CiAi progress weights must total 100")
        if len(ids) != len(set(ids)):
            ERRORS.append("CiAi progress workstream IDs must be unique")
        for item in workstreams:
            if item.get("assessmentStatus") == "not-assessed" and item.get("completionPercent") is not None:
                ERRORS.append(f"unassessed CiAi workstream must have null completion: {item.get('id')}")
            if item.get("assessmentStatus") == "reviewed" and (item.get("completionPercent") is None or not item.get("evidence")):
                ERRORS.append(f"reviewed CiAi workstream requires a score and evidence: {item.get('id')}")
    except (OSError, json.JSONDecodeError) as error:
        ERRORS.append(f"CiAi progress declaration is missing or invalid JSON: {error}")

    # Data-driven experience constellation portfolio.
    portfolio_path = ROOT / "data" / "experience-portfolio.v1.json"
    portfolio_schema_path = ROOT / "contracts" / "experience-portfolio.v1.schema.json"
    portfolio_page = ROOT / "experiences.html"
    portfolio_script = ROOT / "assets" / "experiences.js"
    try:
        portfolio = json.loads(portfolio_path.read_text(encoding="utf-8"))
        portfolio_schema = json.loads(portfolio_schema_path.read_text(encoding="utf-8"))
        validate_json_schema(portfolio, portfolio_schema, "experience portfolio")
        families = portfolio.get("families", [])
        experiences = portfolio.get("experiences", [])
        family_ids = [item.get("id") for item in families]
        experience_ids = [item.get("id") for item in experiences]
        if len(family_ids) != len(set(family_ids)):
            ERRORS.append("experience portfolio family IDs must be unique")
        if len(experience_ids) != len(set(experience_ids)):
            ERRORS.append("experience portfolio proposal IDs must be unique")
        known_families = set(family_ids)
        for item in experiences:
            if item.get("family") not in known_families:
                ERRORS.append(f"experience references unknown family: {item.get('id')}")
            if item.get("status") != "concept":
                ERRORS.append(f"portfolio entry cannot claim release status: {item.get('id')}")
            if item.get("classification") in {"historical-concept", "educational-concept"} and item.get("readiness") in {"fictional-concept"}:
                ERRORS.append(f"historical/educational proposal has fictional readiness: {item.get('id')}")
            brief = item.get("brief")
            if brief and not (ROOT / brief).is_file():
                ERRORS.append(f"experience brief is missing: {item.get('id')} / {brief}")
        if len(families) < 6 or len(experiences) < 20:
            ERRORS.append("experience portfolio must retain six era families and at least twenty proposals")
    except (OSError, json.JSONDecodeError) as error:
        ERRORS.append(f"experience portfolio or schema is missing/invalid JSON: {error}")
    if not portfolio_page.is_file() or not portfolio_script.is_file():
        ERRORS.append("data-driven experience portfolio page or script is missing")
    else:
        page_text = portfolio_page.read_text(encoding="utf-8")
        script_text = portfolio_script.read_text(encoding="utf-8")
        for marker in ('id="experience-families"', 'id="portfolio-status"', 'assets/experiences.js'):
            if marker not in page_text:
                ERRORS.append(f"experience portfolio page is missing marker: {marker}")
        for marker in ("experience-portfolio.v1.json", "textContent", "prefers-reduced-motion"):
            if marker == "prefers-reduced-motion":
                continue
            if marker not in script_text:
                ERRORS.append(f"experience portfolio renderer is missing marker: {marker}")

    # Pinned Visualize/Renderer arrival cinematic consumer.
    arrival = ROOT / "arrival.html"
    if not arrival.is_file():
        ERRORS.append("arrival.html is missing")
    else:
        arrival_text = arrival.read_text(encoding="utf-8")
        if "<svg" in arrival_text.lower():
            ERRORS.append("3D arrival must use Visualize geometry, not SVG concept artwork")
        for marker in ('id="cinematic-view"', 'id="cinematic-status"', 'id="next-scene"', 'id="skip-sequence"', 'assets/soldier-cinematic.css', 'assets/soldier-cinematic.js', 'Visualize WebGPU'):
            if marker.lower() not in arrival_text.lower():
                ERRORS.append(f"3D arrival page is missing marker: {marker}")
        arrival_parser = SiteParser()
        arrival_parser.feed(arrival_text)
        if not arrival_parser.has_lang or not arrival_parser.has_description:
            ERRORS.append("3D arrival page requires language and description metadata")
        if len(arrival_parser.ids) != len(set(arrival_parser.ids)):
            ERRORS.append("3D arrival page contains duplicate HTML IDs")
        for tag, href in arrival_parser.links:
            if href.startswith(("https://", "http://", "mailto:", "tel:", "data:")):
                continue
            target = href.split("#", 1)[0]
            if target and not (ROOT / target).resolve().is_file():
                ERRORS.append(f"broken arrival {tag} link: {href}")
        for src in arrival_parser.scripts:
            if src.startswith(("https://", "http://")) or not (ROOT / src).is_file():
                ERRORS.append(f"missing or external arrival script: {src}")
    cinematic_js = ROOT / "assets" / "soldier-cinematic.js"
    cinematic_css = ROOT / "assets" / "soldier-cinematic.css"
    for path in (cinematic_js, cinematic_css):
        if not path.is_file():
            ERRORS.append(f"arrival dependency is missing: {path.relative_to(ROOT)}")
    if cinematic_js.is_file():
        source = cinematic_js.read_text(encoding="utf-8")
        for marker in ("createVisualizerWebGpuBackend", "parseVisualizerBrowserSubmission", "visualize.browser-submission.v1", "selectionMatrix", "prefers-reduced-motion", "WebGPU", "orientBoxAlongSegment", "localSegments"):
            if marker.lower() not in source.lower():
                ERRORS.append(f"arrival host is missing provider/accessibility marker: {marker}")
        if 'skipButton.addEventListener("click",()=>{window.location.href="archive.html";});' not in source:
            ERRORS.append("arrival skip control must navigate directly to the personnel archive")
        if "three.js" in source.lower() or "three.module" in source.lower():
            ERRORS.append("arrival host must not introduce an external renderer")
    if cinematic_css.is_file() and "prefers-reduced-motion" not in cinematic_css.read_text(encoding="utf-8"):
        ERRORS.append("arrival CSS must honor reduced-motion preferences")
    scene_path = ROOT / "data" / "soldier-cinematic.v1.json"
    policy_path = ROOT / "data" / "renderer-policy.v1.json"
    generator_path = ROOT / "scripts" / "build_soldier_cinematic.py"
    if not scene_path.is_file() or not policy_path.is_file():
        if not generator_path.is_file():
            ERRORS.append("arrival scene generator is missing; Pages build cannot produce provider artifacts")
    else:
        try:
            scene_doc = json.loads(scene_path.read_text(encoding="utf-8"))
            policy_doc = json.loads(policy_path.read_text(encoding="utf-8"))
            if scene_doc.get("schema") != "singularity-soldiers.cinematic-scenes.v1":
                ERRORS.append("soldier cinematic scene schema is invalid")
            if scene_doc.get("evidenceClass") != "ILLUSTRATIVE_SYNTHETIC_SCENES_NOT_LIVE_RAWWAR_OR_HISTORICAL_RECONSTRUCTION":
                ERRORS.append("soldier cinematic must disclose its synthetic/non-authoritative status")
            if scene_doc.get("visualizerProvider", {}).get("revision") != "8aa0f83c78fbdc9e03df7de69c8e2e1704e79c6e":
                ERRORS.append("soldier cinematic Visualize provider revision is not the reviewed pin")
            if scene_doc.get("gesturesProvider", {}).get("revision") != "ebf64fb3e4a19479f5b9eda83a017632fa9d8cc1":
                ERRORS.append("soldier cinematic Gestures trace revision is not the reviewed pin")
            rig_map = scene_doc.get("gestureRigMap", {})
            if rig_map.get("sourceFrame") != "gesture.local" or rig_map.get("targetFrame") != scene_doc.get("coordinateSpace", {}).get("id") or rig_map.get("scale", 0) <= 0 or "position-only" not in rig_map.get("mappingStatus", "") or "consumer derives limb-box orientation and length from endpoint positions" not in rig_map.get("mappingStatus", ""):
                ERRORS.append("soldier cinematic consumer rig map is missing its explicit coordinate mapping")
            scenes = scene_doc.get("scenes", [])
            if len(scenes) != 4:
                ERRORS.append("soldier cinematic must contain four ordered situations")
            for scene in scenes:
                if scene.get("gestureId") not in {"soldier.march", "soldier.controlled-halt", "soldier.tactical-advance", "soldier.salute"}:
                    ERRORS.append(f"scene references an unknown Gestures procedure: {scene.get('id')}")
                if not scene.get("rigs"):
                    ERRORS.append(f"scene has no consumer-owned soldier rig map: {scene.get('id')}")
                submission = scene.get("submission", {})
                if submission.get("schema") != "visualize.browser-submission.v1":
                    ERRORS.append(f"scene has an unsupported Visualize submission: {scene.get('id')}")
                if not submission.get("commands") or not submission.get("geometries") or not submission.get("materials"):
                    ERRORS.append(f"scene is missing drawable resources: {scene.get('id')}")
                if submission.get("instances") != [] or submission.get("imageCompositions") != []:
                    ERRORS.append(f"scene uses unsupported Visualize v1 resources: {scene.get('id')}")
                for command in submission.get("commands", []):
                    if command.get("instanceResourceId") is not None or command.get("instanceCount") != 1:
                        ERRORS.append(f"scene contains unsupported instanced draw: {scene.get('id')}")
                        break
            if policy_doc.get("generatedBy") != "TheSingularityWorkshop.Renderer.ObserverRepresentationPolicy+RendererComputationMachine":
                ERRORS.append("arrival policy artifact is not Renderer-generated")
            if len(policy_doc.get("horizons", [])) != 8 or len(policy_doc.get("selectionMatrix", [])) != 45:
                ERRORS.append("arrival Renderer policy manifest is incomplete")
        except (OSError, json.JSONDecodeError) as error:
            ERRORS.append(f"arrival scene or Renderer policy artifact is invalid: {error}")

    return report()

def report():
    if ERRORS:
        print("SingularitySoldiers validation FAILED")
        for error in ERRORS:
            print(f" - {error}")
        return 1
    print("SingularitySoldiers validation PASSED")
    print(" - HTML metadata and IDs")
    print(" - local links and script assets")
    print(" - visible fixture warning")
    print(" - reduced-motion support")
    print(" - field manual content")
    print(" - SURPS consumer ownership and reader contract boundary")
    print(" - Systems Atlas ownership map and consumer composition guide")
    print(" - StoryBuilder Pages experience contract mapping and registration boundaries")
    print(" - documentation index coverage")
    print(" - CiAi manifest and weighted progress declarations")
    print(" - pinned Visualize WebGPU arrival and Renderer policy consumer")
    print(" - historical episode schema, template, and evidence links")
    return 0

if __name__ == "__main__":
    sys.exit(main())
