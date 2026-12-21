(() => {
  // Asia/Bangkok is UTC+07:00 throughout these fixed campaign dates.
  const christmasStart = Date.parse('2026-12-21T00:00:00+07:00');
  const countdownStart = Date.parse('2026-12-26T00:00:00+07:00');
  const newYear = Date.parse('2027-01-01T00:00:00+07:00');
  const campaignEnd = Date.parse('2027-01-06T00:00:00+07:00');
  const storageKey = 'beloved-family.seasonal-theme';
  const modes = ['auto', 'christmas', 'new-year', 'original'];
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const theme = document.getElementById('season-theme');
  const effects = document.getElementById('season-effects');
  const label = document.querySelector('.holiday-brand');
  const countdown = document.querySelector('.holiday-countdown-grid');
  const countdownTitle = document.querySelector('.holiday-countdown-title');
  const greeting = document.querySelector('.holiday-countdown-status');
  const fields = [...countdown.querySelectorAll('[data-time]')];
  const units = [86400, 3600, 60, 1];

  let saved;
  let timer;
  try { saved = JSON.parse(window.localStorage.getItem(storageKey)); } catch {}
  theme.value = modes.includes(saved?.mode) ? saved.mode : 'auto';
  effects.checked = saved?.effects !== false;

  function refresh() {
    window.clearTimeout(timer);
    const now = Date.now();
    const auto = now < christmasStart || now >= campaignEnd
      ? 'original' : now < countdownStart ? 'christmas' : 'new-year';
    const palette = theme.value === 'auto' ? auto : theme.value;
    const festive = palette !== 'original';
    const celebrating = now >= newYear;

    document.body.dataset.season = palette;
    document.body.classList.toggle('holiday-theme', festive);
    document.body.classList.toggle('holiday-new-year', festive && celebrating);
    document.body.classList.toggle('holiday-effects-off', motion.matches || !effects.checked);
    label.textContent = palette === 'christmas' ? 'Beloved Family · Christmas' :
      celebrating ? 'Beloved Family · Happy New Year' : 'Beloved Family · New Year Countdown';
    countdown.hidden = countdownTitle.hidden = celebrating;
    greeting.hidden = !celebrating;

    if (festive && !celebrating) {
      let seconds = Math.ceil((newYear - now) / 1000);
      fields.forEach((field, index) => {
        const value = String(Math.floor(seconds / units[index])).padStart(2, '0');
        if (field.textContent !== value) field.textContent = value;
        seconds %= units[index];
      });
    }

    if (document.hidden) return;
    const nextBoundary = [christmasStart, countdownStart, newYear, campaignEnd].find(date => date > now);
    const nextUpdate = festive && !celebrating ? 1000 - (now % 1000) : 60000;
    if ((festive && !celebrating) || nextBoundary) {
      timer = window.setTimeout(refresh, Math.min(nextUpdate, nextBoundary ? nextBoundary - now : Infinity));
    }
  }

  function save() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ mode: theme.value, effects: effects.checked }));
    } catch {}
    refresh();
  }

  theme.addEventListener('change', save);
  effects.addEventListener('change', save);
  motion.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('pageshow', refresh);
  refresh();
  document.querySelector('.season-settings').hidden = false;
})();
