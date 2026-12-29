# Abir Samanta, QA Engineer

[![CI](https://github.com/abirsamanta20/Portfolio_AbirSamanta/actions/workflows/ci.yml/badge.svg)](https://github.com/abirsamanta20/Portfolio_AbirSamanta/actions/workflows/ci.yml)

My portfolio website: experience, skills, live projects, education and certifications, with a working EDI to table converter and a small bug hunting game.

**Live site: <https://abirsamanta20.github.io/Portfolio_AbirSamanta/>**

![Home page of the portfolio](docs/preview.webp)

Built with React 19, Vite 8 and plain CSS. No UI library and no backend.

## Run it

You need Node.js 22.13 or newer.

```bash
git clone https://github.com/abirsamanta20/Portfolio_AbirSamanta.git
cd Portfolio_AbirSamanta
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site locally and reloads on every change |
| `npm run build` | Builds the finished site into `dist/` |
| `npm run preview` | Serves the built site for a last look |
| `npm run lint` | Checks the code with ESLint |
| `npm test` | Tests the EDI converter, the date helpers and the content files |

Every push to `main` and every pull request runs lint, tests and build.

## Folders

```text
public/            Resume, favicon and website screenshots, served as they are
src/
  data.js          All text on the site
  App.jsx          Page layout: the order of the sections
  sections/        One file per section of the page
  components/      Menu, scrolling ticker and back-to-top rocket
  hooks/           Shared behaviour: scroll effects, copy to clipboard
  utils/           EDI parsing and date calculations
  styles/          One stylesheet per section, loaded in order by index.css
  assets/          Portrait and skill logos
tests/             Tests, run by Node's built-in test runner
```

## Change the content

Nearly all text is in [`src/data.js`](src/data.js).

- **Add a skill:** put its SVG logo in `src/assets/logos/`, then add `['Name', 'file-name']` to a group in `skills`.
- **Add a website:** put a 960 × 600 image in `public/sites/`, then add an entry to `sites`.
- **Update the resume:** replace `public/Abir-Samanta-Resume.pdf` and keep the file name.

## Publish it

Every push to `main` that passes the checks is published to GitHub Pages from the `gh-pages` branch. Do not edit that branch by hand.

To host it elsewhere, run `npm run build` and upload `dist/` to any static host. Paths are relative, so it also works from a sub-folder.

## Credits

Tool logos come from [Devicon](https://devicon.dev) (MIT) and [Simple Icons](https://simpleicons.org) (CC0) and belong to their owners. Fonts are Archivo and Fraunces, from [Fontsource](https://fontsource.org).
