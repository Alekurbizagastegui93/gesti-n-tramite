# Guía de Instalación Detallada

## Paso a Paso para Configurar el Sistema

### 1. Preparación del Entorno

#### Instalar Node.js
- Descarga Node.js desde [nodejs.org](https://nodejs.org/)
- Instala la versión LTS (recomendada)
- Verifica la instalación:
```bash
node --version
npm --version
```

#### Instalar MySQL
- Descarga MySQL desde [mysql.com](https://dev.mysql.com/downloads/mysql/)
- O usa XAMPP/WAMP que incluye MySQL
- Verifica la instalación:
```bash
mysql --version
```

### 2. Configuración de la Base de Datos

1. Inicia MySQL:
```bash
mysql -u root -p
```

2. Ejecuta el script de creación:
```bash
mysql -u root -p < database/schema.sql
```

3. O ejecuta manualmente en MySQL:
```sql
CREATE DATABASE gestion_tramites;
USE gestion_tramites;
-- Luego copia y pega el contenido de database/schema.sql
```

### 3. Configuración del Proyecto

1. **Instalar dependencias:**
```bash
npm install
```

2. **Crear archivo .env:**
```bash
# En Windows (PowerShell)
Copy-Item .env.example .env

# En Linux/Mac
cp .env.example .env
```

3. **Editar .env con tus datos:**
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=tu_password_aqui
DB_NAME=gestion_tramites

GEMINI_API_KEY=tu_api_key_aqui
GEMINI_CODE_KEY=GEMINI-PRO-VISION-2025-YAU

JWT_SECRET=cambiar-este-secret-en-produccion
EMAIL_USER=tu_email@gmail.com
EMAIL_PASS=tu_app_password
PORT=3000
```

### 4. Obtener API Key de Gemini

1. Ve a: https://makersuite.google.com/app/apikey
2. Inicia sesión con tu cuenta de Google
3. Haz clic en "Create API Key"
4. Copia la clave generada
5. Pégala en `.env` como `GEMINI_API_KEY`

### 5. Configurar Email (Opcional)

1. Ve a: https://myaccount.google.com/security
2. Activa "Verificación en 2 pasos"
3. Ve a: https://myaccount.google.com/apppasswords
4. Genera una contraseña de aplicación para "Correo"
5. Usa esa contraseña en `EMAIL_PASS` del `.env`

### 6. Ejecutar el Proyecto

```bash
# Modo desarrollo (con auto-reload)
npm run dev

# Modo producción
npm start
```

### 7. Acceder al Sistema

- Abre tu navegador en: `http://localhost:3000`
- Para acceder como admin:
  - Email: `admin@yau.gob.pe`
  - Contraseña: `admin123`

## Verificación de Instalación

### Verificar que todo funciona:

1. **Servidor corriendo:**
   - Deberías ver: "Servidor corriendo en puerto 3000"

2. **Base de datos conectada:**
   - Deberías ver: "MySQL conectado"

3. **Chatbot funcionando:**
   - Haz clic en el botón del robot (esquina inferior derecha)
   - Escribe un mensaje de prueba
   - Deberías recibir una respuesta del chatbot

4. **Crear trámite:**
   - Inicia sesión
   - Llena el formulario de trámite
   - Envía el trámite
   - Deberías ver el trámite en "Mis Trámites"

## Problemas Comunes

### Error: "Cannot find module"
```bash
npm install
```

### Error: "Access denied for user"
- Verifica las credenciales en `.env`
- Asegúrate de que el usuario MySQL tenga permisos

### Error: "API Key invalid"
- Verifica que la API Key de Gemini esté correcta
- Asegúrate de que no tenga espacios extra

### El chatbot no responde
- Verifica la consola del navegador (F12)
- Revisa los logs del servidor
- Verifica que `GEMINI_API_KEY` esté configurada

## Siguiente Paso

Una vez instalado, lee el [README.md](README.md) para más información sobre el uso del sistema.


