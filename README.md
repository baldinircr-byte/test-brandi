# All Heart Talent

A fictional talent agency sample site built with Astro, TypeScript and Tailwind CSS. The six profiles and generated photographs are placeholders. The contact page uses a reserved example email address.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Run `npm run check` for type checking and `npm run build` to generate the static site in `dist`. Use `npm run preview` to check that build locally.

## Publish with Cloudflare Pages

Commit and push the project files to the GitHub repository’s `main` branch. In Cloudflare, create a Pages project, connect the GitHub repository and use these settings:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | Repository root (default) |

Save and deploy. Cloudflare Pages builds the site from the repository, so leave the generated `dist` folder out of Git.
