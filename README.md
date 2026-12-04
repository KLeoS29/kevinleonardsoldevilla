# Kevin Leonard D. Soldevilla — Portfolio

A static Gatsby portfolio for GitHub Pages or another static host.

## Deployment

The portfolio is published at
[https://kleos29.github.io/kevinleonardsoldevilla/](https://kleos29.github.io/kevinleonardsoldevilla/).
GitHub Actions builds the site and deploys only the generated `public/` files after pushes to
`main`. The same workflow can be started manually with `workflow_dispatch`.

## Run locally

Open `C:\kevinleonardsoldevilla` itself as the VS Code folder (not `C:\`), then
open a new integrated terminal and run:

```powershell
gatsby develop
```

The workspace terminal setting filters Node's deprecated `DEP0040` warning, which Gatsby
otherwise displays as `ERROR UNKNOWN`. Changing directories into this project from another
VS Code workspace does not load its settings. In that case, use `npm run develop`; its wrapper
applies the same filter in any terminal. Other warnings and errors remain visible.
Open [http://localhost:8000](http://localhost:8000) to view the site with hot reload.

## Check and build

```powershell
npm test
npm run build
npm run serve
```

`npm test` runs the built-in Node.js tests. `npm run build` generates the static site in `public/`.
After a build, `npm run serve` previews that generated site locally.

## Edit portfolio content

Update [src/data/portfolio.json](./src/data/portfolio.json). It contains the hero, navigation,
projects, profile, expertise, approach, contact details, and SEO text.
The `src/data` folder is available in GraphQL as `DataJson`; query it with `allDataJson`.

- Add or remove entries in `projects.items`; project count is data-driven and is not fixed.
- Keep each project `id` unique and update its number, image, URL, summary, and tags.
- Update the LinkedIn and GitHub placeholder URLs under `contact.socials`.
- Set `site.url` to the canonical public URL when the site is deployed. Leave it empty while
  unknown; the homepage will omit canonical and absolute social URLs.
- Update `seo.title` and `seo.description` for search and social previews.

## Images and styles

Place site images in `static/images/` and reference them from JSON using paths such as
`/images/archant-project.jpg`. The shared global styles are in `src/styles/global.less`; visual
components live under `src/components/` with their own `index.less` files.
