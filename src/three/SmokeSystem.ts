import * as THREE from 'three';
import { createSmokeSpriteTexture } from './textures';

interface PuffParticle {
  sprite: THREE.Sprite;
  velocity: THREE.Vector3;
  age: number;
  maxAge: number;
  startScale: number;
  endScale: number;
  baseOpacity: number;
  swirlPhase: number;
}

export class SmokeSystem {
  public readonly group = new THREE.Group();
  private readonly texture: THREE.CanvasTexture;
  private readonly particles: PuffParticle[] = [];
  private readonly origin = new THREE.Vector3(0, 1.8, 0);
  private readonly tint = new THREE.Color('#eef2f6');
  private emitTimer = 0;

  constructor() {
    this.texture = createSmokeSpriteTexture();
  }

  public setOrigin(pos: THREE.Vector3): void {
    this.origin.copy(pos);
  }

  public setTint(hex: string): void {
    this.tint.set(hex);
  }

  public triggerBurst(count = 20): void {
    for (let i = 0; i < count; i++) {
      this.spawnParticle(true);
    }
  }

  private spawnParticle(isBurst: boolean): void {
    if (this.particles.length > 68) return;
    const mat = new THREE.SpriteMaterial({
      map: this.texture,
      color: this.tint,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.copy(this.origin).add(
      new THREE.Vector3(
        (Math.random() - 0.5) * 0.08,
        Math.random() * 0.06,
        (Math.random() - 0.5) * 0.08
      )
    );

    const p: PuffParticle = {
      sprite,
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * (isBurst ? 0.52 : 0.16),
        (isBurst ? 1.15 : 0.42) + Math.random() * (isBurst ? 0.65 : 0.25),
        (Math.random() - 0.5) * (isBurst ? 0.45 : 0.14)
      ),
      age: 0,
      maxAge: isBurst ? 1.9 + Math.random() * 0.9 : 2.3 + Math.random() * 0.8,
      startScale: isBurst ? 0.24 : 0.14,
      endScale: isBurst ? 1.45 + Math.random() * 0.65 : 0.85 + Math.random() * 0.35,
      baseOpacity: isBurst ? 0.42 : 0.18,
      swirlPhase: Math.random() * Math.PI * 2,
    };

    this.group.add(sprite);
    this.particles.push(p);
  }

  public update(dt: number, ambientSmoke: boolean): void {
    if (ambientSmoke) {
      this.emitTimer += dt;
      if (this.emitTimer > 0.14) {
        this.emitTimer = 0;
        this.spawnParticle(false);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.maxAge) {
        this.group.remove(p.sprite);
        p.sprite.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }

      const progress = p.age / p.maxAge;
      const curlX = Math.sin(p.age * 2.8 + p.swirlPhase) * 0.24;
      const curlZ = Math.cos(p.age * 2.2 + p.swirlPhase) * 0.18;

      p.sprite.position.x += (p.velocity.x + curlX) * dt;
      p.sprite.position.y += p.velocity.y * (1 - progress * 0.42) * dt;
      p.sprite.position.z += (p.velocity.z + curlZ) * dt;

      const scale = p.startScale + (p.endScale - p.startScale) * Math.pow(progress, 0.72);
      p.sprite.scale.set(scale, scale, 1);

      const fadeIn = Math.min(1, progress * 5.2);
      const fadeOut = Math.pow(1 - progress, 1.65);
      p.sprite.material.opacity = p.baseOpacity * fadeIn * fadeOut;
      p.sprite.material.rotation += dt * 0.45;
    }
  }

  public dispose(): void {
    for (const p of this.particles) {
      this.group.remove(p.sprite);
      p.sprite.material.dispose();
    }
    this.particles.length = 0;
    this.texture.dispose();
  }
}
