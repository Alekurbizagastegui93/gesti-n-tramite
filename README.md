# Sistema de Gestión de Trámites Documentarios

## Municipalidad Provincial de Yau

Sistema web completo para la gestión de trámites documentarios con inteligencia artificial integrada (Google Gemini) para asistencia virtual a los ciudadanos.

## 🚀 Características

- **Portal Web Moderno**: Interfaz gubernamental profesional y responsive
- **Chatbot con IA**: Asistente virtual basado en Google Gemini para ayudar a los ciudadanos
- **Gestión de Trámites**: Sistema completo de creación, seguimiento y administración de trámites
- **Priorización Inteligente**: Sistema de puntuación inteligente para priorizar trámites críticos
- **Autenticación Segura**: Sistema de login/registro con JWT y bcrypt
- **Notificaciones por Email**: Alertas automáticas sobre el estado de los trámites
- **Panel de Administración**: Dashboard para gestión de trámites por administradores
- **Transparencia**: Sistema de logs para auditoría

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- MySQL (v5.7 o superior) o MariaDB
- Cuenta de Google Cloud con API Key de Gemini
- Cuenta de Gmail para notificaciones (opcional)

## 🔧 Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd gestion-tramites
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Base de Datos

1. Crear la base de datos MySQL:
```bash
mysql -u root -p < database/schema.sql
```

O ejecutar manualmente el archivo `database/schema.sql` en tu cliente MySQL.

2. Configurar las variables de entorno. Copia el archivo `.env.example` a `.env`:

```bash
cp .env.example .env
```

3. Editar el archivo `.env` con tus credenciales:

```env
# Configuración de Base de Datos
DB_HOST=localhost
DB_USER=root
DB_PASS=tu_password_mysql
DB_NAME=gestion_tramites

# API Key de Google Gemini
GEMINI_API_KEY=tu_api_key_de_gemini_aqui
GEMINI_CODE_KEY=GEMINI-PRO-VISION-2025-YAU

# JWT Secret para autenticación (cambiar en producción)
JWT_SECRET=tu_secret_jwt_super_seguro_aqui

# Configuración de Email (Nodemailer) - Opcional
EMAIL_USER=tu_email@gmail.com
EMAIL_PASS=tu_app_password_de_gmail

# Puerto del servidor
PORT=3000
```

### 4. Obtener API Key de Google Gemini

1. Ve a [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Crea una nueva API Key
3. Copia la clave y pégala en el archivo `.env` como `GEMINI_API_KEY`

### 5. Configurar Email (Opcional)

Para habilitar notificaciones por email:

1. Activa la verificación en 2 pasos en tu cuenta de Gmail
2. Genera una "Contraseña de aplicación" en [Google Account Settings](https://myaccount.google.com/apppasswords)
3. Usa esa contraseña en `EMAIL_PASS` del archivo `.env`

## 🏃 Ejecutar el Proyecto

### Modo Desarrollo

```bash
npm run dev
```

### Modo Producción

```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
gestion-tramites/
├── public/                 # Frontend (HTML, CSS, JS)
│   ├── index.html         # Página principal
│   ├── admin.html         # Panel de administración
│   ├── chatbot.js         # Lógica del chatbot con IA
│   ├── script.js          # Lógica principal del frontend
│   └── styles.css         # Estilos
├── server/                # Backend (Node.js/Express)
│   ├── index.js          # Servidor principal y rutas API
│   ├── db.js             # Configuración de base de datos
│   └── models.js          # Modelos de datos (si aplica)
├── database/              # Scripts de base de datos
│   └── schema.sql        # Esquema de base de datos
├── package.json          # Dependencias del proyecto
├── .env.example         # Ejemplo de variables de entorno
└── README.md            # Este archivo
```

## 🔐 Usuarios por Defecto

Después de crear la base de datos, se crea un usuario administrador:

- **Email**: `admin@yau.gob.pe`
- **Contraseña**: `admin123`

**⚠️ IMPORTANTE**: Cambiar esta contraseña inmediatamente después del primer inicio de sesión en producción.

## 📡 API Endpoints

### Autenticación

- `POST /register` - Registrar nuevo usuario
- `POST /login` - Iniciar sesión

### Trámites

- `GET /tramites` - Obtener lista de trámites (requiere autenticación)
- `POST /tramites` - Crear nuevo trámite (requiere autenticación)
- `PUT /tramites/:id` - Actualizar estado de trámite (solo admin)

### Chatbot IA

- `GET /api/config` - Obtener configuración del chatbot
- `POST /api/chat` - Enviar mensaje al chatbot

## 🤖 Uso del Chatbot

El chatbot está disponible en la esquina inferior derecha de la página principal. Puedes hacer preguntas como:

- "¿Qué documentos necesito para una licencia de construcción?"
- "¿Cuánto tiempo tarda un trámite de certificado de residencia?"
- "¿Cómo puedo ver el estado de mi trámite?"

El chatbot utiliza el código clave configurado en `GEMINI_CODE_KEY` para validar las solicitudes.

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js, Express.js
- **Base de Datos**: MySQL
- **Autenticación**: JWT, bcrypt
- **IA**: Google Gemini API
- **Priorización**: Sistema de puntuación inteligente (sin dependencias nativas)
- **Email**: Nodemailer
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)

## 🔒 Seguridad

- Las contraseñas se almacenan con hash bcrypt
- Autenticación basada en JWT
- La API Key de Gemini nunca se expone al cliente (usa endpoint proxy)
- Validación de entrada en todos los endpoints
- Sistema de logs para auditoría

## 📝 Notas de Desarrollo

### Priorización de Trámites

El sistema utiliza un algoritmo de puntuación inteligente para priorizar trámites. La función `calcularPrioridad()` en `server/index.js` asigna puntuaciones basadas en:

- Tipo de trámite (emergencias tienen mayor peso)
- Nivel de urgencia seleccionado por el usuario

Para ajustar la priorización, modifica los valores de puntuación en la función `calcularPrioridad()` en `server/index.js`.

### Personalización

- **Colores**: Edita las variables CSS en `public/styles.css`
- **Tipos de Trámites**: Modifica el select en `public/index.html`
- **Mensajes del Chatbot**: Ajusta el prompt en `server/index.js` (endpoint `/api/chat`)

## 🐛 Solución de Problemas

### El chatbot no se abre

1. Verifica que la API Key de Gemini esté configurada en `.env`
2. Revisa la consola del navegador para errores
3. Verifica que el servidor esté corriendo
4. Asegúrate de que el código clave coincida

### Error de conexión a la base de datos

1. Verifica las credenciales en `.env`
2. Asegúrate de que MySQL esté corriendo
3. Verifica que la base de datos `gestion_tramites` exista

### Emails no se envían

1. Verifica las credenciales de Gmail en `.env`
2. Asegúrate de usar una "Contraseña de aplicación", no tu contraseña normal
3. Revisa los logs del servidor para errores específicos

## 📄 Licencia

Este proyecto es propiedad de la Municipalidad Provincial de Yau.

## 👥 Soporte

Para soporte técnico, contactar a: soporte@yau.gob.pe

## 🔄 Changelog

### v1.0.0 (2025-01-XX)
- Versión inicial
- Chatbot con Google Gemini
- Sistema de gestión de trámites
- Priorización inteligente
- Panel de administración


