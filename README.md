# herrickfung.github.io

Personal site, built with Jekyll. Started from [al-folio](https://github.com/alshedivat/al-folio) (MIT, see `LICENSE`).

Run it at http://127.0.0.1:4000:

```sh
bundle install
bundle exec jekyll serve --port 4000
```

Pushing to `main` deploys the site (`.github/workflows/deploy.yml`).

| To change | Edit |
| --- | --- |
| Tagline, About me text | `_pages/about.md` |
| Research areas | `_includes/research/areas.liquid` |
| Cat to dog slider | `_includes/research/morph.liquid` |
| Papers | `_bibliography/papers.bib` |
| How a paper is drawn | `_layouts/bib.liquid` |
| Contact links | `_includes/social.liquid` |
| Colors and font | `_sass/_themes.scss` |
| Home page layout | `_layouts/about.liquid`, `_sass/_home.scss` |

The home page picks at most five papers by itself: first-author, then co-first (`Fung*`), newest year first.
