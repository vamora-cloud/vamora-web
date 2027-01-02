(() => {
  const subject = document.querySelector('#contact-form select[name="subject"]');
  if (subject) { const option = document.createElement('option'); option.value = 'Brewdesk enquiry'; option.textContent = 'Brewdesk enquiry'; subject.appendChild(option); }
  const base = 'https://ursniicqtohkwnmqegdf.supabase.co/storage/v1/object/public/brewdesk-releases/';
  const fallback = { version: '0.3.14', size: 39381504, sha256: '', notes: [], fallback: true };
  const render = release => {
    document.querySelectorAll('.brew-download').forEach(a => { a.href = `${base}Brewdesk-${release.version}.exe`; });
    document.querySelectorAll('[data-release-version]').forEach(el => { el.textContent = `VERSION ${release.version}${release.fallback ? ' · FALLBACK' : ' · MANIFEST UNVERIFIED'}`; });
    document.querySelectorAll('[data-release-size]').forEach(el => { el.textContent = `${(release.size / 1000000).toFixed(2)} MB`; });
    document.querySelectorAll('[data-release-hash]').forEach(el => { el.textContent = release.sha256 || 'Not available offline'; });
    document.querySelectorAll('[data-release-notes]').forEach(el => { el.replaceChildren(); if (!release.notes.length) { el.textContent = 'Release notes are unavailable. Check again when online.'; return; } const ul = document.createElement('ul'); release.notes.forEach(note => { const li = document.createElement('li'); li.textContent = note; ul.appendChild(li); }); el.appendChild(ul); });
  };
  render(fallback);
  fetch(`${base}latest.json`, { cache: 'no-store' }).then(response => { if (!response.ok) throw Error('Manifest unavailable'); return response.json(); }).then(data => {
    if (typeof data.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(data.version) || !Number.isSafeInteger(data.size) || data.size <= 0 || !/^[a-f0-9]{64}$/i.test(data.sha256)) throw Error('Invalid manifest');
    render({ version: data.version, size: data.size, sha256: data.sha256, notes: Array.isArray(data.notes) ? data.notes.filter(n => typeof n === 'string').slice(0, 20) : [], fallback: false });
  }).catch(() => {});
})();
