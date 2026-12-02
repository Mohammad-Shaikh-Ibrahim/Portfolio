# Mohammad Shaikh Ibrahim · Portfolio

A static, frontend-focused portfolio for web, mobile, and API work. Built with React, TypeScript, Vite, React Router, and Material UI.

## Develop

Use Node 24 (see `.nvmrc`).

```bash
npm ci
npm run dev
npm run check
```

## Where things live

```
src/
  app/       # Application entry, routes, layout, theme and global styles
  content/   # Typed profile, experience, skills and projects
  features/  # Route-level Home, About, Projects, Contact and not-found views
  shared/    # Shared page sections, links, tags and project cards
public/     # Favicon, sitemap, robots.txt and current downloadable CV
scripts/    # Build validation and optional CV generator
```

Update `src/content/portfolio.ts` as experience and projects change. Professional
examples should describe public-safe contributions; do not add internal URLs,
credentials, patient information, or unpublished materials. Public projects can
omit a demo link without losing their code link. Contact uses a mail link instead
of submitting a form to an external service.

The CV remains at the existing filename. If regenerating it, see the usage in
`scripts/generate-cv.py`. The portfolio site does not need Python to build.

## Publish on GitHub Pages

The existing site uses the `gh-pages` branch and the `/Portfolio/` base path.
With an account authorized to write to this repository, commit the changes to
`master`, then run:

```bash
npm ci
npm run check
npm run deploy
```

Don't force push the source branch. Confirm Pages reports the new deployment,
then verify the home page, direct and refreshed About/Projects/Contact URLs,
the CV PDF, and the Projects code/demo actions. The build includes a static
HTML entry for each known route so GitHub Pages can serve it without SPA
redirect hacks. If you add a public route, update the route list used by the
build validator and sitemap too.

## Appearance

The site uses a single palette: black, graphite and white with blue accents.
The color tokens live in `src/app/tokens.css`. The CV keeps a white background
for printing.
