(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress span');
  const mobileBooking = document.querySelector('.mobile-booking');
  const viewer = document.querySelector('.image-viewer');
  const viewerImage = viewer?.querySelector('img');
  const viewerCaption = viewer?.querySelector('.viewer-caption');
  const closeViewer = viewer?.querySelector('.viewer-close');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const closeMenu = () => {
    nav?.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Open navigation');
  };
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  let ticking = false;
  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progress) progress.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
    header?.classList.toggle('is-scrolled', window.scrollY > 24);
    mobileBooking?.classList.toggle('is-visible', window.scrollY > window.innerHeight * .72);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { window.requestAnimationFrame(updateScrollUI); ticking = true; }
  }, { passive: true });
  updateScrollUI();

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Accessible native image viewer. Each photograph remains in one deliberate section;
  // opening it never duplicates the image in the page layout.
  document.querySelectorAll('main img').forEach(img => {
    if (img.closest('.menu-photo')) img.closest('.menu-photo').classList.add('zoomable');
    img.addEventListener('click', () => {
      if (!viewer || !viewerImage) return;
      viewerImage.src = img.currentSrc || img.src;
      viewerImage.alt = img.alt || 'Sipi Innovative Stays photograph';
      if (viewerCaption) viewerCaption.textContent = img.alt || 'Sipi Innovative Stays';
      if (typeof viewer.showModal === 'function') viewer.showModal();
    });
    img.classList.add('image-interactive');
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `View larger image: ${img.alt || 'photograph'}`);
    img.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); img.click(); }
    });
  });
  closeViewer?.addEventListener('click', () => viewer.close());
  viewer?.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer?.addEventListener('close', () => { if (viewerImage) viewerImage.src = ''; });

  const revealTargets = document.querySelectorAll(
    '.intro-main, .intro-photo, .stay-card, .amenities, .experience-card, .dining-copy, .dining-visual, .quote-content, .contact-grid > *'
  );
  if ('IntersectionObserver' in window && !reducedMotion) {
    revealTargets.forEach(element => element.classList.add('reveal'));
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); currentObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach(element => observer.observe(element));
  }

  // Mark the current section in the desktop/mobile navigation.
  if ('IntersectionObserver' in window) {
    const sections = document.querySelectorAll('main section[id]');
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          nav?.querySelectorAll('a[href^="#"]').forEach(link => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }
})();
