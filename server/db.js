const mysql = require('mysql2');

// Cargar variables de entorno (por si db.js se carga antes que index.js)
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'gestion_tramites'
});

db.connect(err => {
  if (err) {
    console.error('❌ Error conectando a MySQL:', err.message);
    console.error('');
    console.error('💡 Soluciones posibles:');
    console.error('   1. Verifica que MySQL esté corriendo');
    console.error('   2. Verifica las credenciales en el archivo .env:');
    console.error('      - DB_USER:', process.env.DB_USER || 'root');
    console.error('      - DB_PASS:', process.env.DB_PASS ? '***configurada***' : '❌ NO CONFIGURADA');
    console.error('      - DB_NAME:', process.env.DB_NAME || 'gestion_tramites');
    console.error('   3. Si no tienes contraseña, deja DB_PASS vacío en .env');
    console.error('   4. Crea la base de datos: mysql -u root -p < database/schema.sql');
    console.error('');
    // No salir del proceso para que el servidor pueda iniciar sin DB (opcional)
    // process.exit(1);
  } else {
    console.log('✅ MySQL conectado exitosamente');
  }
});

// Manejar errores de conexión
db.on('error', (err) => {
  console.error('Error de MySQL:', err);
  if (err.code === 'PROTOCOL_CONNECTION_LOST') {
    console.log('Reintentando conexión...');
    // Reconectar si es necesario
  }
});

module.exports = db;