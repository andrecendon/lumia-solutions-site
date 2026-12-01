// Shared "Book an intro call" panel. Any element with [data-contact] opens it.
// Works without a desktop mail app: Gmail web compose, mail app, or copy the address.
(() => {
  const EMAIL = 'info@lumia-labs.com';
  const SUBJECT = 'Intro call with Lumia';
  const BODY = 'Hi Lumia,\n\nWe are [company], about [number] people. We would like a 30-minute intro call.\n\nBest times for us:\n';
  const enc = encodeURIComponent;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${enc(SUBJECT)}&body=${enc(BODY)}`;
  const outlook = `https://outlook.office.com/mail/deeplink/compose?to=${EMAIL}&subject=${enc(SUBJECT)}&body=${enc(BODY)}`;
  const mailto = `mailto:${EMAIL}?subject=${enc(SUBJECT)}&body=${enc(BODY)}`;

  const css = `
  .lc-back{position:fixed;inset:0;z-index:1000;background:rgba(10,8,7,.55);backdrop-filter:blur(6px);display:grid;place-items:center;padding:20px;opacity:0;pointer-events:none;transition:opacity .3s}
  .lc-back.open{opacity:1;pointer-events:auto}
  .lc{width:min(100%,440px);background:var(--lc-bg,#fff);color:var(--lc-fg,#111);border-radius:var(--lc-r,4px);padding:36px 32px 28px;font-family:var(--lc-font,inherit);transform:translateY(14px);transition:transform .4s cubic-bezier(.2,.8,.2,1);position:relative}
  .lc-back.open .lc{transform:none}
  .lc h2{margin:0 0 8px;font-size:28px;line-height:1.1;font-weight:var(--lc-hw,500);letter-spacing:-.02em}
  .lc p{margin:0 0 24px;opacity:.7;font-size:15px;line-height:1.5}
  .lc a,.lc button.lc-b{display:flex;justify-content:space-between;align-items:center;width:100%;padding:15px 0;border:0;border-top:1px solid var(--lc-line,rgba(0,0,0,.12));background:none;color:inherit;font:inherit;font-size:16px;text-decoration:none;cursor:pointer;text-align:left}
  .lc a:hover,.lc button.lc-b:hover{color:var(--lc-accent,#FF6B00)}
  .lc a span,.lc button.lc-b span{opacity:.5;font-size:14px}
  .lc .lc-x{position:absolute;top:14px;right:14px;width:36px;height:36px;border:0;background:none;color:inherit;font-size:22px;cursor:pointer;opacity:.6}
  .lc .lc-mail{font-size:13px;opacity:.55;margin-top:14px;border-top:1px solid var(--lc-line,rgba(0,0,0,.12));padding-top:14px}`;
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  const back = document.createElement('div');
  back.className = 'lc-back';
  back.innerHTML = `
    <div class="lc" role="dialog" aria-modal="true" aria-labelledby="lc-t">
      <button class="lc-x" aria-label="Close">×</button>
      <h2 id="lc-t">Book an intro call</h2>
      <p>30 minutes, no slides. Tell us how your team works and we reply within one working day.</p>
      <a href="${gmail}" target="_blank" rel="noopener">Write with Gmail <span>↗</span></a>
      <a href="${outlook}" target="_blank" rel="noopener">Write with Outlook <span>↗</span></a>
      <a href="${mailto}">Open my mail app <span>→</span></a>
      <button class="lc-b" type="button" data-copy>Copy our address <span>${EMAIL}</span></button>
    </div>`;
  document.body.appendChild(back);

  const open = e => { e.preventDefault(); back.classList.add('open'); back.querySelector('a').focus(); };
  const close = () => back.classList.remove('open');
  document.querySelectorAll('[data-contact]').forEach(el => el.addEventListener('click', open));
  back.addEventListener('click', e => { if (e.target === back) close(); });
  back.querySelector('.lc-x').addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  const copy = back.querySelector('[data-copy]');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(EMAIL); } catch { prompt('Our address:', EMAIL); return; }
    copy.querySelector('span').textContent = 'Copied ✓';
    setTimeout(() => (copy.querySelector('span').textContent = EMAIL), 1800);
  });
})();
