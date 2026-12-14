(() => {
  const tabs = [...document.querySelectorAll('[data-tab]')];
  const panels = [...document.querySelectorAll('.tab-panel')];
  const nav = document.getElementById('mainNav');
  const menuToggle = document.getElementById('menuToggle');

  function activateTab(name, shouldScroll = false) {
    const valid = panels.some(panel => panel.id === `panel-${name}`);
    if (!valid) return;
    panels.forEach(panel => {
      const active = panel.id === `panel-${name}`;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
    tabs.forEach(tab => {
      const active = tab.dataset.tab === name;
      tab.classList.toggle('active', active);
      if (tab.hasAttribute('role') && tab.getAttribute('role') === 'tab') {
        tab.setAttribute('aria-selected', String(active));
      }
    });
    nav?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', '메뉴 열기');
    if (shouldScroll && window.matchMedia('(max-width: 760px)').matches) {
      document.querySelector('.content-shell')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  tabs.forEach(tab => tab.addEventListener('click', () => activateTab(tab.dataset.tab, true)));
  document.querySelectorAll('[data-go]').forEach(button => {
    button.addEventListener('click', () => {
      activateTab(button.dataset.go, true);
    });
  });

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

  // 키보드 좌우 방향키로 탭을 이동할 수 있도록 지원
  document.querySelectorAll('.mobile-tab[role="tab"]').forEach((tab, index, list) => {
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const delta = event.key === 'ArrowRight' ? 1 : -1;
      const next = list[(index + delta + list.length) % list.length];
      next.focus();
      activateTab(next.dataset.tab);
    });
  });
})();

// 학생회 인스타그램 계정 연결: 실제 계정 주소를 입력하면 버튼이 자동 활성화됩니다.
const STUDENT_COUNCIL_INSTAGRAM_URL = 'https://www.instagram.com/khcu_japan/';
const studentCouncilLink = document.getElementById('studentCouncilInstagram');
if (studentCouncilLink && STUDENT_COUNCIL_INSTAGRAM_URL.trim()) {
  studentCouncilLink.href = STUDENT_COUNCIL_INSTAGRAM_URL.trim();
  studentCouncilLink.target = '_blank';
  studentCouncilLink.rel = 'noopener noreferrer';
  studentCouncilLink.removeAttribute('aria-disabled');
  studentCouncilLink.removeAttribute('tabindex');
  const note = studentCouncilLink.querySelector('span');
  if (note) note.textContent = 'Instagram 바로가기 ↗';
}
