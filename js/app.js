/* Generic CRUD engine: renders list, detail, create/edit form for every module. */
const PAGE_SIZE = 5;
const state = { module: null, page: 1, search: '', sort: null, asc: true };

function esc(s) { const d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }
function toast(msg, isError) {
  const t = document.createElement('div');
  t.className = 'toast' + (isError ? ' error' : '');
  t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

/* ---------- sidebar ---------- */
function buildSidebar() {
  const nav = document.getElementById('sideNav');
  const groups = {};
  MODULES.forEach(m => { (groups[m.group] = groups[m.group] || []).push(m); });
  let html = '<h2>CloudiSchool</h2><a href="#/dashboard">Dashboard</a>';
  for (const g in groups) {
    html += `<div class="group">${esc(g)}</div>`;
    groups[g].forEach(m => { html += `<a href="#/${m.key}" data-key="${m.key}">${esc(m.label)}</a>`; });
  }
  nav.innerHTML = html;
}

/* ---------- router ---------- */
function route() {
  const hash = location.hash || '#/dashboard';
  const parts = hash.slice(2).split('/');
  if (parts[0] === 'dashboard') return renderDashboard();
  const m = moduleConfig(parts[0]);
  if (!m) return renderDashboard();
  if (parts[1] === 'new') return renderForm(m, null);
  if (parts[1] === 'edit' && parts[2]) return renderForm(m, Number(parts[2]));
  if (parts[1] === 'view' && parts[2]) return renderDetail(m, Number(parts[2]));
  renderList(m);
}
window.addEventListener('hashchange', route);

/* ---------- list ---------- */
function renderList(m) {
  state.module = m; state.page = 1;
  document.querySelectorAll('#sideNav a').forEach(a => a.classList.toggle('active', a.dataset.key === m.key));
  const el = document.getElementById('view');
  el.innerHTML = `
    <div class="topbar"><h1>${esc(m.label)}</h1>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${m.readOnly ? '' : '<a class="btn" href="#/' + m.key + '/new">Add new</a>'}
      </div></div>
    <div class="toolbar">
      <label class="sr-only" for="q" style="position:absolute;left:-9999px">Search</label>
      <input id="q" type="search" placeholder="Search" style="flex:1;min-width:160px">
    </div>
    <div id="listBody"></div>`;
  document.getElementById('q').addEventListener('input', e => { state.search = e.target.value.toLowerCase(); state.page = 1; drawTable(m); });
  drawTable(m);
}

function drawTable(m) {
  let rows = list(m.key);
  if (state.search) rows = rows.filter(r => JSON.stringify(r).toLowerCase().includes(state.search));
  if (state.sort) rows = rows.slice().sort((a, b) => (a[state.sort] > b[state.sort] ? 1 : -1) * (state.asc ? 1 : -1));
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  if (state.page > pages) state.page = pages;
  const pageRows = rows.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);
  const body = document.getElementById('listBody');
  if (!rows.length) {
    body.innerHTML = `<div class="card empty"><p>No records yet.</p>${m.readOnly ? '' : '<a class="btn" href="#/' + m.key + '/new">Create the first record</a>'}</div>`;
    return;
  }
  let html = '<div class="table-wrap"><table><thead><tr>';
  m.cols.forEach(c => html += `<th><a href="#" data-sort="${c}" style="text-decoration:none;color:inherit">${esc(fieldLabel(m, c))}</a></th>`);
  html += '<th>Actions</th></tr></thead><tbody>';
  pageRows.forEach(r => {
    html += '<tr>';
    m.cols.forEach(c => {
      let v = r[c];
      if (m.key === 'fee_challans' && c === 'status') v += ' — PKR ' + challanTotal(r).toLocaleString();
      html += `<td>${esc(v)}</td>`;
    });
    html += `<td style="white-space:nowrap">
      <a href="#/${m.key}/view/${r.id}">View</a> `;
    if (!m.readOnly) html += `<a href="#/${m.key}/edit/${r.id}">Edit</a> `;
    if (m.immutable) html += `<button class="btn warn cancel-btn" data-id="${r.id}">Cancel</button>`;
    else if (!m.readOnly) html += `<button class="btn danger del-btn" data-id="${r.id}">Delete</button>`;
    html += '</td></tr>';
  });
  html += `</tbody></table></div>
    <div class="pager"><button id="prev" class="btn ghost" ${state.page === 1 ? 'disabled' : ''}>Previous</button>
    <span>Page ${state.page} of ${pages} (${rows.length} records)</span>
    <button id="next" class="btn ghost" ${state.page === pages ? 'disabled' : ''}>Next</button></div>`;
  body.innerHTML = html;
  body.querySelectorAll('[data-sort]').forEach(a => a.onclick = e => {
    e.preventDefault(); state.sort = a.dataset.sort; state.asc = !state.asc; drawTable(m);
  });
  body.querySelectorAll('.del-btn').forEach(b => b.onclick = () => confirmDelete(m, Number(b.dataset.id)));
  body.querySelectorAll('.cancel-btn').forEach(b => b.onclick = () => cancelFlow(m, Number(b.dataset.id)));
  const nav = p => { state.page += p; drawTable(m); };
  body.querySelector('#prev') && (body.querySelector('#prev').onclick = () => nav(-1));
  body.querySelector('#next') && (body.querySelector('#next').onclick = () => nav(1));
}
function fieldLabel(m, n) { const f = m.fields.find(x => x.n === n); return f ? f.l : n; }

function confirmDelete(m, id) {
  modal(`<h2>Delete record</h2><p>This permanently removes record #${id} from ${esc(m.label)}. Continue?</p>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px">
    <button class="btn ghost" id="mNo">Keep it</button><button class="btn danger" id="mYes">Delete</button></div>`);
  document.getElementById('mYes').onclick = () => {
    remove(m.key, id); closeModal(); toast('Record deleted'); logAudit(`Deleted ${m.label} #${id}`); route();
  };
  document.getElementById('mNo').onclick = closeModal;
}
function cancelFlow(m, id) {
  modal(`<h2>${'Cancel / reverse record'}</h2><p>Records in ${esc(m.label)} are never deleted. Give a reason for cancelling or reversing record #${id}.</p>
    <div class="field"><label for="reason">Reason</label><input id="reason" placeholder="e.g. entered by mistake"></div>
    <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn ghost" id="mNo">Close</button>
    <button class="btn warn" id="mYes">Confirm</button></div>`);
  document.getElementById('mYes').onclick = () => {
    const reason = document.getElementById('reason').value.trim();
    if (!reason) { toast('A reason is required', true); return; }
    cancelRecord(m.key, id, reason); closeModal(); toast('Record cancelled'); logAudit(`Cancelled ${m.label} #${id}: ${reason}`); route();
  };
  document.getElementById('mNo').onclick = closeModal;
}

/* ---------- detail ---------- */
function renderDetail(m, id) {
  const r = get(m.key, id);
  const el = document.getElementById('view');
  if (!r) { el.innerHTML = '<div class="card empty">Record not found.</div>'; return; }
  let html = `<div class="topbar"><h1>${esc(m.label)} — record #${id}</h1>
    <div><a class="btn ghost" href="#/${m.key}">Back</a></div></div><div class="card">`;
  m.fields.forEach(f => { html += `<div class="field"><strong>${esc(f.l)}:</strong> ${esc(r[f.n])}</div>`; });
  if (m.key === 'fee_challans') html += `<div class="field"><strong>Computed total:</strong> PKR ${challanTotal(r).toLocaleString()}</div>`;
  html += `<div style="margin-top:16px"><button class="btn" onclick="window.print()">Print</button></div></div>`;
  el.innerHTML = html;
}

/* ---------- form ---------- */
function renderForm(m, id) {
  const r = id ? get(m.key, id) : null;
  const el = document.getElementById('view');
  let html = `<div class="topbar"><h1>${r ? 'Edit' : 'New'} — ${esc(m.label)}</h1>
    <a class="btn ghost" href="#/${m.key}">Cancel</a></div><form id="form" class="card" novalidate>`;
  m.fields.forEach(f => {
    const v = r ? (r[f.n] ?? '') : '';
    const input = f.t === 'select'
      ? `<select name="${f.n}">${f.opts.map(o => `<option ${o === v ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`
      : f.t === 'textarea' ? `<textarea name="${f.n}" rows="3">${esc(v)}</textarea>`
      : `<input name="${f.n}" type="${f.t}" value="${esc(v)}">`;
    html += `<div class="field"><label for="f-${f.n}">${esc(f.l)}${f.req ? ' *' : ''}</label>${input.replace('name=', `id="f-${f.n}" name=`)}<span class="err">This field is required</span></div>`;
  });
  html += `<button class="btn" type="submit">Save</button></form>`;
  el.innerHTML = html;
  document.getElementById('form').onsubmit = e => {
    e.preventDefault();
    const data = {}; let ok = true;
    m.fields.forEach(f => {
      const elF = document.getElementById('f-' + f.n).closest('.field');
      const val = e.target[f.n].value.trim();
      if (f.req && !val) { elF.classList.add('invalid'); ok = false; }
      else elF.classList.remove('invalid');
      data[f.n] = f.t === 'number' ? Number(val) : val;
    });
    if (!ok) { toast('Please fill the required fields', true); return; }
    if (id) { update(m.key, id, data); toast('Record updated'); logAudit(`Updated ${m.label} #${id}`); }
    else { create(m.key, data); toast('Record created'); logAudit(`Created ${m.label}`); }
    location.hash = '#/' + m.key;
  };
}

/* ---------- modal helper ---------- */
function modal(html) {
  const bg = document.createElement('div');
  bg.className = 'modal-bg'; bg.id = 'modalBg';
  bg.innerHTML = `<div class="modal">${html}</div>`;
  bg.addEventListener('click', e => { if (e.target === bg) closeModal(); });
  document.body.appendChild(bg);
  document.getElementById('mNo').onclick = closeModal;
}
function closeModal() { const m = document.getElementById('modalBg'); if (m) m.remove(); }

/* ---------- export / import ---------- */
document.getElementById('exportBtn') && document.getElementById('exportBtn').addEventListener('click', exportJSON);
document.getElementById('importFile') && document.getElementById('importFile').addEventListener('change', e => {
  const f = e.target.files[0]; if (!f) return;
  importJSON(f, (ok, err) => {
    toast(ok ? 'Data imported' : 'Import failed: ' + err, !ok);
    if (ok) route();
  });
});

buildSidebar();
if (!location.hash) location.hash = '#/dashboard';
route();