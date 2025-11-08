# 🔧 Solución: Error "API Key de Gemini no configurada"

## ❌ El Error

```
Error: API Key de Gemini no configurada. Por favor, configura GEMINI_API_KEY en el archivo .env
```

Este error significa que el archivo `.env` no existe o no tiene configurada la API Key de Gemini.

## ✅ Solución Paso a Paso

### Paso 1: Crear el archivo .env

**Opción A - Usar el script automático:**
```powershell
.\crear-env.ps1
```

**Opción B - Crear manualmente:**

1. En la raíz del proyecto, crea un archivo llamado `.env` (sin extensión)
2. Copia y pega este contenido:

```env
# Configuración de Base de Datos
DB_HOST=localhost
DB_USER=root
DB_PASS=tu_password_mysql
DB_NAME=gestion_tramites

# API Key de Google Gemini (OBLIGATORIO)
GEMINI_API_KEY=
GEMINI_CODE_KEY=GEMINI-PRO-VISION-2025-YAU

# JWT Secret para autenticación
JWT_SECRET=secret-temporary-change-in-production

# Configuración de Email (Opcional)
EMAIL_USER=
EMAIL_PASS=

# Puerto del servidor
PORT=3000
```

### Paso 2: Obtener tu API Key de Gemini

1. **Ve a:** https://makersuite.google.com/app/apikey
2. **Inicia sesión** con tu cuenta de Google
3. **Haz clic en** "Create API Key" o "Get API Key"
4. **Copia la clave** generada (se ve así: `AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`)
5. **Pégala** en el archivo `.env` como valor de `GEMINI_API_KEY`

**Ejemplo:**
```env
GEMINI_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Paso 3: Configurar Base de Datos (si aún no lo has hecho)

1. Edita el archivo `.env`
2. Cambia `DB_PASS=` por tu contraseña de MySQL:
   ```env
   DB_PASS=tu_password_aqui
   ```

### Paso 4: Reiniciar el Servidor

**IMPORTANTE:** Después de crear o modificar el archivo `.env`, debes reiniciar el servidor:

1. **Detén el servidor** (presiona `Ctrl+C` en la terminal donde está corriendo)
2. **Inicia de nuevo:**
   ```bash
   npm start
   ```

## 🔍 Verificación

1. Abre el navegador en `http://localhost:3000`
2. Haz clic en el botón del chatbot (esquina inferior derecha)
3. Escribe un mensaje de prueba
4. Deberías recibir una respuesta del chatbot ✅

## ⚠️ Problemas Comunes

### "El archivo .env no se guarda"
- Asegúrate de que el archivo se llame exactamente `.env` (sin extensión)
- En Windows, si no puedes crear archivos que empiezan con punto, usa el script `crear-env.ps1`

### "API Key inválida"
- Verifica que no haya espacios extra antes o después de la clave
- Asegúrate de que la API Key esté completa (empieza con `AIza`)
- Verifica que la API Key esté activa en Google Cloud Console

### "El servidor no detecta los cambios"
- **SIEMPRE** reinicia el servidor después de modificar `.env`
- El archivo `.env` solo se lee al iniciar el servidor

### "Error de permisos"
- Asegúrate de tener permisos de escritura en la carpeta del proyecto
- En Windows, ejecuta PowerShell como administrador si es necesario

## 📝 Nota Importante

- **NUNCA** compartas tu archivo `.env` o tu API Key
- El archivo `.env` está en `.gitignore` por seguridad
- En producción, usa variables de entorno del servidor

## 🆘 ¿Aún tienes problemas?

1. Verifica que el archivo `.env` esté en la raíz del proyecto (mismo nivel que `package.json`)
2. Verifica que no haya espacios extra en las variables
3. Revisa los logs del servidor para más detalles del error
4. Asegúrate de que el servidor se haya reiniciado después de crear el `.env`

