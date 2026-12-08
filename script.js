(() => {
  'use strict';

  const data = window.PORTFOLIO || { email: '', socials: [], projects: [] };
  const workList = document.getElementById('work-list');
  const contactAction = document.getElementById('contact-action');
  const socialLinks = document.getElementById('social-links');
  const year = document.getElementById('year');

  if (year) year.textContent = String(new Date().getFullYear());

  if (workList && Array.isArray(data.projects) && data.projects.length) {
    workList.innerHTML = data.projects.map((project, index) => {
      const number = escapeHTML(project.number || String(index + 1).padStart(2, '0'));
      const category = escapeHTML(project.category || 'PROJE');
      const title = escapeHTML(project.title || 'Başlıksız çalışma');
      const description = escapeHTML(project.description || '');
      const yearText = project.year ? `<span class="work-year">${escapeHTML(project.year)}</span>` : '';
      const inner = `<span class="work-number">${number}</span><div><span class="work-category">${category} ${yearText}</span><h3>${title}</h3><p>${description}</p></div><span class="work-arrow" aria-hidden="true">↗</span>`;
      const url = safeURL(project.url);
      return url
        ? `<a class="work-item" href="${escapeAttribute(url)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
        : `<article class="work-item">${inner}</article>`;
    }).join('');
  }

  const email = typeof data.email === 'string' ? data.email.trim() : '';
  if (contactAction && email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    contactAction.innerHTML = `<a class="contact-link" href="mailto:${escapeAttribute(email)}">${escapeHTML(email)} <span aria-hidden="true">↗</span></a>`;
  }

  if (socialLinks && Array.isArray(data.socials)) {
    socialLinks.innerHTML = data.socials.map(item => {
      const url = safeURL(item.url);
      if (!url || !item.label) return '';
      return `<a href="${escapeAttribute(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.label)} ↗</a>`;
    }).join('');
  }

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    }));
  }

  const practiceButtons = [...document.querySelectorAll('.practice-tag')];
  const practiceNote = document.getElementById('practice-note');
  practiceButtons.forEach(button => button.addEventListener('click', () => {
    practiceButtons.forEach(item => {
      item.classList.remove('is-active');
      item.setAttribute('aria-expanded', 'false');
    });
    button.classList.add('is-active');
    button.setAttribute('aria-expanded', 'true');
    if (practiceNote) practiceNote.textContent = button.dataset.note || '';
  }));

  const revealTargets = document.querySelectorAll('.section-head, .work-placeholder, .work-item, .about-layout, .contact-layout');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(target => {
      target.classList.add('reveal');
      observer.observe(target);
    });
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }
  function escapeAttribute(value) { return escapeHTML(value); }
  function safeURL(value) {
    if (typeof value !== 'string') return '';
    try {
      const url = new URL(value, window.location.href);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
    } catch { return ''; }
  }
})();
