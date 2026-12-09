#!/usr/bin/env python3
"""Stage the complete visitor-facing SingularitySoldiers experience for GitHub Pages."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
PUBLIC_PAGES = (
    "index.html",
    "outpost.html",
    "barracks.html",
    "field-manual.html",
    "sourcebooks.html",
    "soldier-sourcebook.html",
)

def main():
    missing = [name for name in PUBLIC_PAGES if not (ROOT / name).is_file()]
    if missing:
        raise SystemExit("Cannot stage Pages; missing visitor page(s): " + ", ".join(missing))
    assets = ROOT / "assets"
    if not assets.is_dir():
        raise SystemExit("Cannot stage Pages; assets/ is missing")

    if SITE.exists():
        shutil.rmtree(SITE)
    SITE.mkdir(parents=True)
    for name in PUBLIC_PAGES:
        shutil.copy2(ROOT / name, SITE / name)
    shutil.copytree(assets, SITE / "assets")
    docs = SITE / "docs"
    (docs / "sourcebooks").mkdir(parents=True)
    shutil.copy2(ROOT / "docs" / "SURPS_SOURCEBOOKS.md", docs / "SURPS_SOURCEBOOKS.md")
    shutil.copy2(ROOT / "docs" / "sourcebooks" / "THE_SOLDIER.md", docs / "sourcebooks" / "THE_SOLDIER.md")
    (SITE / ".nojekyll").write_text("", encoding="utf-8")

    staged = sorted(path.name for path in SITE.iterdir())
    print(f"Staged {len(PUBLIC_PAGES)} visitor pages and shared assets at {SITE}")
    for name in PUBLIC_PAGES:
        print(f" - {name}")
    print(f" - assets/ ({sum(1 for path in (SITE / 'assets').rglob('*') if path.is_file())} files)")
    print(" - .nojekyll")

if __name__ == "__main__":
    main()
