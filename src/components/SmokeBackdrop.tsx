import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface SmokeBackdropHandle {
  burst: (clientX?: number, clientY?: number, color?: string) => void;
}

interface SmokeCloud {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  growth: number;
  alpha: number;
  maxAlpha: number;
  rotation: number;
  rotSpeed: number;
  age: number;
  life: number;
  spriteIdx: number;
  phase: number;
}

interface EmberSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  age: number;
  hue: number;
}

function createCloudSprite(seed: number, tint: string): HTMLCanvasElement {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  const lobes = [
    { x: 128, y: 128, r: 108, a: 0.28 },
    { x: 96 + (seed % 20), y: 112, r: 78, a: 0.22 },
    { x: 158 - (seed % 16), y: 140, r: 74, a: 0.2 },
    { x: 124, y: 90 + (seed % 18), r: 68, a: 0.18 },
    { x: 112, y: 156, r: 62, a: 0.16 },
  ];

  for (const l of lobes) {
    const g = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, l.r);
    g.addColorStop(0, `rgba(${tint}, ${l.a})`);
    g.addColorStop(0.45, `rgba(${tint}, ${l.a * 0.42})`);
    g.addColorStop(1, `rgba(${tint}, 0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return c;
}

export const SmokeBackdrop = forwardRef<SmokeBackdropHandle>(function SmokeBackdrop(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstQueueRef = useRef<{ x: number; y: number; tint: boolean }[]>([]);

  useImperativeHandle(ref, () => ({
    burst: (clientX?: number, clientY?: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      burstQueueRef.current.push({
        x: clientX ?? w * 0.35,
        y: clientY ?? h * 0.52,
        tint: true,
      });
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const sprites = [
      createCloudSprite(11, '210, 218, 232'),
      createCloudSprite(27, '195, 206, 224'),
      createCloudSprite(43, '238, 178, 134'),
    ];

    const clouds: SmokeCloud[] = [];
    const embers: EmberSpark[] = [];

    const pointer = { x: width * 0.5, y: height * 0.5, vx: 0, vy: 0, active: false };
    let lastMouse = { x: width * 0.5, y: height * 0.5 };

    const onPointerMove = (e: PointerEvent) => {
      pointer.vx = (e.clientX - lastMouse.x) * 0.35;
      pointer.vy = (e.clientY - lastMouse.y) * 0.35;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      lastMouse = { x: e.clientX, y: e.clientY };
    };

    const spawnAmbientCloud = (randomY = false) => {
      if (clouds.length > 52) return;
      clouds.push({
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 90 + Math.random() * 80,
        vx: (Math.random() - 0.5) * 18,
        vy: -(24 + Math.random() * 34),
        size: 140 + Math.random() * 190,
        growth: 18 + Math.random() * 22,
        alpha: 0,
        maxAlpha: 0.14 + Math.random() * 0.16,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        age: randomY ? Math.random() * 6 : 0,
        life: 11 + Math.random() * 8,
        spriteIdx: Math.random() > 0.78 ? 2 : Math.floor(Math.random() * 2),
        phase: Math.random() * Math.PI * 2,
      });
    };

    const spawnEmber = () => {
      if (embers.length > 34) return;
      embers.push({
        x: Math.random() * width,
        y: height + 10,
        vx: (Math.random() - 0.5) * 26,
        vy: -(45 + Math.random() * 65),
        radius: 1.1 + Math.random() * 2.1,
        alpha: 0.75,
        life: 4 + Math.random() * 4.5,
        age: 0,
        hue: 16 + Math.random() * 22,
      });
    };

    const spawnBurstAt = (bx: number, by: number) => {
      for (let i = 0; i < 16; i++) {
        const angle = (i / 16) * Math.PI * 2 + Math.random() * 0.4;
        const speed = 55 + Math.random() * 120;
        clouds.push({
          x: bx + (Math.random() - 0.5) * 28,
          y: by + (Math.random() - 0.5) * 28,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 48,
          size: 85 + Math.random() * 90,
          growth: 52 + Math.random() * 36,
          alpha: 0,
          maxAlpha: 0.28 + Math.random() * 0.16,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.65,
          age: 0,
          life: 2.6 + Math.random() * 1.4,
          spriteIdx: i % 3 === 0 ? 2 : i % 2,
          phase: Math.random() * Math.PI * 2,
        });
      }
      for (let j = 0; j < 14; j++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 70 + Math.random() * 130;
        embers.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 60,
          radius: 1.4 + Math.random() * 2.4,
          alpha: 0.95,
          life: 1.4 + Math.random() * 1.2,
          age: 0,
          hue: 18 + Math.random() * 24,
        });
      }
    };

    for (let i = 0; i < 24; i++) spawnAmbientCloud(true);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let lastTime = performance.now();
    let rafId = 0;
    let spawnTimer = 0;
    let emberTimer = 0;

    const frame = (now: number) => {
      rafId = requestAnimationFrame(frame);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      while (burstQueueRef.current.length > 0) {
        const b = burstQueueRef.current.shift()!;
        spawnBurstAt(b.x, b.y);
      }

      spawnTimer += dt;
      if (spawnTimer > 0.32) {
        spawnTimer = 0;
        spawnAmbientCloud(false);
      }

      emberTimer += dt;
      if (emberTimer > 0.22) {
        emberTimer = 0;
        spawnEmber();
      }

      // Update & draw smoke plumes
      for (let i = clouds.length - 1; i >= 0; i--) {
        const c = clouds[i];
        c.age += dt;
        if (c.age >= c.life || c.y < -c.size) {
          clouds.splice(i, 1);
          continue;
        }

        const p = c.age / c.life;
        const swirl = Math.sin(now * 0.0008 + c.phase) * 14;

        // Cursor wake repulsion
        if (pointer.active) {
          const dx = c.x - pointer.x;
          const dy = c.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const radius = 190;
          if (distSq < radius * radius && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) * 115 * dt;
            c.vx += (dx / dist) * force + pointer.vx * 0.14;
            c.vy += (dy / dist) * force + pointer.vy * 0.14;
          }
        }

        c.vx *= 0.985;
        c.x += (c.vx + swirl) * dt;
        c.y += c.vy * dt;
        c.size += c.growth * dt;
        c.rotation += c.rotSpeed * dt;

        const fadeIn = Math.min(1, p * 4.5);
        const fadeOut = Math.pow(1 - p, 1.45);
        const alpha = c.maxAlpha * fadeIn * fadeOut;

        if (alpha > 0.005) {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(c.x, c.y);
          ctx.rotate(c.rotation);
          const sprite = sprites[c.spriteIdx];
          ctx.drawImage(sprite, -c.size / 2, -c.size / 2, c.size, c.size);
          ctx.restore();
        }
      }

      // Update & draw rising warm ember sparks
      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.age += dt;
        if (e.age >= e.life || e.y < -20) {
          embers.splice(i, 1);
          continue;
        }
        const p = e.age / e.life;
        e.x += (e.vx + Math.sin(now * 0.003 + i) * 16) * dt;
        e.y += e.vy * dt;

        const op = e.alpha * (1 - p);
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${e.hue}, 96%, 62%, ${op})`;
        ctx.shadowColor = `hsla(${e.hue}, 100%, 58%, ${op})`;
        ctx.shadowBlur = 10;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      pointer.vx *= 0.85;
      pointer.vy *= 0.85;
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="smoke-backdrop-canvas" aria-hidden="true" />;
});
