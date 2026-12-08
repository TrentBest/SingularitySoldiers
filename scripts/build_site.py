#!/usr/bin/env python3
"""Stage only the public archive and its documentation for GitHub Pages."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"

def main():
    if SITE.exists():
        shutil.rmtree(SITE)
    SITE.mkdir(parents=True)
    shutil.copy2(ROOT / "index.html", SITE / "index.html")
    shutil.copy2(ROOT / "DOCUMENTATION_INDEX.md", SITE / "DOCUMENTATION_INDEX.md")
    shutil.copytree(ROOT / "assets", SITE / "assets")
    shutil.copytree(ROOT / "docs", SITE / "docs")
    (SITE / ".nojekyll").write_text("", encoding="utf-8")
    print(f"Staged static archive at {SITE}")

if __name__ == "__main__":
    main()
