// Cargar variables de entorno desde la raíz del proyecto
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// === DEBUG: VERIFICAR SI SE LEE .env ===
console.log('=== VERIFICACIÓN DE .env ===');
console.log('GEMINI_API_KEY:', process.env.GEMINI_API_KEY ? `✅ CARGADA (${process.env.GEMINI_API_KEY.substring(0, 15)}...)` : '❌ FALTANTE');
console.log('DB_NAME:', process.env.DB_NAME || '❌ NO DEFINIDA');
console.log('DB_USER:', process.env.DB_USER || '❌ NO DEFINIDA');
console.log('DB_PASS:', process.env.DB_PASS ? '✅ CONFIGURADA' : '❌ FALTANTE');
console.log('PORT:', process.env.PORT || '3000 (por defecto)');
console.log('============================');
const express = require('express');
const mysql = require('mysql2');
const nodemailer = require('nodemailer');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const db = require('./db');  // Conexión DB

const app = express();

// Middlewares (orden importante)
app.use(cors()); // CORS primero
app.use(express.json()); // Parsear JSON
app.use(express.urlencoded({ extended: true })); // Parsear FormData
app.use(express.static('public')); // Servir archivos estáticos

// Configurar multer para subida de archivos
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Solo se permiten archivos PDF, JPG y PNG'));
  }
});

// Función de priorización inteligente (sin dependencias nativas)
function calcularPrioridad(tipo, urgencia) {
  // Sistema de puntuación simple pero efectivo
  let puntuacion = 0;
  
  // Tipo de trámite (emergencias tienen mayor peso)
  if (tipo === 'emergencia') {
    puntuacion += 50;
  } else if (tipo === 'denuncia') {
    puntuacion += 30;
  } else if (tipo === 'licencia_construccion') {
    puntuacion += 20;
  } else {
    puntuacion += 10;
  }
  
  // Nivel de urgencia (1=Baja, 2=Media, 3=Alta)
  if (urgencia === 3) {
    puntuacion += 40;
  } else if (urgencia === 2) {
    puntuacion += 20;
  } else {
    puntuacion += 10;
  }
  
  // Si la puntuación es mayor a 60, es crítica
  return puntuacion > 60 ? 1 : 0;
}

console.log('✅ Sistema de priorización inicializado');

// Transporte para emails
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});

// Middleware auth
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No autorizado' });
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token inválido' });
    req.user = user;
    next();
  });
};

// Registro usuario
app.post('/register', async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    
    if (!nombre || !email || !password) {
      return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }

    if (password.length < 8) {
      return res.status(400).json({ error: 'La contraseña debe tener al menos 8 caracteres' });
    }

    // Verificar si el email ya existe
    db.query('SELECT id FROM usuarios WHERE email = ?', [email], async (err, results) => {
      if (err) {
        console.error('Error en DB:', err);
        return res.status(500).json({ error: 'Error en DB' });
      }
      
      if (results.length > 0) {
        return res.status(400).json({ error: 'El email ya está registrado' });
      }

      const hashed = await bcrypt.hash(password, 10);
      db.query('INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)', 
        [nombre, email, hashed, 'usuario'], (err, result) => {
        if (err) {
          console.error('Error en DB:', err);
          return res.status(500).json({ error: 'Error al registrar usuario' });
        }
        res.json({ message: 'Usuario registrado exitosamente', id: result.insertId });
      });
    });
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Login
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña son requeridos' });
  }

  db.query('SELECT * FROM usuarios WHERE email = ?', [email], async (err, results) => {
    if (err) {
      console.error('Error en DB:', err);
      return res.status(500).json({ error: 'Error en DB' });
    }
    
    if (!results.length) {
      return res.status(400).json({ error: 'Credenciales inválidas' });
    }
    
    const user = results[0];
    const isValid = await bcrypt.compare(password, user.password);
    
    if (!isValid) {
      return res.status(400).json({ error: 'Credenciales inválidas' });
    }
    
    const token = jwt.sign(
      { id: user.id, rol: user.rol || 'usuario', email: user.email }, 
      process.env.JWT_SECRET || 'secret-temporary-change-in-production', 
      { expiresIn: '24h' }
    );
    
    res.json({ 
      token,
      user: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol || 'usuario'
      }
    });
  });
});

// Enviar trámite (soporta FormData y JSON)
app.post('/tramites', authenticate, upload.array('archivos', 10), (req, res) => {
  const { tipo, descripcion, urgencia } = req.body;
  const usuario_id = req.user.id;

  // Validación errores con regex/simple ML (ej. detectar campos vacíos o inválidos)
  if (!tipo || !descripcion) {
    // Eliminar archivos subidos si hay error
    if (req.files) {
      req.files.forEach(file => fs.unlinkSync(file.path));
    }
    return res.status(400).json({ error: 'Datos inválidos' });
  }

  // Priorización inteligente
  const urgenciaNum = parseInt(urgencia) || 2;
  const prioridad = calcularPrioridad(tipo, urgenciaNum);

  db.query('INSERT INTO tramites (usuario_id, tipo, descripcion, urgencia, prioridad, estado) VALUES (?, ?, ?, ?, ?, ?)', 
    [usuario_id, tipo, descripcion, urgenciaNum, prioridad, 'pendiente'], (err, result) => {
    if (err) {
      console.error('Error en DB:', err);
      // Eliminar archivos si hay error
      if (req.files) {
        req.files.forEach(file => fs.unlinkSync(file.path));
      }
      return res.status(500).json({ error: 'Error en DB' });
    }
    
    const tramiteId = result.insertId;
    
    // Guardar documentos si hay archivos
    if (req.files && req.files.length > 0) {
      const documentos = req.files.map(file => [
        tramiteId,
        file.originalname,
        file.path,
        path.extname(file.originalname).substring(1),
        file.size
      ]);
      
      const placeholders = documentos.map(() => '(?, ?, ?, ?, ?)').join(', ');
      const values = documentos.flat();
      
      db.query(`INSERT INTO documentos (tramite_id, nombre_archivo, ruta_archivo, tipo_archivo, tamano) VALUES ${placeholders}`, 
        values, (docErr) => {
        if (docErr) console.error('Error guardando documentos:', docErr);
      });
    }
    
    // Log para transparencia
    db.query('INSERT INTO logs (accion, usuario_id) VALUES (?, ?)', [`Trámite creado ID: ${tramiteId}`, usuario_id], (logErr) => {
      if (logErr) console.error('Error en log:', logErr);
    });
    
    // Notificación en tiempo real (solo si hay configuración de email)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      db.query('SELECT email FROM usuarios WHERE id = ?', [usuario_id], (err, results) => {
        if (!err && results.length > 0) {
          const email = results[0].email;
          transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Trámite Recibido - Municipalidad de Yau',
            text: `Tu trámite de tipo ${tipo} ha sido recibido con prioridad ${prioridad ? 'crítica' : 'normal'}.`
          }).catch(emailErr => console.error('Error enviando email:', emailErr));
        }
      });
    }
    
    res.json({ message: 'Trámite enviado', id: tramiteId });
  });
});

// Obtener trámites (para dashboard)
app.get('/tramites', authenticate, (req, res) => {
  const query = req.user.rol === 'admin' 
    ? 'SELECT t.*, u.nombre as usuario_nombre, u.email as usuario_email FROM tramites t LEFT JOIN usuarios u ON t.usuario_id = u.id ORDER BY t.fecha_creacion DESC' 
    : 'SELECT * FROM tramites WHERE usuario_id = ? ORDER BY fecha_creacion DESC';
  const params = req.user.rol === 'admin' ? [] : [req.user.id];
  
  db.query(query, params, (err, results) => {
    if (err) {
      console.error('Error en DB:', err);
      return res.status(500).json({ error: 'Error en DB' });
    }
    res.json(results);
  });
});

// Actualizar estado (admin) y notificar
app.put('/tramites/:id', authenticate, (req, res) => {
  if (req.user.rol !== 'admin') return res.status(403).json({ error: 'No autorizado' });
  const { estado } = req.body;
  db.query('UPDATE tramites SET estado = ? WHERE id = ?', [estado, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: 'Error en DB' });
    
    // Notificar al usuario
    db.query('SELECT u.email FROM usuarios u JOIN tramites t ON u.id = t.usuario_id WHERE t.id = ?', [req.params.id], (err, results) => {
      const email = results[0].email;
      transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Actualización de Trámite',
        text: `Tu trámite ID ${req.params.id} ahora está en estado: ${estado}.`
      });
    });
    
    res.json({ message: 'Estado actualizado' });
  });
});

// Endpoint para obtener configuración (solo codeKey, no API key por seguridad)
app.get('/api/config', (req, res) => {
  res.json({
    codeKey: process.env.GEMINI_CODE_KEY || 'GEMINI-PRO-VISION-2025-YAU'
  });
});

// Endpoint proxy para Gemini API (más seguro que exponer la API key)
app.post('/api/chat', async (req, res) => {
  console.log('📨 Petición recibida en /api/chat');
  try {
    const { message, codeKey } = req.body;
    
    // Validar código clave
    if (codeKey !== process.env.GEMINI_CODE_KEY && codeKey !== 'GEMINI-PRO-VISION-2025-YAU') {
      return res.status(401).json({ error: 'Código clave inválido' });
    }

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.trim() === '') {
      console.error('⚠️ GEMINI_API_KEY no está configurada en el archivo .env');
      return res.status(500).json({ 
        error: 'API Key de Gemini no configurada. Por favor, configura GEMINI_API_KEY en el archivo .env' 
      });
    }

    // Llamada a Gemini API
    // Usar gemini-1.5-pro que está disponible en v1beta
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            role: "user",
            parts: [{
              text: `[CÓDIGO CLAVE: ${codeKey}]\n\nEres un asistente virtual especializado en trámites documentarios de la Municipalidad Provincial de Yau. Ayuda a los ciudadanos con información sobre:\n- Tipos de trámites disponibles\n- Documentos requeridos\n- Procesos y plazos\n- Estado de trámites\n\nPregunta del usuario: ${message}`
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 500,
            topP: 0.8,
            topK: 40
          }
        })
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Error de Gemini API:', errorData);
      return res.status(response.status).json({ error: 'Error al comunicarse con Gemini API' });
    }

    const data = await response.json();
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      return res.status(500).json({ error: 'Respuesta inválida de Gemini API' });
    }

    const botReply = data.candidates[0].content.parts[0].text;
    res.json({ reply: botReply });
  } catch (error) {
    console.error('Error en /api/chat:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// === SERVIR index.html POR DEFECTO (SPA - Single Page Application) ===
// Esta ruta solo maneja GET requests y va al final, después de todas las rutas de API
// Las rutas POST/PUT/DELETE de API ya están definidas arriba y no serán afectadas
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Listar todas las rutas registradas (para debug)
console.log('\n📋 Rutas registradas:');
console.log('  POST /register');
console.log('  POST /login');
console.log('  POST /tramites');
console.log('  GET  /tramites');
console.log('  PUT  /tramites/:id');
console.log('  GET  /api/config');
console.log('  POST /api/chat');
console.log('  GET  * (catch-all para SPA)\n');

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en puerto ${PORT}`);
  console.log(`🌐 Frontend disponible en http://localhost:${PORT}`);
  console.log(`🤖 Chatbot API disponible en http://localhost:${PORT}/api/chat\n`);
});