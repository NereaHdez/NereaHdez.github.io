# nereahdez.github.io

Personal website of Nerea Hernández Carpintero - <https://nereahdez.github.io>.

All the content is in `content/` (YAML and Markdown, English and Spanish). Every push to `main`
rebuilds the site with `build.py` and publishes it with GitHub Pages.

```sh
pip install -r requirements.txt
python build.py           # site → dist/
python build.py --serve   # and preview it at http://localhost:8800
```

Where things go:

| What | Where |
|---|---|
| Name, bio, links, highlights | `content/profile.yaml` |
| Interface labels | `content/ui.yaml` |
| Publications | `content/publications.yaml` |
| CV page | `content/cv.yaml` + PDF in `static/files/` |
| Research topics | `content/research/<topic>/index.md` (+ `index.es.md`) |
| Side projects | `content/projects/<project>/index.md` (+ `index.es.md`) |
| News | `content/news/<yyyy-mm-dd-title>/index.md` (+ `index.es.md`) |
| Demo page | `content/demo/` |

The tissue on the home page is drawn by code (`static/js/tissue.js`); it is not a real slide.
