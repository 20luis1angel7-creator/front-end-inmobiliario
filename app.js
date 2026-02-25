// js/app.js — navegación e inicio

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.onclick = () => {
    const page = btn.dataset.page;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${page}`).classList.add('active');
    if (page === 'properties') loadProperties();
    if (page === 'leads')      loadLeads();
  };
});

// Cierra modales al click fuera
document.querySelectorAll('.overlay').forEach(o => {
  o.onclick = e => { if (e.target === o) o.classList.remove('open'); };
});

// Carga inicial
loadProperties();
