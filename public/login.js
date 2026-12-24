const say = { wrong: 'That password isn’t right.', wait: 'Too many tries. Wait 15 minutes, then try again.', not_set_up: 'No password is set yet. In Cloudflare, add a secret named ADMIN_PASSWORD with at least 10 characters.' };
document.getElementById('f').onsubmit = async e => {
  e.preventDefault();
  const out = document.getElementById('e'); out.textContent = '';
  try {
    const r = await fetch('/api/login', { method: 'POST', body: JSON.stringify({ password: document.getElementById('p').value }) });
    if (r.ok) return void (location.href = '/#studio');
    out.textContent = say[(await r.json()).error] || 'That didn’t work. Try again.';
  } catch { out.textContent = 'Can’t connect just now. Try again.'; }
};
