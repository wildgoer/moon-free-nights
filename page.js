const $ = id => document.getElementById(id);
function show() {
  const lat = +$('lat').value, lon = +$('lon').value, n = Math.min(52, Math.max(1, +$('n').value || 12));
  const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + (6 - d.getDay()));
  const rows = [];
  for (let i = 0; i < n; i++) rows.push(MoonFree.night(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7 * i, 12), lat, lon));
  const hrs = r => r.dark ? r.dark[2] : 0, top = Math.max(...rows.map(hrs));
  $('out').replaceChildren(...rows.map(r => {
    const tr = document.createElement('tr'); if (top && hrs(r) > top - 0.5) tr.className = 'best';
    const core = r.core ? ((r.core[1] - r.core[0]) / 36e5).toFixed(1) + ' hours' : 'No';
    [r.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), hrs(r).toFixed(1), Math.round(r.moon * 100) + '%', core]
      .forEach(t => tr.insertCell().textContent = t);
    return tr;
  }));
}
$('f').addEventListener('submit', e => { e.preventDefault(); show(); });
show();
