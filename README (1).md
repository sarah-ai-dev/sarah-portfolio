# Sarah Khaled — Portfolio Website

Bilingual (English / Arabic), responsive portfolio with light and dark themes and interactive project modals. Built with plain HTML, CSS and JavaScript — no build step.

## Structure

```
index.html              page structure
style.css               design (colours are CSS variables at the top)
script.js               rendering, language, theme, modals
data/portfolio-data.js  ALL content — edit this file to change the site
assets/                 favicon and project previews
```

## Editing content

Open `data/portfolio-data.js`. Every text is `{ en: "...", ar: "..." }`. The comment at the top of the file explains how to add a project, a screenshot, a CV or an email.

## Deep links

A project can be opened directly with `#project=<id>`, for example `index.html#project=kidsmooddetection`.

## Run locally

Open `index.html` in a browser. No server is needed.
