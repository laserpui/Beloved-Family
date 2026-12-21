(() => {
  const countdown = document.querySelector('[data-new-year-countdown]');
  const motionButton = document.querySelector('.holiday-motion');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const target = Date.parse('2027-01-01T00:00:00+07:00');
  const units = [86400, 3600, 60, 1];
  const fields = countdown.querySelectorAll('[data-time]');
  const status = countdown.querySelector('.holiday-countdown-status');
  let timer;
  let motionPaused = false;

  function updateCountdown() {
    const remaining = Math.max(0, target - Date.now());
    let seconds = Math.ceil(remaining / 1000);

    fields.forEach((field, index) => {
      const value = Math.floor(seconds / units[index]);
      field.textContent = String(value).padStart(2, '0');
      seconds %= units[index];
    });

    if (!remaining) {
      countdown.querySelector('.holiday-countdown-grid').hidden = true;
      status.hidden = false;
      document.body.classList.add('holiday-new-year');
      return;
    }

    timer = window.setTimeout(updateCountdown, remaining % 1000 || 1000);
  }

  function syncMotion() {
    document.body.classList.toggle('holiday-motion-paused', motionPaused);
    motionButton.hidden = motionPreference.matches;
    motionButton.setAttribute('aria-pressed', String(motionPaused));
  }

  motionButton.addEventListener('click', () => {
    motionPaused = !motionPaused;
    syncMotion();
  });
  motionPreference.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', () => {
    window.clearTimeout(timer);
    if (!document.hidden) updateCountdown();
  });

  syncMotion();
  updateCountdown();
})();
