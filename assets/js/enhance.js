/* Portfolio enhancements: dark mode, project filter, scroll progress, contact form */
(function () {
  "use strict";

  /* Dark mode toggle (remembers your choice) */
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');

  function paintToggle() {
    if (!toggle) return;
    const dark = root.classList.contains('theme-dark');
    toggle.querySelector('i').className = dark ? 'bi bi-sun' : 'bi bi-moon-stars';
    toggle.querySelector('span').textContent = dark ? 'Light mode' : 'Dark mode';
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      root.classList.toggle('theme-dark');
      try {
        localStorage.setItem('theme', root.classList.contains('theme-dark') ? 'dark' : 'light');
      } catch (e) {}
      paintToggle();
    });
  }
  paintToggle();

  /* Project filter */
  const filters = document.querySelectorAll('.project-filters li');
  const items = document.querySelectorAll('.project-item');

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      const f = btn.getAttribute('data-filter');
      items.forEach(function (item) {
        const cats = (item.getAttribute('data-category') || '').split(' ');
        const show = f === 'all' || cats.indexOf(f) !== -1;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* Scroll progress bar */
  const bar = document.querySelector('.scroll-progress');
  function updateProgress() {
    if (!bar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  }
  document.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('load', updateProgress);

  /* Contact form: opens the visitor's email app (works on GitHub Pages, no server needed) */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const note = form.querySelector('.form-note');
      const name = form.elements.name.value.trim();
      const subject = form.elements.subject.value.trim();
      const message = form.elements.message.value.trim();
      if (!name || !subject || !message) {
        note.textContent = 'Please fill in your name, subject and message.';
        return;
      }
      note.textContent = '';
      const body = message + '\n\n- ' + name;
      window.location.href = 'mailto:jaylianbacolod096@gmail.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
    });
  }

  /* Footer year */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
