# 🧠 TriviaQuest — Guía Completa de Compilación APK

## Descripción del Proyecto

TriviaQuest es un juego de trivia Android completo construido como **PWA (Progressive Web App)** y empaquetado como APK nativo con **Capacitor.js**. No necesita Unity, Godot ni ningún motor de juego.

---

## 📁 Estructura del Proyecto

```
trivia-app/
├── index.html              ← TODO el juego (HTML + CSS + JS embebido)
├── manifest.json           ← Config PWA (iconos, nombre, colores)
├── sw.js                   ← Service Worker (modo offline)
├── capacitor.config.json   ← Config Capacitor para Android
├── package.json            ← Dependencias Node.js
│
├── data/
│   ├── questions.json      ← ⭐ Preguntas editables (agregar más aquí)
│   ├── characters.json     ← ⭐ Personajes editables
│   └── shop.json           ← ⭐ Ítems de la tienda
│
├── icons/                  ← Íconos de la app (SVG + PNG)
│   ├── icon-72.svg
│   ├── icon-192.svg
│   └── icon-512.svg
│
├── scripts/
│   └── generate-icons.js  ← Script para generar íconos PNG
│
└── android/               ← Generado por Capacitor (no editar manualmente)
```

---

## 🎮 Características Implementadas

| Feature | Estado |
|---|---|
| 3 Dificultades (Fácil/Cerebrito/Erudito) | ✅ |
| Preguntas en JSON editables | ✅ |
| Sistema de monedas | ✅ |
| XP y niveles (20 niveles) | ✅ |
| Rachas con multiplicadores | ✅ |
| Recompensa diaria | ✅ |
| Guardado offline automático | ✅ |
| Tienda de ítems | ✅ |
| Inventario | ✅ |
| 5 Personajes desbloqueables | ✅ |
| Frases por personaje | ✅ |
| Power-ups (Pista, Saltar) | ✅ |
| Sonidos procedurales (sin archivos) | ✅ |
| Música de fondo | ✅ |
| Animaciones CSS | ✅ |
| Estadísticas completas | ✅ |
| UI moderna dark mode | ✅ |
| Service Worker (offline) | ✅ |
| Instalable como PWA | ✅ |
| Exportable a APK | ✅ |

---

## 🚀 Método 1: Jugar en Navegador (Inmediato)

**Abrí directamente el archivo HTML:**
```
Doble clic en index.html
```

O con servidor local para funcionalidad completa:
```bash
npx serve . -p 3000
# Abrir: http://localhost:3000
```

En Android Chrome → Menú (⋮) → **"Añadir a pantalla de inicio"** = App instalada como PWA.

---

## 📱 Método 2: APK con Capacitor (APK Nativo Real)

### Requisitos previos

| Herramienta | Versión | Link |
|---|---|---|
| Node.js | v18+ | https://nodejs.org |
| Java JDK | 17+ | https://adoptium.net |
| Android Studio | Hedgehog+ | https://developer.android.com/studio |
| Android SDK | API 34 | (se instala con Android Studio) |

### Paso 1: Instalar dependencias
```bash
cd trivia-app
npm install
```

### Paso 2: Generar íconos PNG
```bash
npm install canvas --save-dev
node scripts/generate-icons.js
```
> Si canvas falla, los SVG en /icons/ funcionan igual. Para PNG reales: https://cloudconvert.com/svg-to-png

### Paso 3: Agregar plataforma Android
```bash
npx cap add android
```
Esto crea la carpeta `android/` con el proyecto Android Studio.

### Paso 4: Sincronizar archivos web
```bash
npx cap sync android
```
Copia todo el contenido web al proyecto Android.

### Paso 5: Abrir en Android Studio
```bash
npx cap open android
```

### Paso 6: Compilar APK Debug (para pruebas)
En Android Studio:
- `Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
- El APK se guarda en: `android/app/build/outputs/apk/debug/app-debug.apk`

### Paso 7: Compilar APK Release (para distribución)
```bash
# En la terminal de Android Studio:
cd android
./gradlew assembleRelease
```
APK en: `android/app/build/outputs/apk/release/app-release-unsigned.apk`

#### Firmar el APK Release:
```bash
# Generar keystore (solo la primera vez)
keytool -genkey -v -keystore triviaquest.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias triviaquest

# Firmar
jarsigner -verbose -sigalg SHA256withRSA -digestalg SHA-256 \
  -keystore triviaquest.jks \
  android/app/build/outputs/apk/release/app-release-unsigned.apk \
  triviaquest

# Alinear (opcional pero recomendado)
zipalign -v 4 \
  android/app/build/outputs/apk/release/app-release-unsigned.apk \
  TriviaQuest-v1.0.0.apk
```

---

## 🌐 Método 3: APK sin Android Studio (Online)

### Opción A: PWABuilder (Microsoft) — Recomendado
1. Subí los archivos a GitHub Pages o Netlify (gratis)
2. Andá a https://www.pwabuilder.com
3. Pegá tu URL y hace clic en "Package for stores"
4. Descargá el APK Android listo

### Opción B: Bubblewrap (Google)
```bash
npm install -g @bubblewrap/cli
bubblewrap init --manifest https://tu-url.com/manifest.json
bubblewrap build
```

### Opción C: Netlify Drop
1. Arrastrá la carpeta `trivia-app/` a https://app.netlify.com/drop
2. Obtenés una URL pública instantánea
3. En Android Chrome, instalala como PWA

---

## ✏️ Cómo Editar el Juego

### Agregar preguntas (`data/questions.json`)
```json
{
  "id": "q301",
  "text": "¿Cuál es la velocidad de la luz?",
  "answers": ["299.792 km/s", "150.000 km/s", "1.080 km/h", "186 km/s"],
  "correct": 0,
  "category": "Física",
  "difficulty": "hard",
  "reward": 50,
  "xp": 30,
  "explanation": "La luz viaja a ~299.792 km/s en el vacío."
}
```

**Campos obligatorios:**
- `id`: Único (ej: "q301")
- `text`: Pregunta
- `answers`: Array de 4 strings
- `correct`: Índice 0-3 de la respuesta correcta
- `difficulty`: `"easy"` | `"medium"` | `"hard"`
- `reward`: Monedas base
- `xp`: XP ganado

**IMPORTANTE:** Las preguntas están EMBEBIDAS en `index.html` (array `QUESTIONS_DATA`). Para agregar preguntas, editá ese array directamente en el HTML. El archivo `data/questions.json` es la fuente de referencia editable.

### Agregar personajes (`data/characters.json`)
```json
{
  "id": "char_einstein",
  "name": "Einstein",
  "rarity": "epic",
  "price": 800,
  "unlocked": false,
  "description": "El genio de la relatividad.",
  "color": "#FF6B35",
  "emoji": "👨‍🔬",
  "phrases": {
    "correct": ["¡La imaginación es más importante que el conocimiento!"],
    "wrong": ["E=mc², pero esa respuesta no cuadra..."],
    "streak": ["¡Estás en la zona de genialidad!"],
    "intro": ["La locura es hacer lo mismo y esperar resultados distintos... ¡pero vos podés!"]
  }
}
```

### Reemplazar imágenes de personajes
Actualmente los personajes usan emojis. Para usar PNG propios:
1. Colocá `char_sage.png`, `char_nova.png`, etc. en `/icons/characters/`
2. En `index.html`, buscá la función `renderCharacters()` y cambiá:
```javascript
// Cambiar:
el.innerHTML = `<div class="char-emoji">${char.emoji}</div>`
// Por:
el.innerHTML = `<img src="icons/characters/${char.id}.png" class="char-img" style="width:50px;height:50px;object-fit:cover;border-radius:50%">`
```

### Reemplazar sonidos
Los sonidos son generados con Web Audio API (sin archivos).
Para usar archivos MP3/OGG propios:
```javascript
// En index.html, dentro de Sound object:
correct() {
  const audio = new Audio('sounds/correct.mp3');
  audio.volume = 0.5;
  audio.play().catch(()=>{});
}
```

---

## 🔧 Personalización Rápida

### Cambiar colores del tema
En `index.html`, sección `:root { ... }`:
```css
--bg: #0D0D1A;        /* Fondo principal */
--blue: #2979FF;      /* Color acento principal */
--gold: #FFD700;      /* Color monedas */
--easy: #00E676;      /* Color dificultad fácil */
--medium: #FFD740;    /* Color dificultad media */
--hard: #FF5252;      /* Color dificultad difícil */
```

### Cambiar nombre de la app
- `index.html`: `<title>TriviaQuest</title>`
- `manifest.json`: `"name"` y `"short_name"`
- `capacitor.config.json`: `"appName"`

### Cambiar Package ID (para Google Play)
- `capacitor.config.json`: `"appId": "com.tuempresa.tuapp"`
- En Android Studio: refactorizar el package

---

## 📊 Sistema de Niveles

| Nivel | Título | XP necesario |
|---|---|---|
| 1 | Principiante | 0 |
| 2 | Aprendiz | 100 |
| 3 | Estudiante | 250 |
| 5 | Pensador | 700 |
| 10 | Gran Maestro | 2.700 |
| 15 | Genio | 6.700 |
| 20 | Dios del Saber | 13.200 |

---

## 🔥 Sistema de Rachas

| Racha | Multiplicador |
|---|---|
| 1-2 | x1.0 |
| 3-4 | x1.5 |
| 5-6 | x2.0 |
| 7-9 | x2.5 |
| 10+ | x3.0 |

Con boost **Monedas x2** activo, el multiplicador se duplica.

---

## 🎁 Recompensas Diarias (ciclo 7 días)

| Día | Monedas | Bonus |
|---|---|---|
| 1 | 50 | — |
| 2 | 75 | — |
| 3 | 100 | 💡 2 Pistas |
| 4 | 100 | — |
| 5 | 150 | ⏭️ 1 Salto |
| 6 | 150 | — |
| 7 | 300 | ⭐ 1 XP Boost |

---

## 👤 Personajes

| Personaje | Rareza | Precio | Descripción |
|---|---|---|---|
| 🧙 Sabio Sage | Común | Gratis | Clásico y serio |
| 👩‍🔬 Nova | Raro | 200🪙 | Científica entusiasta |
| 🧭 Rex | Raro | 200🪙 | Explorador aventurero |
| 🎨 Luna | Épico | 500🪙 | Artista bohemia |
| ⚡ Zeus | Legendario | 1500🪙 | Maestro supremo |

---

## 🐛 Solución de Problemas

### El APK no instala en Android
- Activar **"Fuentes desconocidas"** en Ajustes → Seguridad
- O en Android 8+: Ajustes → Apps → Chrome → Permisos → Instalar apps desconocidas

### Canvas falla al generar íconos
```bash
# Ubuntu/Debian
sudo apt-get install libcairo2-dev libpango1.0-dev libjpeg-dev libgif-dev librsvg2-dev
npm install canvas

# macOS
brew install pkg-config cairo pango libpng jpeg giflib librsvg
npm install canvas
```

### Capacitor no encuentra Android SDK
```bash
# Configurar ANDROID_HOME
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Service Worker no se actualiza
Abrí Chrome DevTools → Application → Service Workers → "Skip waiting"

---

## 📈 Roadmap de Expansión

- [ ] Modo multijugador (WebSockets)
- [ ] Categorías seleccionables
- [ ] Modo torneo con ranking
- [ ] Logros y trofeos
- [ ] Modo contrarreloj extremo
- [ ] Importar paquetes de preguntas externos
- [ ] Integración con Firebase (sync nube)
- [ ] Anuncios AdMob (opcional)
- [ ] Notificaciones push (recordatorio diario)
- [ ] Tabla de clasificación global

---

## 📝 Licencia

MIT - Libre para uso personal y comercial.

---

*TriviaQuest v1.0.0 — Construido con HTML5 + CSS3 + Vanilla JS + Capacitor*
