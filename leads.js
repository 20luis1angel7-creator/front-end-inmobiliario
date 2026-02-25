// js/leads.js

async function loadLeads() {
  const el = document.getElementById('leads-list');
  try {
    const list = await LeadsAPI.getAll();
    if (!list.length) {
      el.innerHTML = `<div class="empty"><div class="empty-icon">👥</div><p>Sin leads. Crea el primero.</p></div>`;
      return;
    }
    el.innerHTML = list.map(l => `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">${l.name}</div>
            <div class="card-sub">${l.email} · ${l.interactions.length} interacción(es)</div>
          </div>
          <div class="card-actions">
            <span class="badge badge-${l.status}">${l.status}</span>
            <button class="btn btn-ghost btn-sm" onclick="openLeadDetail('${l.id}')">
              Ver detalle
            </button>
          </div>
        </div>
        <div class="card-price">${fmtPrice(l.budget)}</div>
      </div>`).join('');
  } catch (e) {
    el.innerHTML = `<div class="empty"><p style="color:var(--danger)">❌ ${e.message}</p></div>`;
  }
}

async function openLeadDetail(id) {
  try {
    const l = await LeadsAPI.getById(id);
    document.getElementById('d-id').value      = l.id;
    document.getElementById('d-name').textContent   = l.name;
    document.getElementById('d-email').textContent  = l.email;
    document.getElementById('d-budget').textContent = fmtPrice(l.budget);
    document.getElementById('d-created').textContent = fmtDate(l.createdAt);
    document.getElementById('d-count').textContent  = l.interactions.length;
    document.getElementById('d-status').value = l.status;
    const badge = document.getElementById('d-badge');
    badge.className = `badge badge-${l.status}`;
    badge.textContent = l.status;
    renderTimeline(l.interactions);
    document.getElementById('d-note').value = '';
    openModal('modal-lead-detail');
  } catch (e) { toast(e.message, 'err'); }
}

function renderTimeline(items) {
  const el = document.getElementById('d-timeline');
  if (!items.length) {
    el.innerHTML = `<div class="timeline"><p class="muted" style="padding:10px 0">Sin interacciones aún.</p></div>`;
    return;
  }
  el.innerHTML = `<div class="timeline">` +
    [...items].reverse().map(i => `
      <div class="tl-item">
        <p class="tl-note">${i.note}</p>
        <p class="tl-date">${fmtDate(i.createdAt)}</p>
      </div>`).join('') +
    `</div>`;
}

// Nuevo lead
document.getElementById('btn-open-lead-modal').onclick = () => {
  ['l-name','l-email','l-budget'].forEach(id => document.getElementById(id).value = '');
  openModal('modal-lead');
};
document.getElementById('btn-cancel-lead').onclick = () => closeModal('modal-lead');
document.getElementById('btn-save-lead').onclick = async () => {
  const name   = document.getElementById('l-name').value.trim();
  const email  = document.getElementById('l-email').value.trim();
  const budget = parseFloat(document.getElementById('l-budget').value);
  if (!name || !email || !budget) { toast('Completa todos los campos', 'err'); return; }
  try {
    await LeadsAPI.create({ name, email, budget });
    closeModal('modal-lead');
    toast('Lead creado ✓');
    loadLeads();
  } catch (e) { toast(e.message, 'err'); }
};

// Agregar interacción
document.getElementById('btn-add-note').onclick = async () => {
  const id   = document.getElementById('d-id').value;
  const note = document.getElementById('d-note').value.trim();
  if (!note) { toast('Escribe una nota', 'err'); return; }
  try {
    await LeadsAPI.addInteraction(id, { note });
    toast('Interacción agregada ✓');
    await openLeadDetail(id);
    loadLeads();
  } catch (e) { toast(e.message, 'err'); }
};

// Cambiar estado lead
document.getElementById('btn-update-status').onclick = async () => {
  const id     = document.getElementById('d-id').value;
  const status = document.getElementById('d-status').value;
  try {
    await LeadsAPI.patchStatus(id, { status });
    toast(`Estado → ${status} ✓`);
    await openLeadDetail(id);
    loadLeads();
  } catch (e) { toast(e.message, 'err'); }
};

document.getElementById('btn-close-detail').onclick = () => closeModal('modal-lead-detail');
