# Arquitectura del Sistema

## Visión General

El sistema está construido con una arquitectura cliente-servidor tradicional, donde el frontend se comunica con el backend a través de una API REST.

## Componentes Principales

### Frontend (Cliente)

- **HTML/CSS/JavaScript**: Interfaz de usuario responsive
- **Chatbot IA**: Integración con Google Gemini para asistencia virtual
- **Gestión de Estado**: LocalStorage para autenticación

### Backend (Servidor)

- **Express.js**: Framework web para Node.js
- **MySQL**: Base de datos relacional
- **JWT**: Autenticación basada en tokens
- **Sistema de Priorización**: Algoritmo de puntuación inteligente (sin dependencias nativas)
- **Nodemailer**: Envío de notificaciones por email

## Flujo de Datos

### Autenticación

1. Usuario envía credenciales → `/login`
2. Servidor valida → Genera JWT
3. Cliente almacena token → Usa en requests siguientes

### Creación de Trámite

1. Usuario llena formulario → Envía a `/tramites`
2. Servidor valida → Procesa con ML → Guarda en DB
3. Servidor notifica por email → Responde al cliente

### Chatbot

1. Usuario escribe mensaje → Cliente envía a `/api/chat`
2. Servidor valida código clave → Llama a Gemini API
3. Servidor procesa respuesta → Devuelve al cliente

## Seguridad

- **API Key de Gemini**: Nunca expuesta al cliente (usa proxy)
- **Contraseñas**: Hash con bcrypt
- **Tokens JWT**: Expiración de 24 horas
- **Validación**: En servidor y cliente

## Base de Datos

### Tablas Principales

- `usuarios`: Información de usuarios
- `tramites`: Trámites creados
- `documentos`: Archivos adjuntos
- `logs`: Auditoría del sistema
- `notificaciones`: Notificaciones a usuarios

## Escalabilidad

- **Conexión DB**: Pool de conexiones (mejorable)
- **Archivos**: Almacenamiento local (mejorable a S3/Cloud Storage)
- **Priorización**: Sistema de puntuación (mejorable con reglas más complejas o ML)

## Mejoras Futuras

1. Implementar pool de conexiones MySQL
2. Migrar archivos a almacenamiento en la nube
3. Agregar cache con Redis
4. Implementar WebSockets para notificaciones en tiempo real
5. Mejorar sistema de priorización con reglas más complejas o ML (opcional)


