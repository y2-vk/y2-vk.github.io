/* Renders the page from window.SITE (see js/projects.js). */

(function () {
  'use strict';

  const site = window.SITE;
  const $ = (id) => document.getElementById(id);

  const setText = (id, text) => {
    $(id).textContent = text;
  };

  function link(href, label, className) {
    const anchor = document.createElement('a');
    anchor.href = href;
    anchor.textContent = label;
    if (className) anchor.className = className;
    if (href.startsWith('http')) {
      anchor.target = '_blank';
      anchor.rel = 'noopener';
    }
    return anchor;
  }

  function renderHeader() {
    setText('mark', site.name);
    setText('eyebrow', `${site.role} · ${site.location}`);
    setText('headline', 'Tools that do the boring part, and hold up when things go wrong.');
    setText('pitch', site.pitch);

    const links = $('links');
    links.innerHTML = '';
    links.append(link(site.links.github, 'GitHub', 'btn'));
    if (site.links.email) {
      links.append(link(`mailto:${site.links.email}`, site.links.email, 'btn btn-quiet'));
    }

    const skills = $('skills');
    skills.innerHTML = '';
    site.skills.forEach((skill) => {
      const item = document.createElement('li');
      item.textContent = skill;
      skills.append(item);
    });
  }

  function projectCard(project) {
    const article = document.createElement('article');
    article.className = 'card';
    article.dataset.language = project.language;

    const head = document.createElement('div');
    head.className = 'card-head';
    const title = document.createElement('h3');
    title.textContent = project.title;
    const lang = document.createElement('span');
    lang.className = 'lang';
    lang.textContent = project.language;
    head.append(title, lang);

    const summary = document.createElement('p');
    summary.className = 'card-summary';
    summary.textContent = project.summary;

    const details = document.createElement('ul');
    details.className = 'card-details';
    project.details.forEach((detail) => {
      const item = document.createElement('li');
      item.textContent = detail;
      details.append(item);
    });

    const foot = document.createElement('div');
    foot.className = 'card-foot';
    foot.append(link(project.repo, 'Code on GitHub →', 'card-link'));

    article.append(head, summary, details, foot);
    return article;
  }

  function renderProjects() {
    const grid = $('grid');
    const filters = $('filters');
    const languages = ['All', ...new Set(site.projects.map((project) => project.language))];
    let active = 'All';

    function paint() {
      grid.innerHTML = '';
      site.projects
        .filter((project) => active === 'All' || project.language === active)
        .forEach((project) => grid.append(projectCard(project)));
    }

    languages.forEach((language) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = language;
      button.className = language === active ? 'chip chip-active' : 'chip';
      button.setAttribute('aria-pressed', String(language === active));
      button.addEventListener('click', () => {
        active = language;
        filters.querySelectorAll('button').forEach((other) => {
          const on = other.textContent === language;
          other.classList.toggle('chip-active', on);
          other.setAttribute('aria-pressed', String(on));
        });
        paint();
      });
      filters.append(button);
    });

    setText('more', `${site.projects.length} projects, all with tests and a README. More on GitHub.`);
    paint();
  }

  function renderContact() {
    const contact = $('contact-line');
    contact.innerHTML = '';
    if (site.links.email) {
      contact.append('Email me at ');
      contact.append(link(`mailto:${site.links.email}`, site.links.email));
      contact.append(' or open an issue on ');
      contact.append(link(site.links.github, 'GitHub'));
      contact.append('.');
    } else {
      contact.append('The fastest way to reach me is ');
      contact.append(link(site.links.github, 'GitHub'));
      contact.append('.');
    }
  }

  function renderFooter() {
    setText('foot-name', `${site.name} · ${site.location}`);
    const links = $('foot-links');
    links.innerHTML = '';
    links.append(link(site.links.github, 'GitHub'));
    if (site.links.email) links.append(link(`mailto:${site.links.email}`, 'Email'));
  }

  renderHeader();
  renderProjects();
  renderContact();
  renderFooter();
})();
