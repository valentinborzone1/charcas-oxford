(() => {
  const list = document.getElementById('market-list');
  const markets = [...list.children].map((li) => ({ el: li, ...li.dataset }));
  const byDate = Object.fromEntries(markets.map((m) => [m.date, m]));
  const months = [...new Set(markets.map((m) => m.date.slice(0, 7)))];
  const grid = document.getElementById('cal-grid'), title = document.getElementById('cal-title');
  const card = document.getElementById('market-card');
  const prev = document.getElementById('cal-prev'), next = document.getElementById('cal-next');

  if (!markets.length) {
    card.innerHTML = '<p class="kicker">Market days</p><h2>New dates coming soon</h2>';
    document.getElementById('cal').hidden = true;
    return;
  }
  const today = new Date().toISOString().slice(0, 10);
  let selected = (markets.find((m) => m.date >= today) || markets[0]).date;
  let view = selected.slice(0, 7);

  const parse = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const fmt = (iso, o) => parse(iso).toLocaleDateString('en-GB', o);

  function renderCard() {
    const m = byDate[selected];
    card.innerHTML = `
      <p class="kicker">Market day</p>
      <h2>${fmt(m.date, { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
      <dl>
        <div><dt>Time</dt><dd>${m.time}</dd></div>
        <div><dt>Where</dt><dd><b>${m.venue}</b><br>${m.address}</dd></div>
      </dl>
      <a class="btn" href="${m.maps}" target="_blank" rel="noopener">Get directions <span>&rarr;</span></a>`;
    markets.forEach((x) => x.el.classList.toggle('on', x.date === selected));
  }

  function renderCal() {
    const [y, mo] = view.split('-').map(Number);
    title.textContent = new Date(y, mo - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    const lead = (new Date(y, mo - 1, 1).getDay() + 6) % 7;
    const days = new Date(y, mo, 0).getDate();
    grid.innerHTML = '';
    for (let i = 0; i < lead; i++) grid.appendChild(document.createElement('span'));
    for (let d = 1; d <= days; d++) {
      const iso = `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const m = byDate[iso];
      if (m) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'day market' + (iso === selected ? ' sel' : '');
        b.textContent = d;
        b.setAttribute('aria-label', `${fmt(iso, { weekday: 'long', day: 'numeric', month: 'long' })}, market at ${m.venue}`);
        b.onclick = () => { selected = iso; renderCal(); renderCard(); };
        grid.appendChild(b);
      } else {
        const s = document.createElement('span'); s.className = 'day'; s.textContent = d;
        if (iso === today) s.classList.add('today');
        grid.appendChild(s);
      }
    }
    const i = months.indexOf(view);
    prev.disabled = i <= 0; next.disabled = i >= months.length - 1;
  }

  prev.onclick = () => { view = months[months.indexOf(view) - 1]; renderCal(); };
  next.onclick = () => { view = months[months.indexOf(view) + 1]; renderCal(); };
  markets.forEach((m) => m.el.addEventListener('click', () => { selected = m.date; view = m.date.slice(0, 7); renderCal(); renderCard(); card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }));
  renderCal(); renderCard();
})();