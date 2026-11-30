# Technical Writing Blog

A React + Vite tea guide and quiz.

## Run locally

```sh
pnpm install
pnpm dev
```

## Deploy to GitHub Pages

The `Deploy to GitHub Pages` workflow builds and publishes the site when changes
are pushed to `main`. In the repository settings, set **Pages → Build and
deployment → Source** to **GitHub Actions**. The project is configured for the
repository URL:

`https://ninaisdying.github.io/Technical-Writing-Blog/`

The workflow builds the app with that project-site base path so bundled assets
and images resolve correctly on Pages.