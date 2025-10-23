#!/usr/bin/env node

/**
 * Script de verificación para deployment en GitHub Pages
 * Ejecutar con: node check-deployment.js
 */

import fs from 'fs';
import path from 'path';

console.log('🔍 Verificando configuración de GitHub Pages...\n');

// Verificar archivos necesarios
const requiredFiles = [
  '.github/workflows/deploy.yml',
  'public/404.html',
  'vite.config.ts',
  'dist/index.html'
];

console.log('📁 Verificando archivos necesarios:');
requiredFiles.forEach(file => {
  const exists = fs.existsSync(file);
  console.log(`${exists ? '✅' : '❌'} ${file}`);
  
  if (!exists && file === 'dist/index.html') {
    console.log('   ℹ️  Ejecuta "npm run build-only" para generar dist/');
  }
});

console.log('\n📋 Verificando configuración:');

// Verificar vite.config.ts
try {
  const viteConfig = fs.readFileSync('vite.config.ts', 'utf8');
  const hasBasePath = viteConfig.includes("base: process.env.NODE_ENV === 'production' ? '/recipok/' : '/'");
  console.log(`${hasBasePath ? '✅' : '❌'} Base path configurado en vite.config.ts`);
} catch (e) {
  console.log('❌ Error leyendo vite.config.ts');
}

// Verificar package.json
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const hasGhPagesScript = packageJson.scripts && packageJson.scripts['build:gh-pages'];
  console.log(`${hasGhPagesScript ? '✅' : '❌'} Script build:gh-pages en package.json`);
  
  const hasCrossEnv = packageJson.devDependencies && packageJson.devDependencies['cross-env'];
  console.log(`${hasCrossEnv ? '✅' : '❌'} cross-env instalado`);
  
  const hasTerser = packageJson.devDependencies && packageJson.devDependencies['terser'];
  console.log(`${hasTerser ? '✅' : '❌'} terser instalado`);
} catch (e) {
  console.log('❌ Error leyendo package.json');
}

// Verificar workflow
try {
  const workflow = fs.readFileSync('.github/workflows/deploy.yml', 'utf8');
  const hasCorrectTrigger = workflow.includes('branches: [ main ]');
  console.log(`${hasCorrectTrigger ? '✅' : '❌'} Workflow configurado para branch main`);
  
  const hasPermissions = workflow.includes('pages: write');
  console.log(`${hasPermissions ? '✅' : '❌'} Permisos de Pages configurados`);
} catch (e) {
  console.log('❌ Error leyendo workflow');
}

console.log('\n🚀 Próximos pasos:');
console.log('1. Si hay archivos faltantes, ejecuta los comandos sugeridos');
console.log('2. Haz git add . && git commit -m "Fix deployment" && git push');
console.log('3. Ve a GitHub → Settings → Pages → Source: "GitHub Actions"');
console.log('4. Ve a GitHub → Actions para ver el progreso del deployment');
console.log('5. Una vez completado, tu app estará en: https://tu-usuario.github.io/recipok/');

console.log('\n💡 Si el workflow falla, revisa los logs en la pestaña Actions de GitHub');