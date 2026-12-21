# Blogpost

A minimal Next.js starting point for a blog. The current repository contains the starter home page and static assets, not a working publishing app. There is no post list, editor, database, or sign-in flow in this project.

![Blogpost’s local Next.js starter page with red markers on the starter heading and documentation link.](docs/images/blogpost-starter.png)

1. The heading points to `app/page.tsx`, the file to edit when replacing the starter page with a blog.
2. **Documentation** opens the Next.js guide. Neither the starter navigation nor the deployment button is a blog feature.

*Actual local development screen; the browser used fallback fonts when Google Fonts was not reachable.*

## Run it locally

Use Node.js 20.9+ and npm. No environment file, accounts, or database are required.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The starter uses Next.js 16, React, TypeScript, Tailwind CSS, and Geist via `next/font`.

## Where to make changes

- [`app/page.tsx`](app/page.tsx) defines the home page.
- [`app/layout.tsx`](app/layout.tsx) defines the shared layout, metadata and font settings.
- [`app/globals.css`](app/globals.css) contains the global stylesheet.
- [`public/`](public/) serves static assets.

To check production output, run `npm run build`; then run `npm start` to serve the build locally.

[Next.js documentation](https://nextjs.org/docs) · [Learn Next.js](https://nextjs.org/learn)
