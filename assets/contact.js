// Every [data-contact] button opens Lumia's Google Calendar booking page
// (30-minute intro call, Google Meet link created on booking).
(() => {
  const BOOKING = 'https://calendar.app.google/G11PHoTLP9AAjmXv7';
  document.querySelectorAll('[data-contact]').forEach(el => {
    el.setAttribute('href', BOOKING);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });
})();
