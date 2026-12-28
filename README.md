# Portfolio site

The showpiece: a single-page portfolio for Hussein Ibrahim, built with hand-written HTML, CSS and one JavaScript file. No framework, no build step, no dependencies.

Live at **https://7ussein-hup.github.io** (GitHub Pages, served from this repository).

![Hero](docs/hero.png)

## What is on the page

- **Hero**: name, title, location, a one-line positioning statement, three headline numbers
- **Selected work**: three large cards with real screenshots of the running projects
- **Everything else**: all sixteen projects grouped by discipline (Python, Web, Automation, Other), each with a line on what it does and the stack it uses
- **About**: a short profile, the tools in use, and three principles about how the work is done
- **Contact**: GitHub links, plus an email slot that appears everywhere the moment it is filled in

## Editing it

All the content lives in `js/projects.js`; the markup is a shell and `js/app.js` renders it. Add a project object and it appears in its group with its stack tags and link. Fill in `links.email` and it shows up in the header, the hero, the contact block and the footer.

```js
window.SITE = {
  name: 'Hussein Ibrahim',
  title: 'Python developer',
  headline: 'Software that finishes the job.',
  links: { github: 'https://github.com/7ussein-hup', email: '' },
  featured: [ { name, tagline, stack, image, repo, tests }, ... ],
  groups: [ { title, blurb, projects: [ { name, line, stack, repo } ] }, ... ],
};
```

## Run it locally

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Opening `index.html` directly also works: the scripts are plain `<script>` tags, not modules.

## Design notes

- One accent colour, a lot of type: the layout is built on scale and spacing rather than borders and boxes
- Screenshots are the real thing, captured from the running projects with headless Chrome, and committed under `assets/`
- Responsive down to 360px, keyboard focus rings, a skip link, and `prefers-reduced-motion` respected
- No invented employers, clients or testimonials: the only claims on the page are the projects, which are public and tested

## Screenshots

| Hero | Full page |
| --- | --- |
| ![Hero](docs/hero.png) | ![Full page](docs/site-full.png) |

## Licence

MIT. See [LICENSE](LICENSE).
