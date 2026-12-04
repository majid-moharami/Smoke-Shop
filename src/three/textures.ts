import * as THREE from 'three';
import { ColorFinish } from '../types/shop';

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function createCorkFilterTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const w = 512;
  const h = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Base warm cork paper
  ctx.fillStyle = '#cf8c4a';
  ctx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  const rand = seededRand(4021);
  // Cork flecks (multi-scale organic blotches)
  for (let i = 0; i < 1600; i++) {
    const x = rand() * w;
    const y = rand() * (h * 0.86);
    const rx = 2 + rand() * 8;
    const ry = 1.5 + rand() * 4.5;
    const rot = rand() * Math.PI;
    const light = rand() > 0.48;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = light
      ? `rgba(235, 186, 126, ${0.15 + rand() * 0.28})`
      : `rgba(138, 76, 28, ${0.12 + rand() * 0.24})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    bCtx.fillStyle = light ? 'rgba(175,175,175,0.22)' : 'rgba(95,95,95,0.22)';
    bCtx.fillRect(x, y, rx, ry);
  }

  // Dual laser ventilation micro-perforation rings near top of filter (y ~ 0.68 & 0.73)
  for (const rowY of [h * 0.68, h * 0.72]) {
    for (let x = 8; x < w; x += 14) {
      ctx.fillStyle = 'rgba(62, 34, 14, 0.55)';
      ctx.beginPath();
      ctx.arc(x, rowY, 1.4, 0, Math.PI * 2);
      ctx.fill();
      bCtx.fillStyle = '#202020';
      bCtx.beginPath();
      bCtx.arc(x, rowY, 1.5, 0, Math.PI * 2);
      bCtx.fill();
    }
  }

  // Metallic gold divider ring at bottom of cork (joins rolling paper)
  const bandY = h * 0.86;
  const bandGrad = ctx.createLinearGradient(0, bandY, w, bandY);
  bandGrad.addColorStop(0, '#b88b32');
  bandGrad.addColorStop(0.5, '#f0d27a');
  bandGrad.addColorStop(1, '#b88b32');
  ctx.fillStyle = bandGrad;
  ctx.fillRect(0, bandY, w, 14);

  // Subtle white divider line below band
  ctx.fillStyle = '#f5f2ea';
  ctx.fillRect(0, bandY + 14, w, h - (bandY + 14));

  // Crisp subtle brand stamp above band
  ctx.fillStyle = 'rgba(72, 38, 12, 0.75)';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('VIRGINIA RESERVE', w * 0.25, bandY - 12);
  ctx.fillText('VIRGINIA RESERVE', w * 0.75, bandY - 12);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;

  return { map, bumpMap };
}

export function createCigarettePaperTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const w = 512;
  const h = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Warm cotton cigarette paper base
  ctx.fillStyle = '#f4f0e6';
  ctx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  // Subtle paper fiber grain
  const rand = seededRand(8812);
  for (let i = 0; i < 2400; i++) {
    const x = rand() * w;
    const y = rand() * h;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(212,202,184,0.18)';
    ctx.fillRect(x, y, 2 + rand() * 3, 1);
  }

  // Authentic circumferential laid-paper burn rings
  for (let y = 6; y < h; y += 11) {
    ctx.fillStyle = 'rgba(205, 196, 180, 0.36)';
    ctx.fillRect(0, y, w, 2);
    bCtx.fillStyle = '#9c9c9c';
    bCtx.fillRect(0, y, w, 2);
    bCtx.fillStyle = '#6c6c6c';
    bCtx.fillRect(0, y + 2, w, 1.5);
  }

  // Longitudinal paper overlap seam
  ctx.fillStyle = 'rgba(215, 207, 192, 0.45)';
  ctx.fillRect(w * 0.5, 0, 5, h);
  bCtx.fillStyle = '#a8a8a8';
  bCtx.fillRect(w * 0.5, 0, 4, h);

  // Subtle toasted heat char gradient near top tip (y=0..46)
  const charGrad = ctx.createLinearGradient(0, 0, 0, 58);
  charGrad.addColorStop(0, 'rgba(38, 22, 12, 0.92)');
  charGrad.addColorStop(0.28, 'rgba(130, 62, 18, 0.72)');
  charGrad.addColorStop(0.65, 'rgba(196, 134, 58, 0.25)');
  charGrad.addColorStop(1, 'rgba(244, 240, 230, 0)');
  ctx.fillStyle = charGrad;
  ctx.fillRect(0, 0, w, 58);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;

  return { map, bumpMap };
}

export function createEmberAshTextures(): {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const cCanvas = document.createElement('canvas');
  cCanvas.width = size;
  cCanvas.height = size;
  const ctx = cCanvas.getContext('2d')!;

  const eCanvas = document.createElement('canvas');
  eCanvas.width = size;
  eCanvas.height = size;
  const eCtx = eCanvas.getContext('2d')!;

  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  // Base flaky ash gray
  ctx.fillStyle = '#5a5652';
  ctx.fillRect(0, 0, size, size);
  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#707070';
  bCtx.fillRect(0, 0, size, size);

  const rand = seededRand(9193);
  for (let i = 0; i < 1400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 3 + rand() * 14;
    const shade = Math.floor(60 + rand() * 135);
    ctx.fillStyle = `rgb(${shade}, ${shade - 3}, ${shade - 6})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    const bShade = Math.floor(40 + rand() * 200);
    bCtx.fillStyle = `rgb(${bShade},${bShade},${bShade})`;
    bCtx.beginPath();
    bCtx.arc(x, y, r * 0.85, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Hot ember coal cracks near lower/inner half
  for (let i = 0; i < 240; i++) {
    const x = rand() * size;
    const y = size * (0.25 + rand() * 0.72);
    const rx = 2 + rand() * 10;
    const ry = 1.5 + rand() * 6;
    eCtx.fillStyle = rand() > 0.35 ? 'rgba(255, 88, 12, 0.85)' : 'rgba(255, 178, 36, 0.9)';
    eCtx.beginPath();
    eCtx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
    eCtx.fill();
  }

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const emissiveMap = new THREE.CanvasTexture(eCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(bCanvas);
  return { map, emissiveMap, bumpMap };
}

export function createCigarettePackFrontTexture(finish: ColorFinish): THREE.CanvasTexture {
  const w = 512;
  const h = 768;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const style = finish.packStyle ?? 'classic';
  const primary = finish.primaryHex;
  const cream = finish.secondaryHex;
  const gold = finish.accentHex;

  // Clean cream pack body
  ctx.fillStyle = cream;
  ctx.fillRect(0, 0, w, h);

  // Iconic architectural chevron / roof block
  ctx.fillStyle = primary;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w, 0);
  ctx.lineTo(w, 290);
  ctx.lineTo(w / 2, 195);
  ctx.lineTo(0, 290);
  ctx.closePath();
  ctx.fill();

  // Crisp gold pinstripe bordering the chevron
  ctx.strokeStyle = gold;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 296);
  ctx.lineTo(w / 2, 201);
  ctx.lineTo(w, 296);
  ctx.stroke();

  // Geometric crest badge
  ctx.save();
  ctx.translate(w / 2, 122);
  ctx.strokeStyle = style === 'menthol' ? '#e8f5ef' : '#f7e5b2';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -44);
  ctx.lineTo(38, 0);
  ctx.lineTo(0, 44);
  ctx.lineTo(-38, 0);
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('A&C', 0, 9);
  ctx.restore();

  // Brand headline
  ctx.fillStyle = '#141619';
  ctx.font = 'bold 42px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('VIRGINIA', w / 2, 376);
  ctx.font = 'bold 34px sans-serif';
  ctx.fillStyle = primary;
  ctx.fillText(
    style === 'menthol' ? 'ICE MENTHOL' : style === 'gold' ? 'GOLD RESERVE' : 'RESERVE RED',
    w / 2,
    422
  );

  ctx.fillStyle = '#525862';
  ctx.font = '600 17px monospace';
  ctx.fillText('84MM KING SIZE · 20 CLASS A', w / 2, 466);

  // Subtle foil divider line
  ctx.fillStyle = gold;
  ctx.fillRect(72, 495, w - 144, 3);

  // Authentic lower health warning box
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(36, 558, w - 72, 168);
  ctx.strokeStyle = '#141619';
  ctx.lineWidth = 5;
  ctx.strokeRect(36, 558, w - 72, 168);

  ctx.fillStyle = '#141619';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('SURGEON GENERAL WARNING:', w / 2, 598);
  ctx.font = '600 16px sans-serif';
  ctx.fillText('Smoking Causes Lung Cancer,', w / 2, 634);
  ctx.fillText('Heart Disease, Emphysema,', w / 2, 662);
  ctx.fillText('And May Complicate Pregnancy.', w / 2, 690);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBrushedMetalBump(): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, w, h);

  const rand = seededRand(3319);
  for (let i = 0; i < 3500; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const len = 30 + rand() * 140;
    const v = Math.floor(110 + rand() * 38);
    ctx.fillStyle = `rgba(${v},${v},${v},0.32)`;
    ctx.fillRect(x, y, 1, len);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createLeatherTextures(): {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 512;
  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext('2d')!;

  bCtx.fillStyle = '#606060';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#b8b8b8';
  rCtx.fillRect(0, 0, size, size);

  const rand = seededRand(7721);
  for (let i = 0; i < 2800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rx = 3 + rand() * 6;
    const ry = 2.5 + rand() * 5;
    const val = Math.floor(115 + rand() * 105);
    bCtx.fillStyle = `rgb(${val},${val},${val})`;
    bCtx.beginPath();
    bCtx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
    bCtx.fill();

    const rVal = Math.floor(135 + rand() * 75);
    rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
    rCtx.beginPath();
    rCtx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    rCtx.fill();
  }

  // Saddle-stitch seam lines along left/right edges
  for (const sx of [26, size - 26]) {
    for (let sy = 10; sy < size; sy += 22) {
      bCtx.fillStyle = '#f0f0f0';
      bCtx.fillRect(sx - 2, sy, 4, 11);
    }
  }

  const bumpMap = new THREE.CanvasTexture(bCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  return { bumpMap, roughnessMap };
}

export function createResinSwirlTexture(accentHex: string): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#15171c';
  ctx.fillRect(0, 0, size, size);

  const rand = seededRand(5512);
  for (let i = 0; i < 42; i++) {
    ctx.strokeStyle = i % 3 === 0 ? accentHex : i % 3 === 1 ? '#e2e6eb' : '#3a414d';
    ctx.globalAlpha = 0.28 + rand() * 0.4;
    ctx.lineWidth = 6 + rand() * 16;
    ctx.beginPath();
    const y0 = rand() * size;
    ctx.moveTo(0, y0);
    ctx.bezierCurveTo(
      size * 0.33,
      y0 + (rand() - 0.5) * 180,
      size * 0.66,
      y0 + (rand() - 0.5) * 180,
      size,
      y0 + (rand() - 0.5) * 120
    );
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createModOledTexture(finish: ColorFinish, firing = false): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const led = finish.ledHex ?? '#f59e0b';

  ctx.fillStyle = '#07090d';
  ctx.fillRect(0, 0, 256, 512);

  // Thin crisp frame
  ctx.strokeStyle = firing ? '#ffffff' : 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, 236, 492);

  // Dual battery indicators at top
  for (const [idx, bx] of [34, 134].entries()) {
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, 28, 86, 26);
    ctx.fillStyle = '#38d39f';
    ctx.fillRect(bx + 4, 32, idx === 0 ? 72 : 68, 18);
    ctx.fillStyle = '#07090d';
    ctx.font = 'bold 13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(idx === 0 ? 'A 94%' : 'B 91%', bx + 43, 46);
  }

  // Mode badge
  ctx.fillStyle = led;
  ctx.fillRect(34, 76, 188, 30);
  ctx.fillStyle = '#07090d';
  ctx.font = 'bold 17px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(firing ? 'FIRING · PULSE' : 'SMART · WATT', 128, 97);

  // Big crisp wattage
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 82px sans-serif';
  ctx.fillText('85', 112, 212);
  ctx.font = 'bold 34px sans-serif';
  ctx.fillStyle = led;
  ctx.fillText('W', 196, 212);

  // Telemetry grid
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(26, 252, 204, 108);

  ctx.textAlign = 'left';
  ctx.font = '600 20px monospace';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('COIL', 40, 290);
  ctx.fillText('VOLT', 40, 332);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('0.15 Ω', 216, 290);
  ctx.fillText(firing ? '3.57 V' : '0.00 V', 216, 332);

  // Puff counter bar
  ctx.textAlign = 'center';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 18px monospace';
  ctx.fillText(firing ? 'DRAW  01.6 S' : 'PUFFS  0248', 128, 418);

  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(34, 444, 188, 12);
  ctx.fillStyle = led;
  ctx.fillRect(34, 444, firing ? 188 : 132, 12);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPodScreenTexture(finish: ColorFinish): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;
  const led = finish.ledHex ?? '#38d39f';

  ctx.fillStyle = '#07090c';
  ctx.fillRect(0, 0, 192, 384);

  ctx.fillStyle = led;
  ctx.font = 'bold 22px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('94%', 96, 68);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 58px sans-serif';
  ctx.fillText('18', 84, 168);
  ctx.fillStyle = led;
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('W', 136, 168);

  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.font = '600 22px monospace';
  ctx.fillText('0.8 Ω', 96, 240);

  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  ctx.fillRect(36, 290, 120, 10);
  ctx.fillStyle = led;
  ctx.fillRect(36, 290, 96, 10);

  ctx.fillStyle = 'rgba(255,255,255,0.48)';
  ctx.font = '15px monospace';
  ctx.fillText('LOCK OFF', 96, 342);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createDisposableScreenTexture(finish: ColorFinish): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const led = finish.ledHex ?? '#34d399';

  ctx.fillStyle = '#080b10';
  ctx.fillRect(0, 0, 256, 512);

  // Pulse indicator
  ctx.fillStyle = led;
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('PULSE MODE', 128, 72);

  // Battery ring
  ctx.strokeStyle = led;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(128, 178, 58, -Math.PI / 2, Math.PI * 1.3);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText('94%', 128, 190);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '16px monospace';
  ctx.fillText('BATTERY', 128, 265);

  // Juice bar
  ctx.fillStyle = finish.accentHex;
  ctx.fillRect(54, 316, 148, 22);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('16mL · 98%', 128, 376);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '16px monospace';
  ctx.fillText('E-LIQUID', 128, 408);

  ctx.fillStyle = led;
  ctx.font = 'bold 18px monospace';
  ctx.fillText('5% NIC SALT', 128, 464);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBottleLabelTexture(finish: ColorFinish): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Matte obsidian retail wrap label
  ctx.fillStyle = '#14161a';
  ctx.fillRect(0, 0, w, h);

  // Accent stripe
  ctx.fillStyle = finish.accentHex;
  ctx.fillRect(0, 0, w, 18);

  // Left brand block
  ctx.fillStyle = '#f4f2ee';
  ctx.font = 'bold 48px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BLACKWOOD', w * 0.5, 118);

  ctx.fillStyle = finish.accentHex;
  ctx.font = 'bold 26px monospace';
  ctx.fillText(finish.name.toUpperCase(), w * 0.5, 168);

  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.font = '600 22px monospace';
  ctx.fillText('60 ML  ·  70VG / 30PG  ·  USA CRAFTED', w * 0.5, 224);

  // Spec pills
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(212, 258, 600, 74);
  ctx.fillStyle = '#f4f2ee';
  ctx.font = 'bold 22px monospace';
  ctx.fillText('BATCH #BW-2611  |  SUB-OHM & RDL READY', w * 0.5, 303);

  // Bottom FDA warning band
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(48, 372, w - 96, 108);
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 5;
  ctx.strokeRect(48, 372, w - 96, 108);
  ctx.fillStyle = '#000000';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('WARNING: This product contains nicotine.', w * 0.5, 418);
  ctx.fillText('Nicotine is an addictive chemical.', w * 0.5, 450);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

export function createSmokeSpriteTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  // Multi-lobe turbulent vapor puff so particles overlap organically
  const lobes = [
    { x: 128, y: 128, r: 108, a: 0.38 },
    { x: 102, y: 118, r: 78, a: 0.25 },
    { x: 152, y: 136, r: 72, a: 0.22 },
    { x: 126, y: 98, r: 66, a: 0.2 },
  ];

  for (const l of lobes) {
    const grad = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, l.r);
    grad.addColorStop(0, `rgba(245, 247, 250, ${l.a})`);
    grad.addColorStop(0.42, `rgba(225, 230, 236, ${l.a * 0.45})`);
    grad.addColorStop(1, 'rgba(200, 208, 218, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
