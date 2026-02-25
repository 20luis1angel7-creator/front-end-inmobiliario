// js/api.js — comunicación con el backend

function getBase() {
  return document.getElementById('apiBase').value.replace(/\/$/, '');
}

async function http(path, opts = {}) {
  const res = await fetch(getBase() + path, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Error ' + res.status);
  return data;
}

const PropertiesAPI = {
  getAll:      ()         => http('/properties'),
  create:      (b)        => http('/properties', { method: 'POST', body: JSON.stringify(b) }),
  patchStatus: (id, b)    => http(`/properties/${id}/status`, { method: 'PATCH', body: JSON.stringify(b) }),
};

const LeadsAPI = {
  getAll:         ()      => http('/leads'),
  getById:        (id)    => http(`/leads/${id}`),
  create:         (b)     => http('/leads', { method: 'POST', body: JSON.stringify(b) }),
  addInteraction: (id, b) => http(`/leads/${id}/interactions`, { method: 'POST', body: JSON.stringify(b) }),
  patchStatus:    (id, b) => http(`/leads/${id}/status`, { method: 'PATCH', body: JSON.stringify(b) }),
};

// UTILS
function toast(msg, type = 'ok') {
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = msg;
  document.getElementById('toasts').appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

function fmtPrice(n) {
  return 'RD$ ' + Number(n).toLocaleString('es-DO');
}

function fmtDate(iso) {
  return new Date(iso).toLocaleString('es-DO', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}
