(() => {
  const filterBar = document.querySelector('.dashboard-filters');
  const filters = [...filterBar.querySelectorAll('[data-tool-filter]')];
  const cards = [...document.querySelectorAll('#dashboard-tool-grid .portal-card')];
  const status = document.getElementById('dashboard-filter-status');

  filters.forEach(button => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;

      const filter = button.dataset.toolFilter;
      let visibleCount = 0;
      filters.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
      cards.forEach(card => {
        card.hidden = filter !== 'all' && card.dataset.toolGroup !== filter;
        if (!card.hidden) visibleCount += 1;
      });
      status.textContent = `แสดง ${visibleCount} จาก ${cards.length} เครื่องมือ`;
    });
  });

  filterBar.hidden = false;
})();
