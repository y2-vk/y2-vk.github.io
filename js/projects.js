/* Everything the site renders comes from this file. Edit it, reload, done. */
window.SITE = {
  name: 'Hussein Iprahim',
  role: 'Python and web developer',
  location: 'Alexandria, Egypt',
  pitch:
    'I build small, finished tools: scrapers that survive bad servers, APIs with tests, ' +
    'dashboards people actually read. Everything here runs, and the code is public.',
  links: {
    github: 'https://github.com/7husein-hup',
    // Add an email or a CV link here and it shows up in the header and footer.
    email: '',
  },
  skills: ['Python', 'FastAPI', 'SQLite', 'JavaScript', 'React', 'Pandas', 'Playwright', 'Linux'],
  projects: [
    {
      title: 'expenses-api',
      language: 'Python',
      summary: 'A REST API for tracking expenses, with filters, pagination and a summary endpoint that groups spending by month and category.',
      details: ['FastAPI + SQLite, no ORM', '10 tests covering validation and maths', 'Interactive docs at /docs'],
      repo: 'https://github.com/7husein-hup/expenses-api',
      featured: true,
    },
    {
      title: 'quotes-scraper',
      language: 'Python',
      summary: 'A paginated scraper built to survive a bad day: retries with backoff, Retry-After, robots.txt checks, CSV export.',
      details: ['Retries tested against a deliberately flaky local server', 'Respects robots.txt before the first request', '11 tests, no network needed'],
      repo: 'https://github.com/7husein-hup/quotes-scraper',
      featured: true,
    },
    {
      title: 'sales-dashboard',
      language: 'React',
      summary: 'A dashboard over a year of orders: revenue trend, category mix, channel split, and headline figures compared with the previous period.',
      details: ['Vite + React + Recharts', 'All data work in testable pure functions', '17 unit tests'],
      repo: 'https://github.com/7husein-hup/sales-dashboard',
      featured: true,
    },
    {
      title: 'slotbook',
      language: 'Python',
      summary: 'A booking system with a real backend: availability computed from opening hours and existing bookings, double booking refused by the server.',
      details: ['FastAPI + SQLite + a small vanilla JS front end', 'Overlap maths unit tested', 'Clock injected in tests'],
      repo: 'https://github.com/7husein-hup/slotbook',
      featured: true,
    },
    {
      title: 'csv-report',
      language: 'Python',
      summary: 'Turns a messy CSV export into a Markdown and HTML report: totals, monthly bars, categories, top items, month-over-month change.',
      details: ['Handles currency, decimal commas and four date formats', 'Skips bad rows with a line number', '28 tests'],
      repo: 'https://github.com/7husein-hup/csv-report',
      featured: true,
    },
    {
      title: 'kanban-board',
      language: 'JavaScript',
      summary: 'A kanban board with drag and drop, keyboard moves and localStorage persistence. No framework, no build step.',
      details: ['State layer is pure functions', '21 tests with node:test', 'Repairs damaged stored data on load'],
      repo: 'https://github.com/7husein-hup/kanban-board',
      featured: true,
    },
    {
      title: 'img-batch-resizer',
      language: 'Python',
      summary: 'A CLI that resizes and optimises a folder of images: bounding boxes, format conversion, dry runs, a summary table.',
      details: ['Pillow, no other dependencies', '9 tests on the sizing maths', 'Never upscales unless asked'],
      repo: 'https://github.com/7husein-hup/img-batch-resizer',
    },
    {
      title: 'flashcard-bot',
      language: 'Python',
      summary: 'A Telegram bot with spaced repetition: add cards, review what is due, grade with two taps.',
      details: ['Long polling, no webhook to host', 'Schedule maths unit tested', 'Client tested against a fake Bot API'],
      repo: 'https://github.com/7husein-hup/flashcard-bot',
    },
    {
      title: 'ledger-landing-page',
      language: 'HTML/CSS',
      summary: 'A responsive product landing page with a dark theme, no framework and no build step.',
      details: ['Works with JavaScript off', 'Skip link, focus states, reduced motion', 'Screenshots committed'],
      repo: 'https://github.com/7husein-hup/ledger-landing-page',
    },
  ],
};
