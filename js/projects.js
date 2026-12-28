/* All the site content. Edit this file, reload, done. */

window.SITE = {
  name: 'Hussein Ibrahim',
  handle: '7ussein-hup',
  title: 'Python developer',
  location: 'Alexandria, Egypt',
  headline: 'Software that finishes the job.',
  intro:
    'Command line tools, APIs with tests, dashboards people read, and small games. ' +
    'Mostly Python, some JavaScript, and the habit of writing the README before I call ' +
    'something done.',
  profile: [
    'I am a Python developer working on websites, apps and games, currently learning ' +
      'cybersecurity and white-hat hacking alongside. I like the unglamorous parts: retries ' +
      'that survive a bad server, migrations that do not lose rows, a report a client can ' +
      'open without asking me what it means.',
    'Everything on this page runs. Each project has a README with the real output of running ' +
      'it, and the tests are in the repository.',
  ],
  links: {
    github: 'https://github.com/7ussein-hup',
    // Add an email and it appears in the header, the contact section and the footer.
    email: '',
  },
  // Filled in by app.js from the project list, so the numbers cannot drift.
  stats: 'auto',
  skills: ['Python', 'FastAPI', 'SQLite', 'JavaScript', 'React', 'Pillow', 'openpyxl', 'reportlab', 'Linux'],
  featured: [
    {
      name: 'sales-dashboard',
      tagline: 'A year of orders in one screen: revenue trend, category mix, channel split, and every figure compared with the period before.',
      stack: ['React', 'Vite', 'Recharts'],
      image: 'assets/sales-dashboard.png',
      repo: 'https://github.com/7ussein-hup/sales-dashboard',
      tests: 17,
    },
    {
      name: 'slotbook',
      tagline: 'A booking system with a real backend: availability computed from opening hours and existing bookings, and the server refusing a double booking rather than the UI.',
      stack: ['FastAPI', 'SQLite', 'vanilla JS'],
      image: 'assets/slotbook.png',
      repo: 'https://github.com/7ussein-hup/slotbook',
      tests: 23,
    },
    {
      name: 'ledger-landing-page',
      tagline: 'A responsive product page with a dark theme, no framework and no build step. It works with JavaScript off.',
      stack: ['HTML', 'CSS', '30 lines of JS'],
      image: 'assets/landing.png',
      repo: 'https://github.com/7ussein-hup/ledger-landing-page',
      tests: 0,
    },
  ],
  groups: [
    {
      title: 'Python services and tools',
      blurb: 'APIs, CLIs and bots, each with a test suite.',
      projects: [
        { name: 'expenses-api', line: 'REST API for tracking expenses: filters, pagination, and a summary grouped by month and category.', stack: ['FastAPI', 'SQLite', 'pytest'], repo: 'https://github.com/7ussein-hup/expenses-api', tests: 10 },
        { name: 'quotes-scraper', line: 'Paginated scraper built to survive a bad day: retries with backoff, Retry-After, robots.txt checks, CSV out.', stack: ['requests', 'BeautifulSoup'], repo: 'https://github.com/7ussein-hup/quotes-scraper', tests: 11 },
        { name: 'csv-report', line: 'Turns a messy CSV export into a Markdown and HTML report with monthly bars and month-over-month change.', stack: ['stdlib'], repo: 'https://github.com/7ussein-hup/csv-report', tests: 28 },
        { name: 'flashcard-bot', line: 'Telegram bot with spaced repetition: add cards, review what is due, grade with two taps.', stack: ['Telegram API', 'SQLite'], repo: 'https://github.com/7ussein-hup/flashcard-bot', tests: 35 },
        { name: 'img-batch-resizer', line: 'CLI that resizes and optimises a folder of images: bounding boxes, format conversion, dry runs.', stack: ['Pillow'], repo: 'https://github.com/7ussein-hup/img-batch-resizer', tests: 9 },
      ],
    },
    {
      title: 'Web',
      blurb: 'Front ends, from a single HTML file to a React dashboard.',
      projects: [
        { name: 'sales-dashboard', line: 'React dashboard over a year of orders, with the data work in testable pure functions.', stack: ['React', 'Recharts'], repo: 'https://github.com/7ussein-hup/sales-dashboard', tests: 17 },
        { name: 'slotbook', line: 'Booking flow with a FastAPI backend and a small front end served by the same app.', stack: ['FastAPI', 'SQLite'], repo: 'https://github.com/7ussein-hup/slotbook', tests: 23 },
        { name: 'kanban-board', line: 'Drag and drop board with keyboard moves and localStorage persistence. No framework.', stack: ['JS', 'localStorage'], repo: 'https://github.com/7ussein-hup/kanban-board', tests: 21 },
        { name: 'ledger-landing-page', line: 'Responsive landing page: sticky header, CSS-only chart, dark theme, works without JS.', stack: ['HTML', 'CSS'], repo: 'https://github.com/7ussein-hup/ledger-landing-page', tests: 0 },
      ],
    },
    {
      title: 'Automation',
      blurb: 'The jobs nobody wants to do by hand twice.',
      projects: [
        { name: 'file-tidy', line: 'Organises a messy folder by type or date and finds duplicate files by content hash. Every move can be undone.', stack: ['stdlib', 'sha256'], repo: 'https://github.com/7ussein-hup/file-tidy', tests: 19, live: false },
        { name: 'excel-report', line: 'Builds a formatted Excel workbook from a CSV: live formulas, a monthly chart, a real Excel table.', stack: ['openpyxl'], repo: 'https://github.com/7ussein-hup/excel-report', tests: 15, live: false },
        { name: 'youtube-stats', line: 'Channel statistics from the public YouTube Data API: averages, engagement, upload rhythm.', stack: ['YouTube API v3'], repo: 'https://github.com/7ussein-hup/youtube-stats', tests: 23, live: false },
      ],
    },
    {
      title: 'Other',
      blurb: 'Parsers, a game, and a tool I use every day.',
      projects: [
        { name: 'markdown-converter', line: 'My own Markdown parser, rendering to HTML and to PDF with reportlab.', stack: ['reportlab'], repo: 'https://github.com/7ussein-hup/markdown-converter', tests: 24, live: false },
        { name: 'canvas-snake', line: 'Snake in a canvas: rules as pure functions, 17 tests, and a mid-game frame rendered by the real code.', stack: ['canvas', 'ES modules'], repo: 'https://github.com/7ussein-hup/canvas-snake', tests: 17, live: false },
        { name: 'notes-cli', line: 'Notes in SQLite with FTS5 search: ranked results, highlighted matches, tag filters.', stack: ['SQLite FTS5'], repo: 'https://github.com/7ussein-hup/notes-cli', tests: 17, live: false },
      ],
    },
  ],
  principles: [
    { title: 'It has to run', body: 'Every project here has tests and a README with the real output of running it. If it is not tested, it is not finished.' },
    { title: 'Small over clever', body: 'A 400 line tool I can explain beats a framework I cannot debug at 2am. Standard library first.' },
    { title: 'Say what it does', body: 'Plain READMEs: what it is, how to run it, what the output looks like. No badges I did not earn.' },
  ],
};
