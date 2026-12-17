<!--
  TEMPLATE: replace every [PLACEHOLDER] and delete these comments before publishing.
  Only list features you actually built and can explain. Delete lines you didn't do.
  Never put your phone number or home address in a public README.
-->

# [PROJECT NAME]: Tech Fest Registration Site

A responsive registration website for a college tech fest, built with **plain HTML, CSS and JavaScript** (no frameworks, no build step). It focuses on **form handling and input validation**.

**Live demo:** [https://[YOUR-GITHUB-USERNAME].github.io/[REPO-NAME]/](https://[YOUR-GITHUB-USERNAME].github.io/[REPO-NAME]/)

![Screenshot of the registration form showing validation errors](docs/screenshot.png)
<!-- Take a screenshot of YOUR site, save it as docs/screenshot.png, and commit it. -->

> All events and sample data are fictional. Registrations are stored only in your own browser (localStorage) and are never sent anywhere.

## Features
- Events list generated from a JavaScript data array
- Registration form: full name, email, 10-digit Indian mobile number, college, year, branch, event, team size and member names (for team events), T-shirt size, consent
- **Two-layer validation**
  - HTML5 attributes (`required`, `type`, `pattern`, `minlength`, `min`/`max`)
  - JavaScript checks with inline error messages, an error summary, focus management, and screen-reader announcements (`aria-invalid`, `aria-describedby`, `role="alert"`)
- Saves registrations to `localStorage` (JSON), with protection against corrupted data
- Prevents duplicate registrations (same email + same event)
- Registrations table with search, filter by event, and delete
- [OPTIONAL: Export to CSV]
- Responsive, mobile-first layout; keyboard accessible

## Tech stack
HTML5 · CSS3 (Flexbox, Grid, custom properties, media queries) · JavaScript (ES6+, DOM API, Constraint Validation API, Web Storage API) · Git · GitHub Pages

## Run it locally
1. Clone the repo: `git clone https://github.com/[YOUR-GITHUB-USERNAME]/[REPO-NAME].git`
2. Open `index.html` in a browser. That's it, no installation needed.

## Project structure
```
index.html      page structure and form markup
css/style.css   styles (mobile-first)
js/app.js       rendering, validation, storage, table
```

## What I learned
<!-- Write 3–5 bullets in YOUR words. Examples of the kind of thing to write: -->
- [e.g. Why client-side validation improves UX but is not security]
- [e.g. How localStorage only stores strings, and why I needed JSON.stringify/parse]
- [e.g. How event delegation lets one listener handle buttons created later]

## Limitations and next steps
- Data lives only in the visitor's browser. There is no server, so organisers can't see registrations, and duplicate checks only work within one browser.
- Next step: a small REST API with a SQL database (`UNIQUE (email, event_id)` constraint, server-side validation, organiser login). The design is in `GUIDE.md`. <!-- or link to your own design notes -->
- [YOUR OWN IDEA]

## Author
**[YOUR NAME]**, [YOUR DEGREE], [YOUR COLLEGE], [GRADUATION YEAR]
[LinkedIn](https://www.linkedin.com/in/[YOUR-LINKEDIN-ID]) · [GitHub](https://github.com/[YOUR-GITHUB-USERNAME]) · [YOUR PROFESSIONAL EMAIL]
