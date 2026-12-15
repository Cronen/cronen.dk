# cronen.dk

My personal website: a short introduction, my CV and documentation of the projects I have built. The site is in both Danish and English.

It is also my first project built with [Claude Code](https://claude.com/claude-code), working AI-first: I describe what I want and review the result, and Claude Code writes the code.

## Features

- **Danish and English**, with a language switch in the top bar.
- **A printable CV**: the "Download as PDF" button opens the browser's print dialog, and the page has its own print layout for A4.
- **Private details stay local**: my phone number, address, birthdate and email only appear when the site runs on my own machine, so I can print the CV with them. They are never part of the public build or this repository (see [Private contact details](#private-contact-details)).
- **Static hosting**: the build is plain HTML, CSS and JavaScript, so it runs on any Apache web host with no server code.
- **Kept out of search engines** with a `noindex` meta tag and an `X-Robots-Tag` header.

## Built with

Vue 3, TypeScript and CSS, with Vite, Vue Router and vue-i18n.

## Getting started

You need [Node.js](https://nodejs.org/) 22.18+ or 24.12+.

```sh
npm install
cp src/data/contact.private.example.ts src/data/contact.private.ts   # then fill in your details
npm run dev
```

The site then runs at <http://localhost:5173>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local dev server, with private contact details shown |
| `npm run build` | Type-checks and builds the public site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder locally, to check the public version |
| `npm run lint` | Checks and fixes the code with oxlint and ESLint |
| `npm run format` | Formats the code with Prettier |

## Editing the content

The text lives in plain data files, so most changes don't touch the page code:

| File | Content |
| --- | --- |
| `src/data/cv.ts` | Name, title, photo, public contact details, jobs, education, skills and languages |
| `src/data/about.ts` | The introduction on the home page |
| `src/data/projects.ts` | The projects; each one gets its own page at `/projects/<slug>` |
| `src/i18n/locales/da.ts`, `en.ts` | Fixed interface text such as menus, buttons and headings |

Texts that differ between the languages are written as `{ da: '…', en: '…' }`.

## Private contact details

Contact details I don't want online go in `src/data/contact.private.ts`. That file is git-ignored, so it is never committed. Copy `contact.private.example.ts` to create it.

A small plugin in `vite.config.ts` loads the file only while `npm run dev` is running. `npm run build` gets an empty placeholder instead, so the details never reach `dist/`, even when the file exists. Without the file, the site still works and simply shows fewer contact details.

To make a detail public, move its line into `contact` in `cv.ts`; to hide one, move it into the private file.

## Deploying

1. Run `npm run build`.
2. Upload the **contents** of `dist/` to the web host's root folder, including the hidden `.htaccess` file.

The `.htaccess` file (from `public/`) does two things on Apache:

- It sends direct links such as `/cv` to `index.html`, so every page works when opened or reloaded. This needs `mod_rewrite`.
- It adds the `X-Robots-Tag: noindex` header that keeps the site out of search engines. This needs `mod_headers`, which most hosts have turned on.

## Editor setup

[VS Code](https://code.visualstudio.com/) with the [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) extension. VS Code suggests the other recommended extensions (ESLint, Prettier, oxlint and EditorConfig) when you open the folder.
