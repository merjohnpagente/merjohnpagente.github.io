<p align="center">
  <img src="public/assets/hero.png" width="140" alt="Merjohn Pagente">
</p>

<h1 align="center">Merjohn Pagente</h1>

<p align="center">
  <em>I build. I design. I deliver.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/role-web%20developer%20%C2%B7%20UI%2FUX-d1621f?style=flat-square" alt="Web developer and UI/UX designer">
  <img src="https://img.shields.io/badge/built%20with-React%20%C2%B7%20TypeScript%20%C2%B7%20Vite-121212?style=flat-square" alt="Built with React, TypeScript and Vite">
  <img src="https://img.shields.io/badge/hosted%20on-GitHub%20Pages-121212?style=flat-square" alt="Hosted on GitHub Pages">
</p>

<p align="center">
  <a href="https://merjohnpagente.github.io/"><img src=".github/readme/banner.svg" alt="Looking for a web developer? Visit my portfolio." width="760"></a>
</p>

<p align="center">
  <a href="https://merjohnpagente.github.io/"><img src=".github/readme/hero.png" width="880" alt="The portfolio home page"></a>
</p>

<p align="center">
  <strong>Web and mobile apps by a BSCS student from Tangub City Global College.</strong><br>
  <sub>Case studies &middot; projects &middot; GitHub activity &middot; resume</sub>
</p>

---

## How it works

| | | |
|---|---|---|
| **1. Push to `main`** | **2. GitHub builds** | **3. Site goes live** |
| Edit the code and commit. | Actions fetches the contribution data and runs the Vite build. | GitHub Pages publishes the new version. |

## What you get

- **Hero hover effect.** A circle follows the cursor and opens the photo to show the type behind it.
- **GitHub contributions.** Last year and 2023 onwards, with streaks and a snake animation.
- **Case studies** that start with the problem, then the solution.
- **Project pages** with features, tech stack and live demos.
- **Works on desktop and phone**, with reduced-motion support.

## Featured projects

| Project | What it is | Link |
|---|---|---|
| **ClassCast** | Offline classroom casting from a phone or laptop | [Demo](https://classcastmjdev.vercel.app) |
| **SyncTimer** | One shared countdown for every screen | [Demo](https://johntimer.vercel.app/) |
| **FitCore Gym** | Gym management on the web | [Demo](https://fitcoregyms.vercel.app) |
| **FitCore GMS App** | Android app for FitCore | [Download](https://github.com/merjohnpagente/fitcore-android/releases/latest) |
| **Trackmate** | Consent-based live location sharing | [Demo](https://trackmatemjsdev.vercel.app/) |

---

## Run it on your computer

```sh
npm install
npm run dev
```

| Command | Does |
|---|---|
| `npm run build` | Type-check and build into `dist/` |
| `npm run preview` | Serve the built site |
| `npm run lint` | Lint with Oxlint |

## GitHub contribution data

`scripts/contributions.mjs` runs inside the **Deploy to GitHub Pages** workflow
using the workflow's own token, so no token is stored in the site. It writes
`public/contributions.json`, which is not committed. A local run without that
file shows a link to the GitHub profile instead of the chart.

The data refreshes on every push and on a manual run (**Actions → Deploy to
GitHub Pages → Run workflow**). An hourly schedule is also set, though GitHub
may delay or skip scheduled runs.

## Project structure

```text
index.html                  # page shell and splash screen
src/
  App.tsx                   # home page sections
  ProjectPage.tsx           # one page per project
  projects.ts               # project data
  Contributions.tsx         # GitHub chart
  useSnake.ts               # snake animation
  useHeroDrift.ts           # smooth hero scroll on desktop
  useHalftonePortrait.ts    # hero hover effect
  style.css                 # all styles
scripts/contributions.mjs   # fetches contribution data
public/assets/              # images and resume
.github/workflows/          # build and deploy
```
