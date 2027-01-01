const say = { wrong: 'That password isn’t right.', wait: 'Too many tries. Wait 15 minutes, then try again.', too_short: 'ADMIN_PASSWORD in Cloudflare is shorter than 10 characters. Change it to a longer one, then deploy.',
  not_set_up: 'No password is set yet. In Cloudflare, open this Worker’s Settings, then Variables and Secrets (not the ones under Build). Add a secret named ADMIN_PASSWORD with at least 10 characters, then deploy.' };
document.getElementById('f').onsubmit = async e => {
  e.preventDefault();
  const out = document.getElementById('e'); out.textContent = '';
  try {
    const r = await fetch('/api/login', { method: 'POST', body: JSON.stringify({ password: document.getElementById('p').value }) });
    if (r.ok) return void (window.signedIn ? window.signedIn() : (location.href = '/admin' + location.search + location.hash)); // /new stays where it is
    out.textContent = say[(await r.json()).error] || 'That didn’t work. Try again.';
  } catch { out.textContent = 'Can’t connect just now. Try again.'; }
};
