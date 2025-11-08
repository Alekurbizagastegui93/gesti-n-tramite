# Modelos de Gemini Disponibles

## Modelos Soportados en v1beta

### ✅ gemini-1.5-pro
- **Endpoint**: `v1beta/models/gemini-1.5-pro:generateContent`
- **Estado**: ✅ Disponible y funcional
- **Uso recomendado**: Para aplicaciones que requieren respuestas de alta calidad
- **Características**: 
  - Mejor comprensión del contexto
  - Respuestas más detalladas
  - Ideal para chatbots y asistentes virtuales

### ❌ gemini-1.5-flash
- **Estado**: No disponible en v1beta para `generateContent`
- **Nota**: Este modelo puede estar disponible en otras versiones de la API o para otros métodos

### ✅ gemini-pro
- **Endpoint**: `v1beta/models/gemini-pro:generateContent`
- **Estado**: Disponible (versión anterior)
- **Uso**: Versión más antigua pero estable

## Configuración Actual

El proyecto está configurado para usar **gemini-1.5-pro** que es el modelo recomendado y funcional.

## Cambiar de Modelo

Si deseas cambiar el modelo, edita `server/index.js` línea 332:

```javascript
// Opción 1: gemini-1.5-pro (recomendado)
`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${process.env.GEMINI_API_KEY}`

// Opción 2: gemini-pro (versión anterior)
`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`
```

## Verificar Modelos Disponibles

Para ver todos los modelos disponibles, puedes usar la API:

```bash
curl "https://generativelanguage.googleapis.com/v1beta/models?key=TU_API_KEY"
```

O visita: https://ai.google.dev/models/gemini

