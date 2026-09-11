# Portfolio site

A one-page portfolio built with plain HTML, CSS and a little JavaScript. No framework, no build step, no dependencies.

![Portfolio](docs/site.png)

## What is in it

- Hero with name, role, location, pitch, GitHub link and the tools I use
- Project grid with a language filter (All / Python / React / JavaScript / HTML+CSS)
- "How I work" section, contact section, footer
- Everything on the page is data: `js/projects.js` holds the site content and the project list, `js/app.js` renders it
- Responsive down to 360px, keyboard focus states, skip link

## Editing it

All the content lives in `js/projects.js`:

```js
window.SITE = {
  name: 'Hussein Iprahim',
  role: 'Python and web developer',
  location: 'Alexandria, Egypt',
  links: { github: 'https://github.com/7husein-hup', email: '' },
  projects: [ { title, language, summary, details, repo }, ... ],
};
```

Add an `email` and it appears in the header, the contact section and the footer. Add a project object and it shows up in the grid and in the filter automatically.

## Run it

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Opening `index.html` directly also works, since the scripts are plain `<script>` tags rather than modules.

## Notes

- The project list points at the repositories for the projects in this account. They are real repos with tests and READMEs, not placeholders.
- No invented employers, clients or testimonials: the copy only claims work that is visible in the repos.
- Screenshots in `docs/` were captured from this page with headless Chrome.

## Licence

MIT. See [LICENSE](LICENSE).
