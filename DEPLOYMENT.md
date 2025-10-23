# Deployment en GitHub Pages

Este documento explica cómo configurar y desplegar la aplicación Recipok en GitHub Pages.

## Configuración Realizada

### 1. Configuración de Vite (`vite.config.ts`)
- ✅ Base path configurado para GitHub Pages: `/recipok/`
- ✅ Optimizaciones de build para producción
- ✅ Organización de assets por tipo

### 2. Soporte para SPA (Single Page Application)
- ✅ Archivo `404.html` para redirección de rutas
- ✅ Script SPA en `index.html` para manejar rutas del lado cliente
- ✅ Router configurado con catch-all para 404s

### 3. GitHub Actions Workflow
- ✅ Workflow automático en `.github/workflows/deploy.yml`
- ✅ Build y deployment automático en cada push a `main`
- ✅ Configuración de permisos para GitHub Pages

### 4. Scripts de Package.json
- ✅ `npm run build:gh-pages` - Build optimizado para GitHub Pages
- ✅ `npm run preview:gh-pages` - Preview local con base path

## Pasos para Deployment

### 1. Preparar el Repositorio
```bash
# Asegúrate de que el repositorio se llame 'recipok'
# Si no, actualiza el base path en vite.config.ts
```

### 2. Configurar GitHub Pages
1. Ve a tu repositorio en GitHub
2. Settings → Pages
3. Source: "GitHub Actions"
4. El workflow se ejecutará automáticamente

### 3. Verificar el Deployment
- La aplicación estará disponible en: `https://tu-usuario.github.io/recipok/`
- Todas las rutas (`/docs`, `/config`) funcionarán correctamente

## Scripts Disponibles

```bash
# Desarrollo local
npm run dev

# Build para GitHub Pages
npm run build:gh-pages

# Preview local con base path de GitHub Pages
npm run preview:gh-pages

# Build y type-check
npm run build
```

## Estructura de Archivos Creados/Modificados

```
recipok/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Workflow de GitHub Actions
├── public/
│   └── 404.html               # Manejo de rutas SPA
├── src/
│   └── router/
│       └── index.ts           # Router con catch-all y meta titles
├── index.html                 # Script SPA agregado
├── vite.config.ts            # Configuración para GitHub Pages
├── package.json              # Scripts adicionales
└── DEPLOYMENT.md             # Este archivo
```

## Características del Deployment

### ✅ Soporte Multi-ruta
- Todas las rutas de Vue Router funcionan correctamente
- Redirección automática en rutas no encontradas
- URLs limpias sin hash

### ✅ Optimizaciones
- Assets organizados por tipo
- Minificación con Terser
- Cache busting con hashes
- Lazy loading de componentes

### ✅ SEO y Accesibilidad
- Meta tags apropiados
- Títulos dinámicos por ruta
- Idioma configurado en español

## Troubleshooting

### Problema: Rutas no funcionan
- Verificar que GitHub Pages esté configurado con "GitHub Actions"
- Comprobar que el base path en `vite.config.ts` coincida con el nombre del repo

### Problema: Assets no cargan
- Verificar que el base path sea correcto
- Comprobar que los archivos estén en la carpeta `dist` después del build

### Problema: Workflow falla
- Verificar que el repositorio tenga permisos de Pages habilitados
- Comprobar que `package.json` tenga todas las dependencias

## Próximos Pasos

1. **Push al repositorio**: Sube todos los cambios a GitHub
2. **Habilitar Pages**: Configura GitHub Pages en Settings
3. **Verificar deployment**: Espera a que el workflow termine
4. **Probar la aplicación**: Visita la URL de GitHub Pages

La aplicación estará lista para producción con soporte completo para múltiples rutas.