/* Renders the page from window.SITE. Nothing here is content: it all comes
   from js/projects.js so the page can be edited without touching markup. */

(function () {
  'use strict';

  const site = window.SITE;
  const $ = (id) => document.getElementById(id);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function link(href, label, className) {
    const anchor = el('a', className, label);
    anchor.href = href;
    if (href.startsWith('http')) {
      anchor.target = '_blank';
      anchor.rel = 'noopener';
    }
    return anchor;
  }

  function tagList(items, className) {
    const list = el('ul', className);
    items.forEach((item) => list.append(el('li', null, item)));
    return list;
  }

  // -- header and hero -------------------------------------------------
  $('mark-name').textContent = site.name;
  $('nav-github').href = site.links.github;

  $('eyebrow').textContent = `${site.title} · ${site.location}`;
  $('hero-title').textContent = site.headline;
  $('hero-lede').textContent = site.intro;

  const actions = $('hero-actions');
  actions.append(link(site.links.github, 'GitHub ↗', 'btn'));
  if (site.links.email) actions.append(link(`mailto:${site.links.email}`, 'Email me', 'btn btn-quiet'));
  actions.append(link('#work', 'See the work', 'btn btn-quiet'));

  // Only projects whose repository is live are shown and counted, and each
  // repository counts once even when it is also featured above.
  const isLive = (project) => project.live !== false;
  const everyProject = [...site.featured, ...site.groups.flatMap((group) => group.projects)];
  const counted = [];
  const seen = new Set();
  everyProject.filter(isLive).forEach((project) => {
    if (seen.has(project.name)) return;
    seen.add(project.name);
    counted.push(project);
  });
  const totalTests = counted.reduce((sum, project) => sum + (project.tests || 0), 0);

  const stats = $('stats');
  [
    { value: String(counted.length), label: 'projects, all public' },
    { value: String(totalTests), label: 'tests passing' },
    { value: '4', label: 'languages and stacks' },
  ].forEach((stat) => {
    const item = el('li');
    item.append(el('strong', null, stat.value), el('span', null, stat.label));
    stats.append(item);
  });

  // -- featured --------------------------------------------------------
  const featured = $('feature-grid');
  site.featured.filter((project) => project.live !== false).forEach((project) => {
    const card = el('article', 'feature');
    const media = el('a', 'feature-media');
    media.href = project.repo;
    media.target = '_blank';
    media.rel = 'noopener';
    const image = el('img');
    image.src = project.image;
    image.alt = `Screenshot of ${project.name}`;
    image.loading = 'lazy';
    media.append(image);

    const body = el('div', 'feature-body');
    const head = el('div', 'feature-head');
    head.append(el('h3', 'mono', project.name), el('span', 'feature-tests', project.tests ? `${project.tests} tests` : 'screenshots in the repo'));
    body.append(head, el('p', 'feature-tagline', project.tagline));
    body.append(tagList(project.stack, 'stack'));
    body.append(link(project.repo, 'Code on GitHub ↗', 'feature-link'));

    card.append(media, body);
    featured.append(card);
  });

  // -- groups ----------------------------------------------------------
  const groups = $('groups');
  site.groups.forEach((group) => {
    const section = el('section', 'group');
    const head = el('div', 'group-head');
    head.append(el('h3', null, group.title), el('p', 'group-blurb', group.blurb));

    const list = el('ul', 'rows');
    group.projects.filter((project) => project.live !== false).forEach((project) => {
      const row = el('li', 'row');
      const main = el('div', 'row-main');
      const title = el('h4', 'mono');
      title.append(link(project.repo, project.name, 'row-name'));
      main.append(title, el('p', 'row-line', project.line));

      const side = el('div', 'row-side');
      side.append(tagList(project.stack, 'stack stack-small'));
      row.append(main, side);
      list.append(row);
    });

    section.append(head, list);
    groups.append(section);
  });

  // -- about -----------------------------------------------------------
  const about = $('about-copy');
  site.profile.forEach((paragraph) => about.append(el('p', null, paragraph)));

  const skills = $('skills');
  site.skills.forEach((skill) => skills.append(el('li', null, skill)));

  const principles = $('principles');
  site.principles.forEach((principle) => {
    const item = el('li');
    item.append(el('h4', null, principle.title), el('p', null, principle.body));
    principles.append(item);
  });

  // -- contact and footer ----------------------------------------------
  const contactLine = $('contact-line');
  contactLine.textContent = site.links.email
    ? 'Email is the fastest way to reach me. I answer questions about any of the projects above.'
    : 'The fastest way to reach me is GitHub: open an issue on any repository, or send a message there.';

  const contactLinks = $('contact-links');
  contactLinks.append(link(site.links.github, 'GitHub ↗', 'btn'));
  if (site.links.email) contactLinks.append(link(`mailto:${site.links.email}`, site.links.email, 'btn btn-quiet'));

  $('foot-name').textContent = `${site.name} · ${site.location} · ${new Date().getFullYear()}`;
})();
