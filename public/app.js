document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Year Tabs (2015 / 2016 / 2017)
  const yearTabs = document.querySelectorAll('.year-tab');
  const yearPanels = document.querySelectorAll('.year-panel');

  yearTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetYear = tab.dataset.year;
      yearTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      yearPanels.forEach((panel) => {
        const match = panel.id === `panel-${targetYear}`;
        panel.classList.toggle('active', match);
        panel.hidden = !match;
      });
    });
  });

  // Gallery Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      galleryItems.forEach((item) => {
        const show = filter === 'all' || item.dataset.year === filter;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  let activeTriggers = [];
  let currentIndex = 0;

  function showSlide(index) {
    if (!activeTriggers.length) return;
    currentIndex = (index + activeTriggers.length) % activeTriggers.length;
    const trigger = activeTriggers[currentIndex];
    lightboxImg.src = trigger.dataset.src;
    lightboxImg.alt = trigger.querySelector('img')?.alt || '';
    lightboxCaption.textContent = trigger.dataset.caption || '';
  }

  document.querySelectorAll('.gallery-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      activeTriggers = Array.from(document.querySelectorAll('.gallery-item:not(.is-hidden) .gallery-trigger'));
      const idx = activeTriggers.indexOf(trigger);
      showSlide(idx >= 0 ? idx : 0);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  document.querySelectorAll('.press-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      activeTriggers = Array.from(document.querySelectorAll('.press-trigger'));
      const idx = activeTriggers.indexOf(trigger);
      showSlide(idx >= 0 ? idx : 0);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => showSlide(currentIndex - 1));
  nextBtn?.addEventListener('click', () => showSlide(currentIndex + 1));

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showSlide(currentIndex - 1);
    if (e.key === 'ArrowRight') showSlide(currentIndex + 1);
  });
});
