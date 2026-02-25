// js/properties.js

async function loadProperties() {
  const el = document.getElementById('properties-list');
  try {
    const list = await PropertiesAPI.getAll();
    if (!list.length) {
      el.innerHTML = `<div class="empty"><div class="empty-icon">🏠</div><p>Sin propiedades. Crea la primera.</p></div>`;
      return;
    }
    el.innerHTML = list.map(p => `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">${p.title}</div>
            <div class="card-sub">${p.address}</div>
          </div>
          <div class="card-actions">
            <span class="badge badge-${p.status}">${p.status}</span>
            <button class="btn btn-ghost btn-sm" onclick="openStatusModal('${p.id}','${p.status}')">
              Cambiar estado
            </button>
          </div>
        </div>
        <div class="card-price">${fmtPrice(p.price)}</div>
      </div>`).join('');
  } catch (e) {
    el.innerHTML = `<div class="empty"><p style="color:var(--danger)">❌ ${e.message}<br><small>¿Está corriendo el backend?</small></p></div>`;
  }
}

function openStatusModal(id, current) {
  document.getElementById('status-id').value = id;
  document.getElementById('status-value').value = current;
  document.getElementById('status-by').value = '';
  openModal('modal-status');
}

// Nueva propiedad
document.getElementById('btn-open-prop-modal').onclick = () => {
  ['p-title','p-address','p-price'].forEach(id => document.getElementById(id).value = '');
  openModal('modal-property');
};
document.getElementById('btn-cancel-prop').onclick = () => closeModal('modal-property');
document.getElementById('btn-save-prop').onclick = async () => {
  const title   = document.getElementById('p-title').value.trim();
  const address = document.getElementById('p-address').value.trim();
  const price   = parseFloat(document.getElementById('p-price').value);
  if (!title || !address || !price) { toast('Completa todos los campos', 'err'); return; }
  try {
    await PropertiesAPI.create({ title, address, price });
    closeModal('modal-property');
    toast('Propiedad creada ✓');
    loadProperties();
  } catch (e) { toast(e.message, 'err'); }
};

// Cambiar estado
document.getElementById('btn-cancel-status').onclick = () => closeModal('modal-status');
document.getElementById('btn-save-status').onclick = async () => {
  const id     = document.getElementById('status-id').value;
  const status = document.getElementById('status-value').value;
  const by     = document.getElementById('status-by').value.trim();
  if (!by) { toast('Indica quién realiza el cambio', 'err'); return; }
  try {
    await PropertiesAPI.patchStatus(id, { status, changedBy: by });
    closeModal('modal-status');
    toast(`Estado → ${status} ✓`);
    loadProperties();
  } catch (e) { toast(e.message, 'err'); }
};
