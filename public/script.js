// === AUTENTICACIÓN ===
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user') || 'null');

if (token && user) {
  document.getElementById('loginBtn').innerHTML = `<i class="fas fa-user"></i> ${user.nombre.split(' ')[0]}`;
}

// Modal
const modal = document.getElementById('authModal');
document.getElementById('loginBtn').onclick = () => modal.style.display = 'flex';
document.querySelector('.close-modal').onclick = () => modal.style.display = 'none';

// Tabs
document.querySelectorAll('.auth-tabs button').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.auth-tabs button').forEach(b => b.classList.remove('tab-active'));
    btn.classList.add('tab-active');
    document.getElementById('loginForm').style.display = btn.dataset.tab === 'login' ? 'block' : 'none';
    document.getElementById('registerForm').style.display = btn.dataset.tab === 'register' ? 'block' : 'none';
  };
});

// Login
document.getElementById('loginForm').onsubmit = async (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail');
  const password = document.getElementById('loginPassword');
  const res = await fetch('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: email.value, password: password.value })
  });
  const data = await res.json();
  if (data.token) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user || { nombre: email.value.split('@')[0], email: email.value }));
    location.reload();
  } else {
    alert(data.error || 'Error de inicio de sesión');
  }
};

// Registro
document.getElementById('registerForm').onsubmit = async (e) => {
  e.preventDefault();
  const nombre = document.getElementById('registerNombre').value;
  const apellidos = document.getElementById('registerApellidos').value;
  const email = document.getElementById('registerEmail').value;
  const password = document.getElementById('registerPassword').value;
  const nombreCompleto = `${nombre} ${apellidos}`;
  
  if (password.length < 8) {
    alert('La contraseña debe tener al menos 8 caracteres');
    return;
  }
  
  const res = await fetch('/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      nombre: nombreCompleto, 
      email: email, 
      password: password 
    })
  });
  
  const data = await res.json();
  if (data.message) {
    alert('Registro exitoso. Por favor inicia sesión.');
    document.querySelector('.auth-tabs button[data-tab="login"]').click();
    e.target.reset();
  } else {
    alert(data.error || 'Error en el registro');
  }
};

// === FORMULARIO TRÁMITE ===
const form = document.getElementById('tramiteForm');
const charCount = document.getElementById('charCount');
document.getElementById('descripcion').oninput = function() {
  charCount.textContent = this.value.length;
};

// Subida de archivos
const fileInput = document.getElementById('archivos');
const fileList = document.getElementById('fileList');
fileInput.onchange = () => {
  fileList.innerHTML = '';
  Array.from(fileInput.files).forEach(file => {
    const div = document.createElement('div');
    div.textContent = `${file.name} (${(file.size/1024/1024).toFixed(2)} MB)`;
    fileList.appendChild(div);
  });
};

form.onsubmit = async (e) => {
  e.preventDefault();
  const submitBtn = document.getElementById('submitBtn');
  const loader = submitBtn.querySelector('.loader');
  const text = submitBtn.querySelector('.text');
  text.style.display = 'none';
  loader.style.display = 'inline-block';

  const formData = new FormData();
  formData.append('tipo', document.getElementById('tipo').value);
  formData.append('descripcion', document.getElementById('descripcion').value);
  formData.append('urgencia', document.querySelector('input[name="urgencia"]:checked').value);
  Array.from(fileInput.files).forEach(file => formData.append('archivos', file));

  const res = await fetch('/tramites', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}` },
    body: formData
  });

  const data = await res.json();
  const msg = document.getElementById('formMessage');
  msg.style.display = 'block';
  msg.className = `message-gov ${data.message ? 'success' : 'error'}`;
  msg.textContent = data.message || data.error;

  text.style.display = 'inline';
  loader.style.display = 'none';
  if (data.message) {
    form.reset();
    cargarTramites();
  }
};

// === CARGAR TRÁMITES ===
async function cargarTramites() {
  if (!token) return;
  try {
    const res = await fetch('/tramites', { headers: { 'Authorization': `Bearer ${token}` } });
    if (!res.ok) {
      if (res.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        location.reload();
        return;
      }
      throw new Error('Error al cargar trámites');
    }
    const tramites = await res.json();
  const list = document.getElementById('tramitesList');
  const empty = document.getElementById('emptyState');
  list.innerHTML = '';
  if (tramites.length === 0) {
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';
  tramites.forEach(t => {
    const card = document.createElement('div');
    card.className = `tramite-card ${t.prioridad ? 'critico' : ''}`;
    card.innerHTML = `
      <div class="tramite-header">
        <strong>#${t.id} - ${t.tipo.replace(/_/g, ' ')}</strong>
        <span class="estado ${t.estado}">${t.estado}</span>
      </div>
      <p>${t.descripcion.substring(0, 100)}...</p>
      <small>Enviado: ${new Date(t.fecha_creacion).toLocaleString()}</small>
    `;
    list.appendChild(card);
  });
  } catch (error) {
    console.error('Error cargando trámites:', error);
  }
}

cargarTramites();