"""Build the website from content/ into dist/.

    python build.py            # build
    python build.py --serve    # build and serve on http://localhost:8800

Text in the YAML files can be a plain string (same in both languages) or a pair
{en: ..., es: ...}. Markdown pages are index.md (English) and index.es.md
(Spanish, optional: falls back to English).
"""

from __future__ import annotations

import argparse
import http.server
import re
import shutil
import socketserver
from datetime import date
from pathlib import Path

import yaml
from jinja2 import Environment, FileSystemLoader, select_autoescape
from markdown_it import MarkdownIt

ROOT = Path(__file__).parent
CONTENT = ROOT / "content"
DIST = ROOT / "dist"
LANGS = ["en", "es"]
DEFAULT = "en"

md = MarkdownIt("commonmark", {"html": True, "typographer": True}).enable(["table", "strikethrough"])


def load_yaml(name: str):
    return yaml.safe_load((CONTENT / name).read_text(encoding="utf-8"))


def tr(value, lang: str):
    """Pick the language of a text that may be a string or an {en, es} pair."""
    if isinstance(value, dict) and DEFAULT in value:
        return value.get(lang) or value[DEFAULT]
    return value


def inline_md(text: str) -> str:
    return md.renderInline(text or "")


def read_page(folder: Path, lang: str) -> dict:
    """Read index.<lang>.md (or index.md) with its YAML front matter."""
    path = folder / ("index.md" if lang == DEFAULT else f"index.{lang}.md")
    if not path.exists():
        path = folder / "index.md"
    raw = path.read_text(encoding="utf-8")
    meta, body = {}, raw
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", raw, flags=re.S)
    if m:
        meta, body = yaml.safe_load(m.group(1)) or {}, m.group(2)
    meta["html"] = md.render(body)
    meta["slug"] = folder.name
    return meta


def collection(name: str, lang: str) -> list[dict]:
    items = [read_page(f, lang) for f in sorted((CONTENT / name).iterdir())
             if f.is_dir() and not f.name.startswith("_")]
    if name == "news":
        items.sort(key=lambda p: str(p.get("date")), reverse=True)
    else:
        items.sort(key=lambda p: p.get("order", 99))
    return items


def build() -> None:
    if DIST.exists():
        shutil.rmtree(DIST)
    shutil.copytree(ROOT / "static", DIST)
    (DIST / ".nojekyll").write_text("")

    profile = load_yaml("profile.yaml")
    ui = load_yaml("ui.yaml")
    pubs = load_yaml("publications.yaml")
    cv = load_yaml("cv.yaml")

    env = Environment(loader=FileSystemLoader(ROOT / "templates"),
                      autoescape=select_autoescape(["html"]))
    env.filters["md"] = inline_md
    env.filters["mdblock"] = lambda text: md.render(text or "")

    for lang in LANGS:
        prefix = "" if lang == DEFAULT else f"/{lang}"
        other = "es" if lang == "en" else "en"
        env.globals.update(
            lang=lang, other=other, prefix=prefix,
            t=lambda key, _l=lang: tr(ui[key], _l) if key in ui else key,
            tr=lambda v, _l=lang: tr(v, _l),
            profile=profile, year=date.today().year,
            has_about=(CONTENT / "about" / "index.md").exists(),
        )
        research = collection("research", lang)
        projects = collection("projects", lang)
        news = collection("news", lang)

        def render(template: str, path: str, **ctx) -> None:
            out = DIST / prefix.lstrip("/") / path / "index.html"
            out.parent.mkdir(parents=True, exist_ok=True)
            # path of this page in the other language, for the switch button
            alt = ("" if other == DEFAULT else f"/{other}") + (f"/{path}/" if path else "/")
            here = prefix + (f"/{path}/" if path else "/")
            out.write_text(env.get_template(template).render(path=path, here=here, alt=alt, **ctx),
                           encoding="utf-8")

        featured = [p for p in pubs if p.get("featured")]
        render("home.html", "", research=research, news=news[:4], featured=featured)
        render("research_index.html", "research", items=research)
        for item in research:
            render("page.html", f"research/{item['slug']}", page=item, section="research")
        render("projects.html", "projects", items=projects)
        render("publications.html", "publications", pubs=pubs)
        render("news_index.html", "news", items=news)
        for item in news:
            render("page.html", f"news/{item['slug']}", page=item, section="news")
        render("page.html", "demo", page=read_page(CONTENT / "demo", lang), section="demo")
        if (CONTENT / "about" / "index.md").exists():
            render("about.html", "about", page=read_page(CONTENT / "about", lang), section="about")
        render("cv.html", "cv", cv=cv)
        if lang == DEFAULT:
            (DIST / "404.html").write_text(env.get_template("404.html").render(path="404", here="/", alt="/es/"),
                                           encoding="utf-8")
    print(f"built → {DIST}")


def serve(port: int = 8800) -> None:
    handler = lambda *a, **k: http.server.SimpleHTTPRequestHandler(*a, directory=str(DIST), **k)
    with socketserver.TCPServer(("127.0.0.1", port), handler) as httpd:
        print(f"http://localhost:{port}")
        httpd.serve_forever()


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--serve", action="store_true")
    args = ap.parse_args()
    build()
    if args.serve:
        serve()
