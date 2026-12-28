const menu = document.querySelector('.menu-button');
const nav = document.querySelector('.mobile-nav');
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.textContent = open ? '×' : '☰'; });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = '☰'; }));
const enquiry = document.querySelector('#brew-enquiry');
enquiry.addEventListener('submit', async event => {
  event.preventDefault(); if (!enquiry.reportValidity()) return;
  const status = enquiry.querySelector('.form-status'), button = enquiry.querySelector('button'), endpoint = enquiry.dataset.endpoint;
  if (!endpoint) { status.textContent = 'Online enquiry delivery is not configured yet. Please email vamora.tech@gmail.com directly.'; return; }
  button.disabled = true; button.textContent = 'Sending…'; status.textContent = '';
  try { const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ type: 'Brewdesk enquiry', ...Object.fromEntries(new FormData(enquiry)) }) }); if (!response.ok) throw Error('Submission failed'); enquiry.reset(); status.textContent = 'Thank you. Your enquiry has been sent.'; } catch { status.textContent = 'We could not send your enquiry. Please email vamora.tech@gmail.com directly.'; } finally { button.disabled = false; button.textContent = 'Send enquiry ↗'; }
});
