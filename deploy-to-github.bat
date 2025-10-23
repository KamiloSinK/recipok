@echo off
echo 🚀 Desplegando a GitHub Pages...
echo.

echo 📦 Haciendo build de producción...
call npm run build-only
if %errorlevel% neq 0 (
    echo ❌ Error en el build
    pause
    exit /b 1
)

echo ✅ Build completado
echo.

echo 📤 Subiendo archivos a GitHub...
git add .
git commit -m "Deploy: Configurar GitHub Pages con soporte SPA"
git push origin main

if %errorlevel% neq 0 (
    echo ❌ Error en git push
    echo Verifica que tengas permisos y que el repositorio esté configurado
    pause
    exit /b 1
)

echo.
echo ✅ Archivos subidos exitosamente!
echo.
echo 🔧 Próximos pasos:
echo 1. Ve a tu repositorio en GitHub
echo 2. Settings → Pages → Source: "GitHub Actions"
echo 3. Ve a Actions para ver el progreso
echo 4. Tu app estará en: https://tu-usuario.github.io/recipok/
echo.
pause