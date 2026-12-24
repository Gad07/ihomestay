import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { Water } from 'three/examples/jsm/objects/Water.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/* ==========================================================================
   PROCEDURAL ARCHVIZ PBR TEXTURES (Diffuse, Roughness, Normal, Baked AO)
   ========================================================================== */

// Seamless tangent-space normal map for realistic Water.js shader waves
function createWaterNormals() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const TAU = Math.PI * 2;

  const heightAt = (u, v) =>
    Math.sin(u * TAU * 3 + v * TAU * 2) * 0.35 +
    Math.cos(u * TAU * 5 - v * TAU * 4) * 0.25 +
    Math.sin(u * TAU * 9 + v * TAU * 7) * 0.15 +
    Math.cos(u * TAU * 13 + v * TAU * 11) * 0.08;

  const eps = 1 / size;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const dx = (heightAt(u + eps, v) - heightAt(u - eps, v)) * 2.2;
      const dy = (heightAt(u, v + eps) - heightAt(u, v - eps)) * 2.2;
      const len = Math.hypot(dx, dy, 1);
      const nx = (-dx / len) * 0.5 + 0.5;
      const ny = (-dy / len) * 0.5 + 0.5;
      const nz = (1 / len) * 0.5 + 0.5;
      const idx = (y * size + x) * 4;
      img.data[idx] = (nx * 255) | 0;
      img.data[idx + 1] = (ny * 255) | 0;
      img.data[idx + 2] = (nz * 255) | 0;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// High-res White Oak Hardwood (paired Albedo + Roughness maps for grazing floor sheen)
function createOakMaps() {
  const c = document.createElement('canvas');
  const r = document.createElement('canvas');
  c.width = r.width = 1024;
  c.height = r.height = 1024;
  const ctx = c.getContext('2d');
  const rtx = r.getContext('2d');

  ctx.fillStyle = '#7A5C43';
  ctx.fillRect(0, 0, 1024, 1024);
  rtx.fillStyle = '#686868';
  rtx.fillRect(0, 0, 1024, 1024);

  const plankW = 128;
  const plankH = 512;
  // Warm Roasted Cappuccino / Walnut-Oak palette
  const palette = ['#87674C', '#785A41', '#917054', '#6F523B', '#826248', '#74563E'];
  const roughs = ['#555555', '#666666', '#4D4D4D', '#5E5E5E'];

  for (let x = 0; x < 1024; x += plankW) {
    const col = (x / plankW) | 0;
    const stag = (col * 193) % plankH;
    for (let y = -plankH; y < 1024; y += plankH) {
      const idx = Math.abs(col * 3 + ((y + plankH) / plankH)) | 0;
      ctx.fillStyle = palette[idx % palette.length];
      ctx.fillRect(x + 2, y + stag + 2, plankW - 4, plankH - 4);

      rtx.fillStyle = roughs[idx % roughs.length];
      rtx.fillRect(x + 2, y + stag + 2, plankW - 4, plankH - 4);

      // Cathedral wood grain fibers
      for (let g = 4; g < plankW - 4; g += 3) {
        const alpha = 0.06 + ((g * 17) % 10) * 0.01;
        ctx.strokeStyle = `rgba(42, 26, 13, ${alpha})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(x + g, y + stag + 3);
        ctx.bezierCurveTo(
          x + g + Math.sin(g * 0.3) * 7,
          y + stag + plankH * 0.33,
          x + g - Math.cos(g * 0.25) * 7,
          y + stag + plankH * 0.66,
          x + g,
          y + stag + plankH - 3
        );
        ctx.stroke();
      }

      // Subtle wood knot
      if ((col + y) % 3 === 0) {
        const kx = x + 34 + ((col * 29) % 56);
        const ky = y + stag + 140 + ((col * 71) % 220);
        const kg = ctx.createRadialGradient(kx, ky, 1, kx, ky, 14);
        kg.addColorStop(0, 'rgba(40, 24, 12, 0.55)');
        kg.addColorStop(0.5, 'rgba(58, 36, 18, 0.22)');
        kg.addColorStop(1, 'rgba(58, 36, 18, 0)');
        ctx.fillStyle = kg;
        ctx.fillRect(kx - 15, ky - 15, 30, 30);
      }

      // Horizontal plank end-joint
      ctx.fillStyle = 'rgba(28, 17, 9, 0.65)';
      ctx.fillRect(x, y + stag, plankW, 2);
      rtx.fillStyle = '#DCDCDC';
      rtx.fillRect(x, y + stag, plankW, 2);
    }
    // Vertical bevel seam
    ctx.fillStyle = 'rgba(26, 16, 8, 0.72)';
    ctx.fillRect(x, 0, 2.2, 1024);
    rtx.fillStyle = '#E0E0E0';
    rtx.fillRect(x, 0, 2.2, 1024);
  }

  const map = new THREE.CanvasTexture(c);
  const roughMap = new THREE.CanvasTexture(r);
  [map, roughMap].forEach((t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3.5, 16);
    t.anisotropy = 8;
  });
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, roughMap };
}

// Baked Warm Oat-Latte / Steamed-Milk Wall Plaster with Soft Mocha AO
function createBakedWallTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#C9BCA9');    // warm mocha ceiling corner AO
  g.addColorStop(0.14, '#E4DACB');
  g.addColorStop(0.52, '#EDE4D7'); // creamy oat-latte mid-wall
  g.addColorStop(0.86, '#E1D6C6');
  g.addColorStop(1, '#C2B4A0');    // baseboard contact AO
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle Venetian plaster micro-texture
  for (let i = 0; i < 3800; i++) {
    const x = (Math.sin(i * 12.989) * 43758.54 % 1 + 1) % 1 * 512;
    const y = (Math.sin(i * 78.233) * 29432.12 % 1 + 1) % 1 * 512;
    ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.035)' : 'rgba(60,50,40,0.025)';
    ctx.fillRect(x, y, 4, 4);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(6, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Soft Gaussian Contact Shadow Decal Texture (V-Ray / Cycles grounded furniture look)
function createContactShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
  g.addColorStop(0, 'rgba(15, 10, 6, 0.72)');
  g.addColorStop(0.45, 'rgba(18, 12, 8, 0.38)');
  g.addColorStop(0.78, 'rgba(20, 14, 9, 0.10)');
  g.addColorStop(1, 'rgba(20, 14, 9, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

// Soft Wall-Floor Perimeter AO Strip
function createEdgeAOTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 32;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, 'rgba(18, 12, 7, 0.48)');
  g.addColorStop(0.12, 'rgba(18, 12, 7, 0)');
  g.addColorStop(0.88, 'rgba(18, 12, 7, 0)');
  g.addColorStop(1, 'rgba(18, 12, 7, 0.48)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 32);
  return new THREE.CanvasTexture(c);
}

// Warm Crema Marfil / Travertine Stone Texture (Counters & Bathroom Tile)
function createMarbleTexture(tiled = false) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#F2ECE2';
  ctx.fillRect(0, 0, 512, 512);

  // Organic warm cappuccino/caramel travertine veins
  for (let v = 0; v < 14; v++) {
    ctx.strokeStyle = v % 3 === 0 ? 'rgba(166, 136, 104, 0.22)' : 'rgba(138, 118, 98, 0.18)';
    ctx.lineWidth = 1 + (v % 3) * 1.4;
    ctx.beginPath();
    let x = (v * 67) % 512;
    let y = 0;
    ctx.moveTo(x, y);
    while (y < 512) {
      y += 42;
      x += Math.sin(y * 0.03 + v) * 26;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  if (tiled) {
    ctx.strokeStyle = 'rgba(168, 152, 134, 0.55)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= 512; x += 128) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 64) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if (tiled) tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTtcBoardTexture() {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 540;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#261E18';
  ctx.fillRect(0, 0, 768, 540);
  ctx.fillStyle = '#C8A27A';
  ctx.fillRect(0, 0, 768, 12);

  ctx.fillStyle = '#8C6849';
  ctx.fillRect(42, 40, 196, 36);
  ctx.fillStyle = '#FAF5EE';
  ctx.font = 'bold 17px Inter, sans-serif';
  ctx.fillText('TORONTO · TTC', 58, 64);

  ctx.fillStyle = '#F5EFE6';
  ctx.font = '600 32px Inter, sans-serif';
  ctx.fillText('Tiempos reales hacia tu escuela', 42, 124);

  const rows = [
    ['#DFBE99', 'Line 1 Yonge–University', 'North York → Bloor-Yonge', '22 min'],
    ['#B8926A', 'Line 2 Bloor–Danforth', 'The Annex → U of T / St. George', '12 min'],
    ['#DFBE99', 'Line 2 Bloor–Danforth', 'High Park → Downtown Campus', '24 min'],
    ['#E8D5BE', 'Airport Pickup Service', 'Pearson (YYZ) → Puerta de casa', 'Directo'],
  ];

  rows.forEach(([dot, line, route, time], idx) => {
    const y = 192 + idx * 82;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath(); ctx.moveTo(42, y + 28); ctx.lineTo(726, y + 28); ctx.stroke();

    ctx.fillStyle = dot;
    ctx.beginPath(); ctx.arc(56, y - 6, 9, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#F1F5F9';
    ctx.font = '600 21px Inter, sans-serif';
    ctx.fillText(route, 82, y);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '400 15px Inter, sans-serif';
    ctx.fillText(line, 82, y + 21);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 22px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(time, 720, y);
    ctx.textAlign = 'left';
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHubScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 320;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1F1915';
  ctx.fillRect(0, 0, 640, 320);
  ctx.fillStyle = '#2E251F';
  ctx.fillRect(0, 0, 640, 40);
  ctx.fillStyle = '#C8A27A';
  ctx.beginPath(); ctx.arc(24, 20, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#F5EFE6';
  ctx.font = '600 14px Inter, sans-serif';
  ctx.fillText('iHomestay · app.ihomehub.ca — Portal Oficial', 40, 25);

  const cards = [
    ['48', 'Estudiantes activos', '#C8A27A'],
    ['100%', 'Casas inspeccionadas', '#E5D1B8'],
    ['CAD', 'Stripe · Moneris · Interac', '#A67C52'],
  ];
  cards.forEach(([big, lbl, col], i) => {
    const x = 24 + i * 202;
    ctx.fillStyle = '#2B221C';
    ctx.fillRect(x, 62, 188, 108);
    ctx.fillStyle = col;
    ctx.fillRect(x, 62, 188, 3);
    ctx.fillStyle = '#FAF5EE';
    ctx.font = 'bold 34px Inter, sans-serif';
    ctx.fillText(big, x + 18, 114);
    ctx.fillStyle = '#B8A99A';
    ctx.font = '500 13px Inter, sans-serif';
    ctx.fillText(lbl, x + 18, 144);
  });

  ctx.fillStyle = '#2B221C';
  ctx.fillRect(24, 190, 592, 106);
  ctx.fillStyle = '#EDE4D8';
  ctx.font = '500 14px Inter, sans-serif';
  ctx.fillText('IH-2027-104 · North York · Match Asignado · Pagado $1,280 CAD', 42, 226);
  ctx.fillText('IH-2027-105 · The Annex  · TTC Línea 2   · Confirmado', 42, 256);
  ctx.fillStyle = '#C8A27A';
  ctx.fillText('● API Sincronizada 24/7 — 421 Eglinton Ave W, Toronto', 42, 282);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ==========================================================================
   ULTRA-REALISTIC ARCHVIZ 3D HOUSE BUILDER
   ========================================================================== */
export function buildHouseScene(canvas) {
  const w0 = window.innerWidth;
  const h0 = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(dpr);
  renderer.setSize(w0, h0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.74;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2('#231C17', 0.002);

  const camera = new THREE.PerspectiveCamera(48, w0 / h0, 0.1, 200);

  // MSAA 4x HDR Post-Processing Pipeline (Subtle controlled bloom — zero white glare)
  const rt = new THREE.WebGLRenderTarget(w0 * dpr, h0 * dpr, {
    type: THREE.HalfFloatType,
    samples: 4,
  });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(w0, h0), 0.11, 0.35, 1.25);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  // Controlled IBL Environment Map (reflections without flooding walls with light)
  const pmrem = new RoomEnvironment();
  const pmremGen = new THREE.PMREMGenerator(renderer);
  const envRT = pmremGen.fromScene(pmrem, 0.035);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.22;
  pmrem.dispose();
  pmremGen.dispose();

  const disposables = [envRT, rt];
  const loader = new THREE.TextureLoader();
  const loadPhoto = (url) => {
    const t = loader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    disposables.push(t);
    return t;
  };

  const texDinner = loadPhoto('/images/dinner-table.jpg');
  const texBedroom = loadPhoto('/images/student-bedroom.jpg');
  const texCity = loadPhoto('/images/toronto-city.jpg');

  const { map: texOak, roughMap: texOakRough } = createOakMaps();
  const texWallBaked = createBakedWallTexture();
  const texContactShadow = createContactShadowTexture();
  const texEdgeAO = createEdgeAOTexture();
  const texMarble = createMarbleTexture(false);
  const texMarbleTile = createMarbleTexture(true);
  const texWaterNormals = createWaterNormals();
  const texTtc = createTtcBoardTexture();
  const texHubScreen = createHubScreenTexture();
  disposables.push(
    texOak, texOakRough, texWallBaked, texContactShadow, texEdgeAO,
    texMarble, texMarbleTile, texWaterNormals, texTtc, texHubScreen
  );

  /* Physically-Based ArchViz Materials */
  const matOak = new THREE.MeshPhysicalMaterial({
    map: texOak,
    roughnessMap: texOakRough,
    bumpMap: texOakRough,
    bumpScale: 0.008,
    roughness: 0.42,
    clearcoat: 0.28,
    clearcoatRoughness: 0.32,
  });
  const matWall = new THREE.MeshStandardMaterial({
    map: texWallBaked,
    bumpMap: texWallBaked,
    bumpScale: 0.004,
    roughness: 0.88,
  });
  const matTrim = new THREE.MeshPhysicalMaterial({
    color: '#F5EFE6',
    roughness: 0.34,
    clearcoat: 0.18,
    clearcoatRoughness: 0.35,
  });
  const matNavyArchTrim = new THREE.MeshPhysicalMaterial({
    color: '#D8C8B4', // Warm Cappuccino Foam Archway & Baseboard Trim
    roughness: 0.38,
    clearcoat: 0.18,
  });
  const matPurpleDoorLacquer = new THREE.MeshPhysicalMaterial({
    color: '#F7F3EC', // Classic Cream-White Exterior Door
    roughness: 0.28,
    clearcoat: 0.35,
  });
  const matPurplePanel = new THREE.MeshPhysicalMaterial({
    color: '#EFE8DC', // Subtle Warm Cream Molded Panels
    roughness: 0.32,
    clearcoat: 0.25,
  });
  const matCeiling = new THREE.MeshStandardMaterial({
    color: '#F6F1E9',
    roughness: 0.92,
  });
  const matWalnut = new THREE.MeshPhysicalMaterial({
    color: '#523722',
    map: texOak,
    roughness: 0.34,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28,
  });
  const matLightOak = new THREE.MeshPhysicalMaterial({
    color: '#C8A782',
    map: texOak,
    roughness: 0.38,
    clearcoat: 0.22,
  });
  const matBrass = new THREE.MeshStandardMaterial({
    color: '#D5B167',
    roughness: 0.2,
    metalness: 0.92,
  });
  const matChrome = new THREE.MeshStandardMaterial({
    color: '#E2E8F0',
    roughness: 0.12,
    metalness: 0.96,
  });
  const matDarkMetal = new THREE.MeshStandardMaterial({
    color: '#2B221C', // Deep Espresso Metal
    roughness: 0.38,
    metalness: 0.55,
  });
  const matBrandCabinet = new THREE.MeshPhysicalMaterial({
    color: '#7D6754', // Warm Cappuccino / Taupe Cabinetry
    roughness: 0.38,
    clearcoat: 0.22,
    clearcoatRoughness: 0.3,
  });
  const matBrandPurple = new THREE.MeshStandardMaterial({
    color: '#B59E87', // Warm Latte Taupe Accent Wall
    bumpMap: texWallBaked,
    bumpScale: 0.008,
    roughness: 0.88,
  });
  const matBrandPink = new THREE.MeshStandardMaterial({
    color: '#A47856', // Caramel / Cinnamon Accent
    roughness: 0.65,
  });
  const matBrandSand = new THREE.MeshStandardMaterial({
    color: '#DEC9B0', // Steamed Milk / Cashmere Sand
    bumpMap: texWallBaked,
    bumpScale: 0.01,
    roughness: 0.86,
  });
  const matBrandSkyGlow = new THREE.MeshStandardMaterial({
    color: '#FFF6E8',
    emissive: '#E6BA82', // Warm 2700K Champagne Cove Light
    emissiveIntensity: 0.55,
  });
  const matBrandPinkGlow = new THREE.MeshStandardMaterial({
    color: '#FFF5E6',
    emissive: '#DDA76A',
    emissiveIntensity: 0.6,
  });
  const matBrandVioletGlow = new THREE.MeshStandardMaterial({
    color: '#FFF6E8',
    emissive: '#E6BA82',
    emissiveIntensity: 0.55,
  });
  const matMarble = new THREE.MeshPhysicalMaterial({
    map: texMarble,
    roughness: 0.1,
    clearcoat: 0.9,
    clearcoatRoughness: 0.08,
  });
  const matBathTile = new THREE.MeshPhysicalMaterial({
    map: texMarbleTile,
    bumpMap: texMarbleTile,
    bumpScale: 0.006,
    roughness: 0.14,
    clearcoat: 0.75,
  });
  const matGlass = new THREE.MeshPhysicalMaterial({
    color: '#E8F4FA',
    transparent: true,
    opacity: 0.26,
    roughness: 0.04,
    metalness: 0.08,
    reflectivity: 0.98,
    clearcoat: 1.0,
  });
  const matSheerCurtain = new THREE.MeshStandardMaterial({
    color: '#FCFBF8',
    transparent: true,
    opacity: 0.74,
    roughness: 0.95,
    side: THREE.DoubleSide,
  });
  const matSageBoucle = new THREE.MeshStandardMaterial({
    color: '#D8C9B6', // Warm Oat-Latte Bouclé Sofa
    bumpMap: texWallBaked,
    bumpScale: 0.015,
    roughness: 0.92,
  });
  const matNavyLinen = new THREE.MeshStandardMaterial({
    color: '#6E5846', // Rich Mocha / Espresso Linen Duvet
    bumpMap: texWallBaked,
    bumpScale: 0.012,
    roughness: 0.88,
  });
  const matCreamFabric = new THREE.MeshStandardMaterial({
    color: '#F3ECE2', // Steamed Foam Cream Linen
    bumpMap: texWallBaked,
    bumpScale: 0.012,
    roughness: 0.9,
  });
  const matTerra = new THREE.MeshStandardMaterial({
    color: '#9C7355', // Roasted Caramel Pottery & Accent
    roughness: 0.65,
  });
  const matFoliage = new THREE.MeshStandardMaterial({
    color: '#2E643C',
    roughness: 0.48,
    side: THREE.DoubleSide,
  });
  const matWarmBulb = new THREE.MeshStandardMaterial({
    color: '#FEF3C7',
    emissive: '#F59E0B',
    emissiveIntensity: 1.45,
  });
  const matCoolLED = new THREE.MeshStandardMaterial({
    color: '#E0F2FE',
    emissive: '#BAE6FD',
    emissiveIntensity: 0.9,
  });
  const matContactShadow = new THREE.MeshBasicMaterial({
    map: texContactShadow,
    transparent: true,
    depthWrite: false,
    opacity: 0.68,
  });

  /* Helpers */
  const addMesh = (parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, cast = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    disposables.push(geo);
    return m;
  };

  // Grounded V-Ray style soft contact shadow decal
  const addContactShadow = (parent, x, z, w, d, opacity = 0.65) => {
    const mat = matContactShadow.clone();
    mat.opacity = opacity;
    disposables.push(mat);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.004, z);
    parent.add(m);
    disposables.push(m.geometry);
  };

  // Pleated 3D Sheer Curtain Panel
  const addCurtain = (parent, width, height, x, y, z, ry) => {
    const geo = new THREE.PlaneGeometry(width, height, 28, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      pos.setZ(i, Math.sin(px * 36) * 0.045);
    }
    geo.computeVertexNormals();
    addMesh(parent, geo, matSheerCurtain, x, y, z, 0, ry, 0, false);
  };

  // Volumetric Window Sunbeam Shaft (subtle atmospheric veil, not bright glare)
  const matSunbeam = new THREE.MeshBasicMaterial({
    color: '#FFF6D6',
    transparent: true,
    opacity: 0.028,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  disposables.push(matSunbeam);

  const addFramedArt = (parent, tex, w, h, x, y, z, ry) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    addMesh(g, new RoundedBoxGeometry(w + 0.14, h + 0.14, 0.045, 2, 0.008), matWalnut, 0, 0, 0);
    addMesh(g, new THREE.BoxGeometry(w + 0.05, h + 0.05, 0.05), matTrim, 0, 0, 0.003, 0, 0, 0, false);
    const picMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.32 });
    disposables.push(picMat);
    addMesh(g, new THREE.PlaneGeometry(w - 0.1, h - 0.1), picMat, 0, 0, 0.03, 0, 0, 0, false);
    // Brass gallery picture-light bar above frame
    addMesh(g, new CylinderBarGeo(w * 0.48), matBrass, 0, h / 2 + 0.16, 0.12, 0, 0, Math.PI / 2);
    parent.add(g);
  };

  function CylinderBarGeo(len) {
    return new THREE.CylinderGeometry(0.016, 0.016, len, 12);
  }
  function SphereDotGeo() {
    return new THREE.SphereGeometry(0.042, 16, 12);
  }

  // Curved Gooseneck Faucet (TubeGeometry)
  const createFaucet = (mat) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.22, 0),
      new THREE.Vector3(0.09, 0.28, 0),
      new THREE.Vector3(0.16, 0.2, 0),
    ]);
    const geo = new THREE.TubeGeometry(curve, 20, 0.012, 10, false);
    disposables.push(geo);
    return new THREE.Mesh(geo, mat);
  };

  /* ========================================================================
     1. EXTERIOR PREETHAM ATMOSPHERIC SKY + REAL GLSL OCEAN WATER + 3D DOOR
     ======================================================================== */
  const exteriorGroup = new THREE.Group();
  scene.add(exteriorGroup);

  const sky = new Sky();
  sky.scale.setScalar(450);
  sky.renderOrder = -5;
  const skyUniforms = sky.material.uniforms;
  skyUniforms['turbidity'].value = 3.5;
  skyUniforms['rayleigh'].value = 1.45;
  skyUniforms['mieCoefficient'].value = 0.004;
  skyUniforms['mieDirectionalG'].value = 0.82;
  sky.material.depthWrite = false;

  const sunVec = new THREE.Vector3();
  const phi = THREE.MathUtils.degToRad(90 - 24);
  const theta = THREE.MathUtils.degToRad(195);
  sunVec.setFromSphericalCoords(1, phi, theta);
  skyUniforms['sunPosition'].value.copy(sunVec);
  exteriorGroup.add(sky);

  // Real GLSL Reflective Animated Water (strictly outside z >= 0.02)
  const waterGeo = new THREE.PlaneGeometry(140, 75);
  const water = new Water(waterGeo, {
    textureWidth: 512,
    textureHeight: 512,
    waterNormals: texWaterNormals,
    sunDirection: sunVec.clone().normalize(),
    sunColor: 0xfff5e4,
    waterColor: 0x627c94,
    distortionScale: 0.65,
    fog: false,
  });
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, -0.01, 37.52);
  water.renderOrder = -3;
  exteriorGroup.add(water);
  disposables.push(waterGeo);

  const sunLight = new THREE.DirectionalLight('#FFF8EB', 1.15);
  sunLight.position.set(8, 14, 16);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  exteriorGroup.add(sunLight);

  scene.add(new THREE.HemisphereLight('#DCE6F7', '#3B322C', 0.2));

  // WebGL Depth-Mask Portal Occluder around the lone white doorframe
  const portalMaskMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: true });
  disposables.push(portalMaskMat);
  const portalOccluder = new THREE.Group();
  const addMask = (w, h, x, y) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), portalMaskMat);
    m.position.set(x, y, 0.01);
    m.renderOrder = -2;
    portalOccluder.add(m);
    disposables.push(m.geometry);
  };
  addMask(50, 24, -25.69, 9);
  addMask(50, 24, 25.69, 9);
  addMask(1.38, 20, 0, 12.44);
  addMask(50, 10, 0, -5.05);
  scene.add(portalOccluder);

  // Iconic 3D Branded Front Door at z = 0: Crisp #FFFFFF Frame + Glossy #191954/#4D0A96 Lacquered Door + #ED2193 Accent
  const doorFrameGroup = new THREE.Group();
  scene.add(doorFrameGroup);
  addMesh(doorFrameGroup, new RoundedBoxGeometry(0.14, 2.48, 0.24, 3, 0.015), matTrim, -0.69, 1.24, 0);
  addMesh(doorFrameGroup, new RoundedBoxGeometry(0.14, 2.48, 0.24, 3, 0.015), matTrim, 0.69, 1.24, 0);
  addMesh(doorFrameGroup, new RoundedBoxGeometry(1.58, 0.16, 0.26, 3, 0.015), matTrim, 0, 2.45, 0);
  // Remove neon pink lintel & pink door dot -> clean brass threshold
  addMesh(doorFrameGroup, new RoundedBoxGeometry(1.54, 0.035, 0.27, 2, 0.008), matBrass, 0, 0.018, 0);

  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.61, 0, 0.02);
  doorFrameGroup.add(doorPivot);
  addMesh(doorPivot, new RoundedBoxGeometry(1.22, 2.34, 0.068, 3, 0.01), matPurpleDoorLacquer, 0.61, 1.19, 0);
  addMesh(doorPivot, new RoundedBoxGeometry(0.86, 0.96, 0.084, 3, 0.012), matPurplePanel, 0.61, 1.67, 0);
  addMesh(doorPivot, new RoundedBoxGeometry(0.86, 0.66, 0.084, 3, 0.012), matPurplePanel, 0.61, 0.63, 0);
  // Brushed Brass Lever Handle + Lock Cylinder
  addMesh(doorPivot, new THREE.CylinderGeometry(0.03, 0.03, 0.095, 18), matBrass, 1.08, 1.12, 0, Math.PI / 2, 0, 0);
  addMesh(doorPivot, new RoundedBoxGeometry(0.13, 0.024, 0.024, 3, 0.008), matBrass, 1.03, 1.12, 0.068);
  addMesh(doorPivot, new RoundedBoxGeometry(0.13, 0.024, 0.024, 3, 0.008), matBrass, 1.03, 1.12, -0.068);
  addMesh(doorPivot, new THREE.CylinderGeometry(0.018, 0.018, 0.085, 14), matBrass, 1.08, 1.02, 0, Math.PI / 2, 0, 0);
  [0.42, 1.18, 1.96].forEach((hy) => {
    addMesh(doorPivot, new THREE.CylinderGeometry(0.012, 0.012, 0.09, 12), matBrass, 0, hy, 0.03);
  });

  /* ========================================================================
     2. INTERIOR ARCHITECTURAL SHELL WITH WAINSCOTING, AO & COFFERED TRIM
     ======================================================================== */
  const houseGroup = new THREE.Group();
  scene.add(houseGroup);

  const W = 6.6;
  const H = 3.3;
  const L = 31.0;

  // Oak Floor + Baked Perimeter Wall-Floor AO Overlay
  addMesh(houseGroup, new THREE.PlaneGeometry(W, L), matOak, 0, 0, -L / 2, -Math.PI / 2, 0, 0, false);
  const edgeAOMat = new THREE.MeshBasicMaterial({ map: texEdgeAO, transparent: true, depthWrite: false });
  disposables.push(edgeAOMat);
  addMesh(houseGroup, new THREE.PlaneGeometry(W, L), edgeAOMat, 0, 0.002, -L / 2, -Math.PI / 2, 0, 0, false);

  // Ceiling + Perimeter Cove Moulding
  addMesh(houseGroup, new THREE.PlaneGeometry(W, L), matCeiling, 0, H, -L / 2, Math.PI / 2, 0, 0, false);
  addMesh(houseGroup, new THREE.PlaneGeometry(L, H), matWall, -W / 2, H / 2, -L / 2, 0, Math.PI / 2, 0, false);
  addMesh(houseGroup, new THREE.PlaneGeometry(L, H), matWall, W / 2, H / 2, -L / 2, 0, -Math.PI / 2, 0, false);

  // Entry Interior Wall
  addMesh(houseGroup, new THREE.BoxGeometry(2.68, H, 0.22), matWall, -1.96, H / 2, -0.12);
  addMesh(houseGroup, new THREE.BoxGeometry(2.68, H, 0.22), matWall, 1.96, H / 2, -0.12);
  addMesh(houseGroup, new THREE.BoxGeometry(1.24, H - 2.38, 0.22), matWall, 0, 2.38 + (H - 2.38) / 2, -0.12);

  // Navy (#191954) Baseboards, Brand Chair-Rail Wainscoting & Crown Cove LED Strips along House Walls!
  [-W / 2 + 0.025, W / 2 - 0.025].forEach((wx, idx) => {
    addMesh(houseGroup, new THREE.BoxGeometry(0.055, 0.16, L), matNavyArchTrim, wx, 0.08, -L / 2);
    addMesh(houseGroup, new THREE.BoxGeometry(0.035, 0.045, L), matTrim, wx, 0.96, -L / 2);
    addMesh(houseGroup, new THREE.BoxGeometry(0.08, 0.11, L), matTrim, wx, H - 0.055, -L / 2);
    // Subtle recessed architectural LED cove line along ceiling (Violet #6200CC left, Celeste #08B2E3 right)
    addMesh(
      houseGroup,
      new THREE.BoxGeometry(0.02, 0.02, L - 1),
      idx === 0 ? matBrandVioletGlow : matBrandSkyGlow,
      wx + (idx === 0 ? 0.05 : -0.05),
      H - 0.12,
      -L / 2,
      0, 0, 0, false
    );
  });

  // Branded Feature Accent Wall Panels inside Rooms (Navy #191954, Purple #4D0A96, Arena #F5DD90)
  // Room 1 Dining Left Accent Panel (#191954)
  addMesh(houseGroup, new THREE.BoxGeometry(0.02, 2.95, 3.6), matNavyArchTrim, -W / 2 + 0.012, 1.56, -3.1);
  // Room 2 Living Fireplace Left Feature Wall (#4D0A96 Royal Purple)
  addMesh(houseGroup, new THREE.BoxGeometry(0.02, 2.95, 4.4), matBrandPurple, -W / 2 + 0.012, 1.56, -8.4);
  // Room 3 Bedroom Headboard Feature Wall (#191954 Deep Navy + #ED2193 Vertical Trim Strip)
  addMesh(houseGroup, new THREE.BoxGeometry(0.02, 2.95, 3.8), matNavyArchTrim, -W / 2 + 0.012, 1.56, -13.5);
  addMesh(houseGroup, new THREE.BoxGeometry(0.028, 2.95, 0.05), matBrandPink, -W / 2 + 0.016, 1.56, -11.6);
  // Room 4 Bathroom Accent Wall (#08B2E3 subtle sky-ceramic border + #191954 feature backdrop)
  addMesh(houseGroup, new THREE.BoxGeometry(0.02, 2.95, 2.4), matNavyArchTrim, -W / 2 + 0.012, 1.56, -18.2);

  // Thick 3D Partition Archways between Rooms — Framed in iHomestay Navy (#191954) & Rosa (#ED2193) keystone!
  [-5.8, -11.0, -16.2, -21.4, -26.4].forEach((pz) => {
    const g = new THREE.Group();
    g.position.set(0, 0, pz);
    addMesh(g, new THREE.BoxGeometry(1.95, H, 0.28), matWall, -W / 2 + 0.975, H / 2, 0);
    addMesh(g, new THREE.BoxGeometry(1.95, H, 0.28), matWall, W / 2 - 0.975, H / 2, 0);
    addMesh(g, new THREE.BoxGeometry(2.7, H - 2.68, 0.28), matWall, 0, 2.68 + (H - 2.68) / 2, 0);
    addMesh(g, new RoundedBoxGeometry(0.11, 2.7, 0.34, 2, 0.01), matNavyArchTrim, -1.35, 1.35, 0);
    addMesh(g, new RoundedBoxGeometry(0.11, 2.7, 0.34, 2, 0.01), matNavyArchTrim, 1.35, 1.35, 0);
    addMesh(g, new RoundedBoxGeometry(2.86, 0.12, 0.35, 2, 0.01), matNavyArchTrim, 0, 2.7, 0);
    // Subtle Brand Pink (#ED2193) accent bar centered on archway lintel
    addMesh(g, new RoundedBoxGeometry(0.55, 0.03, 0.37, 2, 0.006), matBrandPink, 0, 2.7, 0);
    addMesh(g, new THREE.BoxGeometry(1.9, 0.16, 0.31), matNavyArchTrim, -W / 2 + 0.95, 0.08, 0);
    addMesh(g, new THREE.BoxGeometry(1.9, 0.16, 0.31), matNavyArchTrim, W / 2 - 0.95, 0.08, 0);
    addContactShadow(houseGroup, -2.3, pz, 2.1, 0.7, 0.45);
    addContactShadow(houseGroup, 2.3, pz, 2.1, 0.7, 0.45);
    houseGroup.add(g);
  });

  const addRoomLight = (x, z, color = '#FFE0AD', intensity = 4.4, pendant = false) => {
    const pl = new THREE.PointLight(color, intensity * 0.38, 8.8, 1.9);
    pl.position.set(x, pendant ? 2.16 : 2.95, z);
    pl.castShadow = pendant;
    if (pendant) {
      pl.shadow.mapSize.set(1024, 1024);
      pl.shadow.bias = -0.0015;
      pl.shadow.radius = 3.5;
      addMesh(houseGroup, new THREE.CylinderGeometry(0.06, 0.06, 0.03, 16), matBrass, x, H - 0.015, z, 0, 0, 0, false);
      addMesh(houseGroup, new THREE.CylinderGeometry(0.007, 0.007, 0.98, 8), matDarkMetal, x, 2.8, z, 0, 0, 0, false);
      // Ribbed Designer Glass/Brass Pendant
      addMesh(houseGroup, new THREE.SphereGeometry(0.25, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56), matDarkMetal, x, 2.32, z);
      addMesh(houseGroup, new THREE.TorusGeometry(0.245, 0.012, 10, 32), matBrass, x, 2.28, z, Math.PI / 2, 0, 0, false);
      addMesh(houseGroup, new THREE.SphereGeometry(0.065, 16, 12), matWarmBulb, x, 2.24, z, 0, 0, 0, false);
    } else {
      addMesh(houseGroup, new THREE.CylinderGeometry(0.1, 0.1, 0.02, 18), matTrim, x, H - 0.01, z, 0, 0, 0, false);
      addMesh(houseGroup, new THREE.CylinderGeometry(0.068, 0.068, 0.025, 18), matWarmBulb, x, H - 0.015, z, 0, 0, 0, false);
    }
    houseGroup.add(pl);
    return pl;
  };

  /* ========================================================================
     ROOM 1: COCINA & COMEDOR (z = -3.1)
     ======================================================================== */
  addRoomLight(-1.35, -3.1, '#FFE0AC', 5.0, true);
  addRoomLight(1.75, -3.1, '#FFF3DB', 3.6, false);

  // Rug + Grounded Dining Table
  addMesh(houseGroup, new RoundedBoxGeometry(2.55, 0.016, 2.95, 2, 0.006), matCreamFabric, -1.35, 0.009, -3.1);
  addContactShadow(houseGroup, -1.35, -3.1, 1.85, 2.45, 0.72);
  addMesh(houseGroup, new RoundedBoxGeometry(1.36, 0.058, 1.98, 4, 0.02), matWalnut, -1.35, 0.76, -3.1);
  [[-1.9, -2.25], [-0.8, -2.25], [-1.9, -3.95], [-0.8, -3.95]].forEach(([lx, lz]) => {
    addMesh(houseGroup, new THREE.CylinderGeometry(0.034, 0.02, 0.74, 14), matWalnut, lx, 0.37, lz);
    addContactShadow(houseGroup, lx, lz, 0.25, 0.25, 0.65);
  });

  const addSculptedChair = (cx, cz, rotY) => {
    const cg = new THREE.Group();
    cg.position.set(cx, 0, cz);
    cg.rotation.y = rotY;
    addContactShadow(houseGroup, cx, cz, 0.68, 0.68, 0.58);
    addMesh(cg, new RoundedBoxGeometry(0.47, 0.06, 0.46, 3, 0.02), matCreamFabric, 0, 0.46, 0);
    addMesh(cg, new RoundedBoxGeometry(0.46, 0.38, 0.045, 3, 0.02), matWalnut, 0, 0.73, -0.2, -0.08, 0, 0);
    [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]].forEach(([ox, oz]) => {
      addMesh(cg, new THREE.CylinderGeometry(0.018, 0.013, 0.45, 10), matWalnut, ox, 0.225, oz);
    });
    houseGroup.add(cg);
  };
  addSculptedChair(-2.18, -2.65, Math.PI / 2);
  addSculptedChair(-2.18, -3.55, Math.PI / 2);
  addSculptedChair(-0.52, -2.65, -Math.PI / 2);
  addSculptedChair(-0.52, -3.55, -Math.PI / 2);

  // LatheGeometry Turned Ceramic Vase & Blown Wine Glasses on Table
  const vasePts = [
    new THREE.Vector2(0.0, 0),
    new THREE.Vector2(0.07, 0),
    new THREE.Vector2(0.11, 0.1),
    new THREE.Vector2(0.055, 0.22),
    new THREE.Vector2(0.07, 0.26),
  ];
  addMesh(houseGroup, new THREE.LatheGeometry(vasePts, 24), matTerra, -1.35, 0.79, -3.1);
  addMesh(houseGroup, new THREE.SphereGeometry(0.14, 16, 14), matFoliage, -1.35, 1.12, -3.1);

  const glassPts = [
    new THREE.Vector2(0, 0), new THREE.Vector2(0.035, 0), new THREE.Vector2(0.005, 0.01),
    new THREE.Vector2(0.005, 0.08), new THREE.Vector2(0.042, 0.12), new THREE.Vector2(0.036, 0.18),
  ];
  const wineGeo = new THREE.LatheGeometry(glassPts, 18);
  [[-1.62, -2.65], [-1.62, -3.55], [-1.08, -2.65], [-1.08, -3.55]].forEach(([px, pz]) => {
    addMesh(houseGroup, new THREE.CylinderGeometry(0.155, 0.11, 0.018, 24), matMarble, px, 0.8, pz);
    addMesh(houseGroup, wineGeo.clone(), matGlass, px + 0.17, 0.79, pz + 0.14);
  });

  addFramedArt(houseGroup, texDinner, 1.65, 1.15, -W / 2 + 0.03, 1.72, -3.1, Math.PI / 2);

  // Right Wall: Custom Designer Kitchen (Stainless Fridge, Marble Counter, Sink + Gooseneck Faucet, Range Hood)
  addContactShadow(houseGroup, 2.86, -1.55, 1.05, 1.2, 0.75);
  addMesh(houseGroup, new RoundedBoxGeometry(0.78, 2.12, 0.96, 3, 0.025), matChrome, 2.86, 1.06, -1.55);
  addMesh(houseGroup, new THREE.CylinderGeometry(0.013, 0.013, 0.72, 12), matDarkMetal, 2.45, 1.42, -1.48);
  addMesh(houseGroup, new THREE.CylinderGeometry(0.013, 0.013, 0.72, 12), matDarkMetal, 2.45, 1.42, -1.62);

  addContactShadow(houseGroup, 2.94, -3.48, 0.95, 3.0, 0.75);
  addMesh(houseGroup, new RoundedBoxGeometry(0.66, 0.88, 2.8, 2, 0.01), matBrandCabinet, 2.94, 0.44, -3.48);
  addMesh(houseGroup, new RoundedBoxGeometry(0.71, 0.05, 2.84, 2, 0.01), matMarble, 2.92, 0.905, -3.48);
  addMesh(houseGroup, new THREE.BoxGeometry(0.03, 0.78, 2.8), matBathTile, 3.27, 1.3, -3.48);
  addMesh(houseGroup, new RoundedBoxGeometry(0.42, 0.82, 1.82, 2, 0.01), matTrim, 3.06, 2.1, -3.96);
  // Under-cabinet warm LED strip
  addMesh(houseGroup, new THREE.BoxGeometry(0.04, 0.02, 1.75), matWarmBulb, 2.96, 1.68, -3.96, 0, 0, 0, false);
  // Brushed Steel Range Hood Chimney + Stove
  addMesh(houseGroup, new RoundedBoxGeometry(0.54, 0.08, 0.84, 2, 0.01), matChrome, 2.98, 1.76, -2.56);
  addMesh(houseGroup, new THREE.BoxGeometry(0.32, 1.46, 0.36), matChrome, 3.08, 2.53, -2.56);
  addMesh(houseGroup, new RoundedBoxGeometry(0.69, 0.89, 0.84, 2, 0.015), matChrome, 2.92, 0.445, -2.56);
  addMesh(houseGroup, new THREE.BoxGeometry(0.55, 0.46, 0.66), matDarkMetal, 2.57, 0.42, -2.56);
  // Kitchen Sink + Curved Gooseneck Faucet
  const kFaucet = createFaucet(matBrass);
  kFaucet.position.set(3.16, 0.93, -4.05);
  kFaucet.rotation.y = Math.PI;
  houseGroup.add(kFaucet);

  /* ========================================================================
     ROOM 2: SALA FAMILIAR (z = -8.4)
     ======================================================================== */
  addRoomLight(1.05, -8.4, '#FFE2B4', 4.4, true);

  // Bouclé Sage Sofa + Grounded Contact Shadow
  addContactShadow(houseGroup, 1.75, -8.4, 1.3, 2.8, 0.78);
  const sofaG = new THREE.Group();
  sofaG.position.set(1.75, 0, -8.4);
  addMesh(sofaG, new RoundedBoxGeometry(0.96, 0.24, 2.48, 4, 0.05), matSageBoucle, 0, 0.24, 0);
  [-0.75, 0, 0.75].forEach((sz) => {
    addMesh(sofaG, new RoundedBoxGeometry(0.86, 0.17, 0.73, 5, 0.055), matSageBoucle, -0.04, 0.43, sz);
    addMesh(sofaG, new RoundedBoxGeometry(0.24, 0.48, 0.73, 5, 0.06), matSageBoucle, 0.34, 0.69, sz, 0, 0, 0.12);
  });
  addMesh(sofaG, new RoundedBoxGeometry(0.96, 0.58, 0.21, 5, 0.05), matSageBoucle, 0, 0.39, -1.23);
  addMesh(sofaG, new RoundedBoxGeometry(0.96, 0.58, 0.21, 5, 0.05), matSageBoucle, 0, 0.39, 1.23);
  addMesh(sofaG, new RoundedBoxGeometry(0.16, 0.36, 0.36, 4, 0.06), matBrandPink, 0.15, 0.62, -0.92, 0.15, 0.2, -0.22);
  addMesh(sofaG, new RoundedBoxGeometry(0.16, 0.36, 0.36, 4, 0.06), matBrandSand, 0.15, 0.62, 0.92, -0.15, -0.2, -0.22);
  houseGroup.add(sofaG);

  // Curved Brass Arc Floor Lamp sweeping over Sofa
  const arcCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(2.2, 0.04, -9.95),
    new THREE.Vector3(2.2, 1.55, -9.95),
    new THREE.Vector3(1.85, 2.22, -9.55),
    new THREE.Vector3(1.35, 2.15, -9.15),
  ]);
  const arcGeo = new THREE.TubeGeometry(arcCurve, 28, 0.015, 10, false);
  addMesh(houseGroup, arcGeo, matBrass, 0, 0, 0);
  addMesh(houseGroup, new THREE.CylinderGeometry(0.18, 0.18, 0.04, 24), matMarble, 2.2, 0.02, -9.95);
  addMesh(houseGroup, new THREE.CylinderGeometry(0.18, 0.22, 0.24, 24), matWarmBulb, 1.35, 2.04, -9.15, 0, 0, 0, false);

  // Rug + Coffee Table + Books + Coffee Mug
  addMesh(houseGroup, new RoundedBoxGeometry(2.75, 0.016, 3.25, 2, 0.006), matCreamFabric, 0.85, 0.009, -8.4);
  addContactShadow(houseGroup, 0.45, -8.4, 1.25, 1.25, 0.68);
  addMesh(houseGroup, new THREE.CylinderGeometry(0.55, 0.55, 0.05, 32), matLightOak, 0.45, 0.42, -8.4);
  addMesh(houseGroup, new THREE.CylinderGeometry(0.24, 0.3, 0.39, 24), matWalnut, 0.45, 0.2, -8.4);
  addMesh(houseGroup, new RoundedBoxGeometry(0.26, 0.045, 0.34, 2, 0.008), matNavyLinen, 0.4, 0.47, -8.35, 0, 0.28, 0);
  addMesh(houseGroup, new THREE.CylinderGeometry(0.042, 0.038, 0.09, 18), matCreamFabric, 0.58, 0.49, -8.55);

  // Multi-leaf Sculpted Monstera Plant
  const addPlant = (px, pz) => {
    addContactShadow(houseGroup, px, pz, 0.6, 0.6, 0.65);
    addMesh(houseGroup, new THREE.CylinderGeometry(0.2, 0.15, 0.38, 20), matTerra, px, 0.19, pz);
    for (let lf = 0; lf < 7; lf++) {
      const ang = (lf / 7) * Math.PI * 2;
      const stem = new THREE.CatmullRomCurve3([
        new THREE.Vector3(px, 0.36, pz),
        new THREE.Vector3(px + Math.cos(ang) * 0.16, 0.78, pz + Math.sin(ang) * 0.16),
        new THREE.Vector3(px + Math.cos(ang) * 0.34, 1.05 + (lf % 3) * 0.12, pz + Math.sin(ang) * 0.34),
      ]);
      addMesh(houseGroup, new THREE.TubeGeometry(stem, 12, 0.009, 6, false), matFoliage, 0, 0, 0);
      addMesh(
        houseGroup,
        new THREE.CircleGeometry(0.16, 12),
        matFoliage,
        px + Math.cos(ang) * 0.34,
        1.05 + (lf % 3) * 0.12,
        pz + Math.sin(ang) * 0.34,
        -Math.PI / 3,
        ang,
        0
      );
    }
  };
  addPlant(2.28, -6.72);

  // Left Wall: Marble Fireplace + Animated Multi-Flame Hearth + Bookcases + TV
  addContactShadow(houseGroup, -3.02, -8.4, 0.85, 1.9, 0.7);
  addMesh(houseGroup, new RoundedBoxGeometry(0.46, 1.34, 1.58, 2, 0.015), matMarble, -3.06, 0.67, -8.4);
  addMesh(houseGroup, new RoundedBoxGeometry(0.55, 0.09, 1.74, 2, 0.01), matWalnut, -3.01, 1.35, -8.4);
  addMesh(houseGroup, new THREE.BoxGeometry(0.38, 0.8, 0.94), matDarkMetal, -2.97, 0.46, -8.4);
  // Birch logs + Glowing flames
  addMesh(houseGroup, new THREE.CylinderGeometry(0.045, 0.045, 0.56, 12), matWalnut, -2.92, 0.16, -8.4, Math.PI / 2, 0.15, 0);
  const fireMat = new THREE.MeshStandardMaterial({ color: '#FDE047', emissive: '#F97316', emissiveIntensity: 4.0 });
  disposables.push(fireMat);
  const flame1 = addMesh(houseGroup, new THREE.ConeGeometry(0.11, 0.34, 12), fireMat, -2.91, 0.32, -8.32, 0, 0, 0, false);
  const flame2 = addMesh(houseGroup, new THREE.ConeGeometry(0.09, 0.28, 12), fireMat, -2.91, 0.29, -8.48, 0, 0, 0, false);
  const fireLight = new THREE.PointLight('#FF7A22', 3.8, 7.5, 1.7);
  fireLight.position.set(-2.5, 0.55, -8.4);
  houseGroup.add(fireLight);

  addMesh(houseGroup, new RoundedBoxGeometry(0.055, 0.88, 1.54, 2, 0.01), matDarkMetal, -3.24, 2.06, -8.4);

  [-6.95, -9.85].forEach((bz) => {
    addContactShadow(houseGroup, -3.08, bz, 0.65, 1.3, 0.68);
    addMesh(houseGroup, new THREE.BoxGeometry(0.38, 2.38, 1.06), matWalnut, -3.1, 1.19, bz);
    [0.55, 1.08, 1.62, 2.14].forEach((sy, sIdx) => {
      addMesh(houseGroup, new THREE.BoxGeometry(0.36, 0.035, 0.99), matLightOak, -3.08, sy, bz);
      for (let b = 0; b < 6; b++) {
        const bMat = [matNavyLinen, matTerra, matCreamFabric, matSageBoucle, matBrass][(b + sIdx) % 5];
        addMesh(houseGroup, new THREE.BoxGeometry(0.22, 0.27 + (b % 2) * 0.06, 0.052), bMat, -3.04, sy + 0.16, bz - 0.36 + b * 0.12);
      }
    });
  });

  /* ========================================================================
     ROOM 3: TU HABITACIÓN (z = -13.6) — Channel-Tufted Bed, Curtains, Sunbeam
     ======================================================================== */
  addRoomLight(-0.85, -13.6, '#FFE6BD', 4.4, true);

  addContactShadow(houseGroup, -1.95, -13.5, 2.6, 2.25, 0.82);
  const bedG = new THREE.Group();
  bedG.position.set(-1.95, 0, -13.5);
  addMesh(bedG, new RoundedBoxGeometry(0.11, 1.36, 1.92, 3, 0.02), matWalnut, -1.25, 0.68, 0);
  // 6 Vertical Channel-Tufted Upholstered Headboard Cushions
  for (let ch = 0; ch < 6; ch++) {
    addMesh(bedG, new RoundedBoxGeometry(0.13, 0.92, 0.27, 4, 0.04), matCreamFabric, -1.2, 0.78, -0.7 + ch * 0.28);
  }
  addMesh(bedG, new RoundedBoxGeometry(2.2, 0.26, 1.8, 3, 0.02), matWalnut, -0.14, 0.18, 0);
  addMesh(bedG, new RoundedBoxGeometry(2.1, 0.28, 1.7, 5, 0.055), matCreamFabric, -0.12, 0.42, 0);
  addMesh(bedG, new RoundedBoxGeometry(1.44, 0.31, 1.74, 5, 0.065), matNavyLinen, 0.22, 0.435, 0);
  // Textured Arena (#F5DD90) Throw Blanket & Pink Accent Cushion on Navy Bed
  addMesh(bedG, new RoundedBoxGeometry(0.42, 0.33, 1.77, 4, 0.04), matBrandSand, 0.68, 0.44, 0);
  addMesh(bedG, new RoundedBoxGeometry(0.22, 0.18, 0.42, 4, 0.05), matBrandPink, -0.45, 0.62, 0);
  [-0.44, 0.44].forEach((pz) => {
    addMesh(bedG, new RoundedBoxGeometry(0.35, 0.17, 0.68, 5, 0.065), matCreamFabric, -0.92, 0.63, pz, 0, 0, -0.18);
    addMesh(bedG, new RoundedBoxGeometry(0.28, 0.15, 0.56, 5, 0.055), matNavyLinen, -0.66, 0.6, pz, 0, 0, -0.12);
  });
  houseGroup.add(bedG);

  // Nightstand + Lamp + Framed Art
  addContactShadow(houseGroup, -2.98, -12.2, 0.72, 0.75, 0.7);
  addMesh(houseGroup, new RoundedBoxGeometry(0.48, 0.56, 0.54, 2, 0.015), matWalnut, -2.98, 0.28, -12.2);
  addMesh(houseGroup, new THREE.LatheGeometry(vasePts, 20), matTerra, -2.98, 0.56, -12.2);
  addMesh(houseGroup, new THREE.CylinderGeometry(0.13, 0.18, 0.22, 24), matWarmBulb, -2.98, 0.9, -12.2, 0, 0, 0, false);
  addFramedArt(houseGroup, texBedroom, 1.15, 0.88, -W / 2 + 0.03, 1.78, -14.9, Math.PI / 2);

  // Right Wall: Shaker Wardrobe + Sunlit Window + Pleated Sheer Curtains + Volumetric Sunbeam + Desk
  addContactShadow(houseGroup, 2.96, -12.15, 0.88, 1.6, 0.74);
  addMesh(houseGroup, new RoundedBoxGeometry(0.62, 2.32, 1.4, 2, 0.015), matTrim, 2.96, 1.16, -12.15);
  addMesh(houseGroup, new THREE.BoxGeometry(0.03, 1.9, 0.015), matBrass, 2.64, 1.16, -12.09);
  addMesh(houseGroup, new THREE.BoxGeometry(0.03, 1.9, 0.015), matBrass, 2.64, 1.16, -12.21);

  const brightWindowMat = new THREE.MeshStandardMaterial({
    map: texCity,
    emissiveMap: texCity,
    emissive: '#FFFBEB',
    emissiveIntensity: 0.16,
    roughness: 0.4,
  });
  disposables.push(brightWindowMat);
  addMesh(houseGroup, new THREE.PlaneGeometry(1.62, 1.35), brightWindowMat, W / 2 - 0.03, 1.78, -13.85, 0, -Math.PI / 2, 0, false);
  addMesh(houseGroup, new THREE.BoxGeometry(0.08, 1.4, 0.045), matTrim, W / 2 - 0.05, 1.78, -13.85);
  addMesh(houseGroup, new THREE.BoxGeometry(0.08, 0.045, 1.68), matTrim, W / 2 - 0.05, 1.78, -13.85);
  // Sheer Pleated Curtains flanking Window
  addCurtain(houseGroup, 0.42, 2.48, W / 2 - 0.12, 1.32, -13.0, -Math.PI / 2);
  addCurtain(houseGroup, 0.42, 2.48, W / 2 - 0.12, 1.32, -14.7, -Math.PI / 2);
  // Volumetric Diagonal Sunbeam
  addMesh(houseGroup, new THREE.PlaneGeometry(3.2, 1.45), matSunbeam, 1.85, 1.15, -13.85, 0, 0, -0.52, false);

  // Study Desk + Laptop + Chair
  addContactShadow(houseGroup, 2.88, -15.05, 0.9, 1.55, 0.68);
  addMesh(houseGroup, new RoundedBoxGeometry(0.68, 0.045, 1.36, 2, 0.01), matLightOak, 2.88, 0.75, -15.05);
  addMesh(houseGroup, new THREE.BoxGeometry(0.62, 0.73, 0.05), matDarkMetal, 2.88, 0.365, -14.42);
  addMesh(houseGroup, new THREE.BoxGeometry(0.62, 0.73, 0.05), matDarkMetal, 2.88, 0.365, -15.68);
  addMesh(houseGroup, new RoundedBoxGeometry(0.26, 0.012, 0.36, 2, 0.004), matChrome, 2.82, 0.78, -15.05);
  const laptopScreenMat = new THREE.MeshStandardMaterial({ map: texHubScreen, emissiveMap: texHubScreen, emissive: '#FFFFFF', emissiveIntensity: 0.38 });
  disposables.push(laptopScreenMat);
  addMesh(houseGroup, new RoundedBoxGeometry(0.012, 0.22, 0.36, 2, 0.004), laptopScreenMat, 2.95, 0.89, -15.05, 0, 0, -0.18, false);
  addSculptedChair(2.22, -15.05, Math.PI / 2);

  /* ========================================================================
     ROOM 4: BAÑO & LAVANDERÍA (z = -18.8) — REAL PLANAR REFLECTOR MIRROR!
     ======================================================================== */
  addRoomLight(0, -18.8, '#F0F9FF', 4.8, false);

  addMesh(houseGroup, new THREE.PlaneGeometry(W - 0.08, 5.05), matBathTile, 0, 0.005, -18.8, -Math.PI / 2, 0, 0, false);

  // Floating Navy Double Vanity + Marble Top + Sky (#08B2E3) LED Mirror Halo
  addContactShadow(houseGroup, -2.98, -18.2, 0.85, 2.0, 0.65);
  addMesh(houseGroup, new RoundedBoxGeometry(0.58, 0.52, 1.82, 2, 0.015), matBrandCabinet, -2.98, 0.64, -18.2);
  addMesh(houseGroup, new RoundedBoxGeometry(0.62, 0.05, 1.86, 2, 0.01), matMarble, -2.96, 0.925, -18.2);
  [-17.75, -18.65].forEach((sz) => {
    addMesh(houseGroup, new THREE.CylinderGeometry(0.2, 0.14, 0.12, 28), matMarble, -2.92, 1.0, sz);
    const bf = createFaucet(matBrass);
    bf.position.set(-3.18, 0.95, sz);
    houseGroup.add(bf);
  });

  // REAL PLANAR REFLECTOR MIRROR + Brand Celeste (#08B2E3) LED Backlight Halo!
  addMesh(houseGroup, new THREE.CircleGeometry(0.62, 48), matBrandSkyGlow, -3.26, 1.74, -18.2, 0, Math.PI / 2, 0, false);
  const realMirror = new Reflector(new THREE.CircleGeometry(0.57, 48), {
    clipBias: 0.003,
    textureWidth: 512,
    textureHeight: 512,
    color: 0xdde5ed,
  });
  realMirror.position.set(-3.24, 1.74, -18.2);
  realMirror.rotation.y = Math.PI / 2;
  houseGroup.add(realMirror);
  disposables.push(realMirror.geometry);

  // Walk-in Tempered Glass Shower + Chrome Rainfall Head & Mixer
  addMesh(houseGroup, new THREE.BoxGeometry(1.18, 2.38, 0.025), matGlass, -2.7, 1.19, -19.55);
  addMesh(houseGroup, new THREE.BoxGeometry(0.025, 2.38, 1.28), matGlass, -2.11, 1.19, -20.18);
  addMesh(houseGroup, new THREE.BoxGeometry(0.03, 2.38, 0.03), matDarkMetal, -2.11, 1.19, -19.55);
  addMesh(houseGroup, new THREE.CylinderGeometry(0.17, 0.17, 0.02, 24), matChrome, -2.75, 2.4, -20.2);

  // Right Wall: Front-Load Washer & Dryer with Control Panels + Folded Towels
  [-18.1, -19.05].forEach((wz) => {
    addContactShadow(houseGroup, 2.9, wz, 0.92, 1.0, 0.72);
    addMesh(houseGroup, new RoundedBoxGeometry(0.72, 0.96, 0.82, 3, 0.03), matTrim, 2.9, 0.48, wz);
    addMesh(houseGroup, new THREE.CylinderGeometry(0.25, 0.25, 0.05, 28), matDarkMetal, 2.53, 0.48, wz, 0, 0, Math.PI / 2);
    addMesh(houseGroup, new THREE.CylinderGeometry(0.19, 0.19, 0.06, 28), matGlass, 2.52, 0.48, wz, 0, 0, Math.PI / 2);
    addMesh(houseGroup, new THREE.CylinderGeometry(0.028, 0.028, 0.03, 16), matChrome, 2.53, 0.84, wz, 0, 0, Math.PI / 2);
  });
  addMesh(houseGroup, new RoundedBoxGeometry(0.76, 0.045, 1.9, 2, 0.01), matLightOak, 2.88, 0.99, -18.58);
  [1.04, 1.11, 1.18].forEach((ty) => {
    addMesh(houseGroup, new RoundedBoxGeometry(0.36, 0.06, 0.44, 3, 0.02), matCreamFabric, 2.92, ty, -18.3);
  });

  /* ========================================================================
     ROOM 5: BARRIO TORONTO & METRO TTC (z = -23.9)
     ======================================================================== */
  addRoomLight(0, -23.9, '#FFF5E0', 4.6, false);

  // Panoramic Toronto Bay Window with Daylight Emissive Boost + Sheer Curtains + Sunbeam
  addMesh(houseGroup, new THREE.PlaneGeometry(3.45, 2.28), brightWindowMat, -W / 2 + 0.04, 1.58, -23.9, 0, Math.PI / 2, 0, false);
  [-22.18, -23.32, -24.46, -25.62].forEach((mz) => {
    addMesh(houseGroup, new THREE.BoxGeometry(0.08, 2.32, 0.06), matDarkMetal, -W / 2 + 0.06, 1.58, mz);
  });
  [0.44, 1.58, 2.72].forEach((my) => {
    addMesh(houseGroup, new THREE.BoxGeometry(0.08, 0.06, 3.5), matDarkMetal, -W / 2 + 0.06, my, -23.9);
  });
  addCurtain(houseGroup, 0.48, 2.65, -W / 2 + 0.14, 1.38, -21.95, Math.PI / 2);
  addCurtain(houseGroup, 0.48, 2.65, -W / 2 + 0.14, 1.38, -25.85, Math.PI / 2);
  addMesh(houseGroup, new THREE.PlaneGeometry(3.4, 2.1), matSunbeam, -1.8, 1.12, -23.9, 0, 0, 0.52, false);

  // Window Bench + Cushions + Plant
  addContactShadow(houseGroup, -2.96, -23.9, 0.78, 3.0, 0.68);
  addMesh(houseGroup, new RoundedBoxGeometry(0.52, 0.06, 2.8, 2, 0.015), matLightOak, -2.96, 0.44, -23.9);
  addMesh(houseGroup, new RoundedBoxGeometry(0.46, 0.08, 2.65, 3, 0.03), matCreamFabric, -2.96, 0.5, -23.9);
  addMesh(houseGroup, new THREE.BoxGeometry(0.46, 0.42, 0.08), matWalnut, -2.96, 0.21, -22.7);
  addMesh(houseGroup, new THREE.BoxGeometry(0.46, 0.42, 0.08), matWalnut, -2.96, 0.21, -25.1);
  addPlant(-2.65, -22.05);

  // Illuminated High-DPI TTC Transit Wayfinding Board
  const ttcMat = new THREE.MeshStandardMaterial({
    map: texTtc,
    emissiveMap: texTtc,
    emissive: '#FFFFFF',
    emissiveIntensity: 0.36,
    roughness: 0.22,
  });
  disposables.push(ttcMat);
  addMesh(houseGroup, new RoundedBoxGeometry(0.07, 1.68, 2.24, 2, 0.015), matDarkMetal, W / 2 - 0.05, 1.62, -23.9);
  addMesh(houseGroup, new THREE.PlaneGeometry(2.12, 1.56), ttcMat, W / 2 - 0.09, 1.62, -23.9, 0, -Math.PI / 2, 0, false);

  /* ========================================================================
     ROOM 6: ESTUDIO iHOMEHUB (z = -29.0) — Oak Slat Wall & Coffered Skylight
     ======================================================================== */
  addRoomLight(0, -28.6, '#FFE8C2', 5.0, false);

  // Backlit Coffered Ceiling Skylight Panel
  addMesh(houseGroup, new THREE.BoxGeometry(2.8, 0.06, 2.2), matWalnut, 0, H - 0.02, -28.8);
  addMesh(houseGroup, new THREE.PlaneGeometry(2.55, 1.95), matCoolLED, 0, H - 0.06, -28.8, Math.PI / 2, 0, 0, false);

  // Acoustic Espresso (#2B221C) Slat Wall + Warm Champagne Grazing Light (no neon logo sculpture)
  addMesh(houseGroup, new THREE.PlaneGeometry(W, H), matDarkMetal, 0, H / 2, -30.85, 0, 0, 0, false);
  for (let i = -13; i <= 13; i++) {
    addMesh(houseGroup, new THREE.BoxGeometry(0.075, H - 0.1, 0.12), matLightOak, i * 0.23, H / 2, -30.78);
  }
  addMesh(houseGroup, new THREE.BoxGeometry(5.6, 0.03, 0.05), matBrandSkyGlow, 0, H - 0.1, -30.68, 0, 0, 0, false);

  // Executive Walnut Console + Live iHomeHub Ultrawide Display
  addContactShadow(houseGroup, 0, -29.2, 2.4, 1.2, 0.8);
  addMesh(houseGroup, new RoundedBoxGeometry(2.15, 0.07, 0.88, 3, 0.02), matWalnut, 0, 0.76, -29.2);
  addMesh(houseGroup, new RoundedBoxGeometry(1.78, 0.73, 0.66, 2, 0.02), matDarkMetal, 0, 0.365, -29.2);
  addMesh(houseGroup, new RoundedBoxGeometry(1.06, 0.52, 0.03, 2, 0.01), matDarkMetal, 0, 1.1, -29.35);
  addMesh(houseGroup, new THREE.PlaneGeometry(1.0, 0.46), laptopScreenMat, 0, 1.1, -29.33, 0, 0, 0, false);

  /* ========================================================================
     FLOATING SUNLIT DUST MOTES IN INTERIOR AIR
     ======================================================================== */
  const dustCount = 160;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 5.6;
    dustPos[i * 3 + 1] = 0.4 + Math.random() * 2.5;
    dustPos[i * 3 + 2] = -1.0 - Math.random() * 28.5;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    color: '#FFF6D6',
    size: 0.028,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  houseGroup.add(dustPoints);
  disposables.push(dustGeo, dustMat);

  /* ========================================================================
     3. SMOOTH CATMULL-ROM 3D CAMERA WALKING & LOOKING SPLINES
     ======================================================================== */
  const posCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.52, 4.35),
    new THREE.Vector3(0, 1.58, 1.15),
    new THREE.Vector3(0.38, 1.6, -2.55),
    new THREE.Vector3(-0.32, 1.6, -7.85),
    new THREE.Vector3(0.42, 1.6, -13.2),
    new THREE.Vector3(-0.28, 1.6, -18.35),
    new THREE.Vector3(0.38, 1.6, -23.55),
    new THREE.Vector3(0, 1.58, -27.35),
  ]);

  const lookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.38, 0),
    new THREE.Vector3(0, 1.5, -2.4),
    new THREE.Vector3(-1.35, 1.24, -3.35),
    new THREE.Vector3(-1.75, 1.28, -8.45),
    new THREE.Vector3(-1.65, 1.22, -13.65),
    new THREE.Vector3(-1.85, 1.38, -18.45),
    new THREE.Vector3(-2.1, 1.52, -23.95),
    new THREE.Vector3(0, 1.32, -30.4),
  ]);

  const tmpPos = new THREE.Vector3();
  const tmpLook = new THREE.Vector3();

  const renderAt = (progress, mouseX = 0, mouseY = 0, timeSec = 0) => {
    const p = Math.min(1, Math.max(0, progress));

    // Animate GLSL Ocean Water ripples
    water.material.uniforms['time'].value = timeSec * 0.42;

    // Swing 3D front door open smoothly
    const doorP = Math.min(1, Math.max(0, p / 0.13));
    const doorEase = doorP * doorP * (3 - 2 * doorP);
    doorPivot.rotation.y = -doorEase * 1.92;

    // Living fireplace flicker + floating dust motes drift (warm & controlled)
    fireLight.intensity = 1.65 + Math.sin(timeSec * 8.0) * 0.22 + Math.cos(timeSec * 14.0) * 0.14;
    flame1.scale.set(1 + Math.sin(timeSec * 11) * 0.08, 1 + Math.cos(timeSec * 9) * 0.14, 1);
    flame2.scale.set(1 + Math.cos(timeSec * 12) * 0.09, 1 + Math.sin(timeSec * 10) * 0.15, 1);
    dustPoints.position.y = Math.sin(timeSec * 0.45) * 0.06;

    posCurve.getPointAt(p, tmpPos);
    lookCurve.getPointAt(p, tmpLook);

    portalOccluder.visible = tmpPos.z > 0.35;
    exteriorGroup.visible = tmpPos.z > -1.2;
    // Pause planar bathroom mirror render when far away for locked 60fps
    realMirror.visible = tmpPos.z < -12.5 && tmpPos.z > -24.0;
    scene.fog.density = tmpPos.z > 0.35 ? 0.0015 : 0.018;

    camera.position.copy(tmpPos);
    tmpLook.x += mouseX * 0.9;
    tmpLook.y += mouseY * 0.45;
    camera.lookAt(tmpLook);

    composer.render();
  };

  const onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.setSize(w, h);
  };

  const dispose = () => {
    disposables.forEach((d) => d?.dispose?.());
    realMirror.dispose?.();
    composer.dispose?.();
    [
      matOak, matWall, matTrim, matCeiling, matWalnut, matLightOak, matBrass,
      matChrome, matDarkMetal, matMarble, matBathTile, matGlass, matSheerCurtain,
      matSageBoucle, matNavyLinen, matCreamFabric, matTerra, matFoliage,
      matWarmBulb, matCoolLED, matContactShadow,
      matBrandCabinet, matBrandPurple, matBrandPink, matBrandSand,
      matBrandSkyGlow, matBrandPinkGlow, matBrandVioletGlow,
      matNavyArchTrim, matPurpleDoorLacquer, matPurplePanel,
    ].forEach((m) => m?.dispose?.());
    renderer.dispose();
  };

  return { renderAt, onResize, dispose };
}
