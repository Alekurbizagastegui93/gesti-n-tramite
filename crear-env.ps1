# Script para crear el archivo .env
# Ejecuta este script con: .\crear-env.ps1

$envContent = @"
# Configuración de Base de Datos
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=gestion_tramites

# API Key de Google Gemini
# IMPORTANTE: Obtén tu API Key en https://makersuite.google.com/app/apikey
GEMINI_API_KEY=
GEMINI_CODE_KEY=GEMINI-PRO-VISION-2025-YAU

# JWT Secret para autenticación
# IMPORTANTE: Cambia esto en producción por un valor seguro
JWT_SECRET=secret-temporary-change-in-production

# Configuración de Email (Nodemailer) - Opcional
EMAIL_USER=
EMAIL_PASS=

# Puerto del servidor
PORT=3000
"@

if (Test-Path .env) {
    Write-Host "⚠️ El archivo .env ya existe. ¿Deseas sobrescribirlo? (S/N)" -ForegroundColor Yellow
    $respuesta = Read-Host
    if ($respuesta -ne "S" -and $respuesta -ne "s") {
        Write-Host "Operación cancelada." -ForegroundColor Red
        exit
    }
}

$envContent | Out-File -FilePath .env -Encoding UTF8
Write-Host "✅ Archivo .env creado exitosamente!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 IMPORTANTE: Edita el archivo .env y agrega:" -ForegroundColor Yellow
Write-Host "   1. Tu API Key de Gemini (GEMINI_API_KEY)" -ForegroundColor Yellow
Write-Host "   2. Tu contraseña de MySQL (DB_PASS)" -ForegroundColor Yellow
Write-Host ""
Write-Host "   Obtén tu API Key en: https://makersuite.google.com/app/apikey" -ForegroundColor Cyan


