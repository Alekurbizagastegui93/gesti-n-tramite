# Guía de Configuración Rápida

## ⚠️ Error: "API Key de Gemini no configurada"

Este error significa que necesitas configurar tu API Key de Google Gemini en el archivo `.env`.

## Pasos para Solucionar

### 1. Crear el archivo `.env`

En la raíz del proyecto, crea un archivo llamado `.env` (sin extensión) con el siguiente contenido:

```env
# Configuración de Base de Datos
DB_HOST=localhost
DB_USER=root
DB_PASS=tu_password_mysql
DB_NAME=gestion_tramites

# API Key de Google Gemini (OBLIGATORIO para el chatbot)
GEMINI_API_KEY=tu_api_key_aqui
GEMINI_CODE_KEY=GEMINI-PRO-VISION-2025-YAU

# JWT Secret para autenticación
JWT_SECRET=secret-temporary-change-in-production

# Configuración de Email (Opcional)
EMAIL_USER=
EMAIL_PASS=

# Puerto del servidor
PORT=3000
```

### 2. Obtener tu API Key de Gemini

1. Ve a: https://makersuite.google.com/app/apikey
2. Inicia sesión con tu cuenta de Google
3. Haz clic en "Create API Key" o "Get API Key"
4. Copia la clave generada
5. Pégala en el archivo `.env` como valor de `GEMINI_API_KEY`

**Ejemplo:**
```env
GEMINI_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 3. Configurar Base de Datos (si aún no lo has hecho)

1. Asegúrate de que MySQL esté corriendo
2. Ejecuta el script SQL:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
3. Actualiza las credenciales en `.env`:
   ```env
   DB_USER=root
   DB_PASS=tu_password_mysql
   ```

### 4. Reiniciar el Servidor

Después de configurar el `.env`, reinicia el servidor:

```bash
# Detén el servidor (Ctrl+C)
# Luego inicia de nuevo:
npm start
```

## Verificación

1. Abre el navegador en `http://localhost:3000`
2. Haz clic en el botón del chatbot (esquina inferior derecha)
3. Escribe un mensaje de prueba
4. Deberías recibir una respuesta del chatbot

## Problemas Comunes

### "API Key inválida"
- Verifica que no haya espacios extra en el `.env`
- Asegúrate de que la API Key esté completa
- Verifica que la API Key esté activa en Google Cloud Console

### "Error de conexión a la base de datos"
- Verifica que MySQL esté corriendo
- Revisa las credenciales en `.env`
- Asegúrate de que la base de datos `gestion_tramites` exista

### El chatbot no aparece
- Abre la consola del navegador (F12)
- Revisa si hay errores en la consola
- Verifica que el servidor esté corriendo

## Nota Importante

- **NUNCA** compartas tu archivo `.env` o tu API Key
- El archivo `.env` está en `.gitignore` por seguridad
- En producción, usa variables de entorno del servidor


