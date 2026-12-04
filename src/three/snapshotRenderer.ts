import * as THREE from 'three';
import { ColorFinish, ModelKind } from '../types/shop';
import { buildProductRig } from './buildModels';
import { createStudioEnvMap } from './environment';

const snapshotCache = new Map<string, string>();

/**
 * Renders an authentic studio product photograph from the exact cloned 3D model
 * into a cached PNG data URL using a single shared offscreen WebGLRenderer.
 * This prevents WebGL context exhaustion across 10+ catalog cards while ensuring
 * every card displays the genuine 3D hardware in its exact colorway.
 */
export function renderProductSnapshot(kind: ModelKind, finish: ColorFinish): string {
  const key = `${kind}::${finish.id}`;
  const cached = snapshotCache.get(key);
  if (cached) return cached;

  const size = 440;
  const renderer = getSharedSnapshotRenderer(size);
  const scene = new THREE.Scene();

  const env = getSharedEnvMap(renderer);
  scene.environment = env;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
  if (kind === 'cigarette') {
    camera.position.set(1.25, 0.72, 4.9);
  } else if (kind === 'vape') {
    camera.position.set(1.85, 0.55, 4.75);
  } else {
    camera.position.set(1.25, 0.45, 4.5);
  }
  camera.lookAt(0, -0.08, 0);

  const ambient = new THREE.AmbientLight('#f5f7fa', 0.55);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight('#ffffff', 2.4);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight('#ffb884', 1.6);
  rimLight.position.set(-4.5, 2.5, -3.5);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight('#c4d8f2', 1.1);
  fillLight.position.set(-3, -1, 4);
  scene.add(fillLight);

  const rig = buildProductRig(kind, finish);
  rig.group.rotation.y = kind === 'vape' ? -0.38 : 0.25;
  rig.update(0.5, 0, 0);
  scene.add(rig.group);

  renderer.render(scene, camera);
  const dataUrl = renderer.domElement.toDataURL('image/png');

  scene.remove(rig.group);
  rig.dispose();

  snapshotCache.set(key, dataUrl);
  return dataUrl;
}

let sharedRenderer: THREE.WebGLRenderer | null = null;
let sharedEnv: THREE.Texture | null = null;

function getSharedSnapshotRenderer(size: number): THREE.WebGLRenderer {
  if (!sharedRenderer) {
    sharedRenderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    });
    sharedRenderer.setSize(size, size);
    sharedRenderer.setPixelRatio(1);
    sharedRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    sharedRenderer.toneMappingExposure = 1.15;
  }
  return sharedRenderer;
}

function getSharedEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  if (!sharedEnv) {
    sharedEnv = createStudioEnvMap(renderer);
  }
  return sharedEnv;
}
