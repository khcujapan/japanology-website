(() => {
  document.querySelectorAll('.hero-photo img, .brand-logo, .footer-logo').forEach(img => {
    const hide = () => { img.hidden = true; };
    img.addEventListener('error', hide);
    if (img.complete && img.naturalWidth === 0) hide();
  });
  const nav = document.getElementById('mainNav');
  const menuToggle = document.getElementById('menuToggle');
  menuToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  });
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(chip => chip.classList.toggle('active', chip === button));
      document.querySelectorAll('.course-card').forEach(card => {
        card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter);
      });
    });
  });
  const studentCouncilLink = document.getElementById('studentCouncilInstagram');
  if (studentCouncilLink) {
    studentCouncilLink.href = 'https://www.instagram.com/khcu_japan/';
    studentCouncilLink.target = '_blank';
    studentCouncilLink.rel = 'noopener noreferrer';
  }
})();
