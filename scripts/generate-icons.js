#!/usr/bin/env node
// ============================================================
// GENERADOR DE ÍCONOS PNG - scripts/generate-icons.js
// Genera todos los tamaños de ícono para Android/PWA
// Ejecutar: node scripts/generate-icons.js
// ============================================================

const fs = require('fs');
const path = require('path');

// Intentar usar canvas si está disponible, si no generar placeholder SVG
let canvasAvailable = false;
let createCanvas;
try {
  ({ createCanvas } = require('canvas'));
  canvasAvailable = true;
  console.log('✅ Canvas disponible - generando PNG reales');
} catch(e) {
  console.log('⚠️  Canvas no disponible. Instalá con: npm install canvas');
  console.log('   Generando SVG como alternativa...');
}

const ICON_SIZES = [72, 96, 128, 144, 192, 512];
const OUTPUT_DIR = path.join(__dirname, '..', 'icons');

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

function generateSVGIcon(size) {
  const rx = Math.round(size * 0.18);
  const cx = size / 2;
  const cy = size * 0.44;
  const fs_brain = Math.round(size * 0.36);
  const fs_text = Math.round(size * 0.14);
  const ty = size * 0.56;
  const by = size * 0.80;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="bgGrad${size}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1A1A35"/>
      <stop offset="100%" stop-color="#0D0D1A"/>
    </linearGradient>
    <linearGradient id="blueGrad${size}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2979FF"/>
      <stop offset="50%" stop-color="#00BCD4"/>
      <stop offset="100%" stop-color="#AA00FF"/>
    </linearGradient>
    <radialGradient id="glowGrad${size}" cx="50%" cy="45%" r="50%">
      <stop offset="0%" stop-color="#2979FF" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#2979FF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- Background -->
  <rect width="${size}" height="${size}" rx="${rx}" fill="url(#bgGrad${size})"/>
  <!-- Glow -->
  <ellipse cx="${cx}" cy="${cy}" rx="${size*0.4}" ry="${size*0.35}" fill="url(#glowGrad${size})"/>
  <!-- Border ring -->
  <rect x="${size*0.04}" y="${size*0.04}" width="${size*0.92}" height="${size*0.92}" rx="${rx-2}" fill="none" stroke="url(#blueGrad${size})" stroke-width="${size*0.025}" opacity="0.6"/>
  <!-- Brain emoji -->
  <text x="${cx}" y="${ty}" text-anchor="middle" font-size="${fs_brain}" font-family="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif">🧠</text>
  <!-- App name -->
  <text x="${cx}" y="${by}" text-anchor="middle" font-size="${fs_text}" font-weight="900" fill="#E8E8FF" font-family="system-ui, -apple-system, sans-serif" letter-spacing="${size*0.004}">TRIVIAQUEST</text>
</svg>`;
}

function generatePNGIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const rx = size * 0.18;
  
  // Background gradient
  const bgGrad = ctx.createLinearGradient(0, 0, size, size);
  bgGrad.addColorStop(0, '#1A1A35');
  bgGrad.addColorStop(1, '#0D0D1A');
  
  // Rounded rect background
  ctx.beginPath();
  ctx.moveTo(rx, 0);
  ctx.lineTo(size - rx, 0);
  ctx.quadraticCurveTo(size, 0, size, rx);
  ctx.lineTo(size, size - rx);
  ctx.quadraticCurveTo(size, size, size - rx, size);
  ctx.lineTo(rx, size);
  ctx.quadraticCurveTo(0, size, 0, size - rx);
  ctx.lineTo(0, rx);
  ctx.quadraticCurveTo(0, 0, rx, 0);
  ctx.closePath();
  ctx.fillStyle = bgGrad;
  ctx.fill();

  // Glow effect
  const glowGrad = ctx.createRadialGradient(size/2, size*0.44, 0, size/2, size*0.44, size*0.4);
  glowGrad.addColorStop(0, 'rgba(41,121,255,0.25)');
  glowGrad.addColorStop(1, 'rgba(41,121,255,0)');
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.ellipse(size/2, size*0.44, size*0.4, size*0.35, 0, 0, Math.PI*2);
  ctx.fill();

  // Border
  const borderGrad = ctx.createLinearGradient(0, 0, size, size);
  borderGrad.addColorStop(0, '#2979FF');
  borderGrad.addColorStop(0.5, '#00BCD4');
  borderGrad.addColorStop(1, '#AA00FF');
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = size * 0.025;
  ctx.globalAlpha = 0.6;
  ctx.beginPath();
  const br = rx - 2;
  ctx.moveTo(br + size*0.04, size*0.04);
  ctx.lineTo(size*0.96 - br, size*0.04);
  ctx.quadraticCurveTo(size*0.96, size*0.04, size*0.96, size*0.04 + br);
  ctx.lineTo(size*0.96, size*0.96 - br);
  ctx.quadraticCurveTo(size*0.96, size*0.96, size*0.96 - br, size*0.96);
  ctx.lineTo(size*0.04 + br, size*0.96);
  ctx.quadraticCurveTo(size*0.04, size*0.96, size*0.04, size*0.96 - br);
  ctx.lineTo(size*0.04, size*0.04 + br);
  ctx.quadraticCurveTo(size*0.04, size*0.04, size*0.04 + br, size*0.04);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Brain emoji
  ctx.font = `${Math.round(size * 0.36)}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('🧠', size/2, size * 0.56);

  // App name text
  ctx.font = `900 ${Math.round(size * 0.13)}px system-ui, -apple-system, sans-serif`;
  ctx.fillStyle = '#E8E8FF';
  ctx.letterSpacing = `${size * 0.004}px`;
  ctx.fillText('TRIVIAQUEST', size/2, size * 0.80);

  return canvas.toBuffer('image/png');
}

// Generate all sizes
let generated = 0;
ICON_SIZES.forEach(size => {
  if (canvasAvailable) {
    try {
      const buf = generatePNGIcon(size);
      fs.writeFileSync(path.join(OUTPUT_DIR, `icon-${size}.png`), buf);
      console.log(`  ✅ PNG icon-${size}.png generado`);
      generated++;
    } catch(e) {
      // Fallback to SVG
      const svg = generateSVGIcon(size);
      fs.writeFileSync(path.join(OUTPUT_DIR, `icon-${size}.svg`), svg);
      console.log(`  ⚠️  PNG falló, SVG guardado: icon-${size}.svg`);
    }
  } else {
    const svg = generateSVGIcon(size);
    fs.writeFileSync(path.join(OUTPUT_DIR, `icon-${size}.svg`), svg);
    console.log(`  📄 SVG icon-${size}.svg generado`);
    generated++;
  }
});

console.log(`\n✅ ${generated}/${ICON_SIZES.length} íconos generados en /icons/`);

if (!canvasAvailable) {
  console.log('\n💡 Para generar PNG reales (necesarios para Google Play):');
  console.log('   npm install canvas');
  console.log('   node scripts/generate-icons.js');
  console.log('\n   O convertí los SVG a PNG online en:');
  console.log('   https://cloudconvert.com/svg-to-png');
}
