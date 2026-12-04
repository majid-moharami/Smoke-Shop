import React, { useEffect, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { ColorFinish, ModelKind } from '../types/shop';
import { AnimatedRig, buildProductRig } from '../three/buildModels';
import { createStudioEnvMap } from '../three/environment';
import { SmokeSystem } from '../three/SmokeSystem';

export interface Scene3DHandle {
  pulseVapor: () => void;
  resetCamera: () => void;
}

interface Scene3DCanvasProps {
  modelKind: ModelKind;
  finish: ColorFinish;
  autoSpin?: boolean;
  exploded?: boolean;
  className?: string;
  cameraDistance?: number;
  showFloorShadow?: boolean;
}

export const Scene3DCanvas = React.forwardRef<Scene3DHandle, Scene3DCanvasProps>(
  function Scene3DCanvas(
    {
      modelKind,
      finish,
      autoSpin = true,
      exploded = false,
      className = '',
      cameraDistance = 5.3,
      showFloorShadow = true,
    },
    ref
  ) {
    const hostRef = useRef<HTMLDivElement | null>(null);
    const smokeRef = useRef<SmokeSystem | null>(null);
    const autoSpinRef = useRef(autoSpin);
    autoSpinRef.current = autoSpin;
    const explodedRef = useRef(exploded);
    explodedRef.current = exploded;
    const modelKindRef = useRef(modelKind);
    modelKindRef.current = modelKind;
    const puffBoostRef = useRef(0);

    const stateRef = useRef<{
      scene: THREE.Scene;
      modelSlot: THREE.Group;
      currentRig: AnimatedRig | null;
      camera: THREE.PerspectiveCamera;
      controls: OrbitControls;
      defaultCamPos: THREE.Vector3;
    } | null>(null);

    useImperativeHandle(ref, () => ({
      pulseVapor: () => {
        puffBoostRef.current = 1.0;
        smokeRef.current?.triggerBurst(26);
      },
      resetCamera: () => {
        const st = stateRef.current;
        if (!st) return;
        st.camera.position.copy(st.defaultCamPos);
        st.controls.target.set(0, -0.05, 0);
        st.controls.update();
      },
    }));

    useEffect(() => {
      const container = hostRef.current;
      if (!container) return;

      const width = container.clientWidth || 540;
      const height = container.clientHeight || 540;

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const envMap = createStudioEnvMap(renderer);
      scene.environment = envMap;

      const defaultCamPos = new THREE.Vector3(1.15, 0.58, cameraDistance);
      const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
      camera.position.copy(defaultCamPos);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.065;
      controls.enablePan = false;
      controls.enableZoom = true;
      controls.minDistance = 3.0;
      controls.maxDistance = 8.8;
      controls.maxPolarAngle = Math.PI * 0.72;
      controls.minPolarAngle = Math.PI * 0.16;
      controls.target.set(0, -0.05, 0);

      // Clean studio photography 3-point lighting
      const ambient = new THREE.AmbientLight('#f1f4f9', 0.5);
      scene.add(ambient);

      const keySpot = new THREE.SpotLight('#ffffff', 42, 22, Math.PI / 4, 0.48, 1.4);
      keySpot.position.set(4.5, 6.2, 5.0);
      scene.add(keySpot);

      const copperRim = new THREE.PointLight('#ff9452', 14, 14);
      copperRim.position.set(-4.2, 1.8, -3.2);
      scene.add(copperRim);

      const coolFill = new THREE.PointLight('#9bc2f0', 10, 14);
      coolFill.position.set(3.5, -1.0, -3.8);
      scene.add(coolFill);

      // Subtle dark matte studio plinth disc (industrial hardware display, not flashy gold rings)
      if (showFloorShadow) {
        const plinthGeo = new THREE.CylinderGeometry(1.42, 1.48, 0.09, 64);
        const plinthMat = new THREE.MeshStandardMaterial({
          color: '#171a20',
          metalness: 0.45,
          roughness: 0.52,
        });
        const plinth = new THREE.Mesh(plinthGeo, plinthMat);
        plinth.position.y = -2.04;
        scene.add(plinth);

        const edgeLineGeo = new THREE.TorusGeometry(1.42, 0.008, 12, 72);
        const edgeLineMat = new THREE.MeshBasicMaterial({
          color: '#ffffff',
          transparent: true,
          opacity: 0.14,
        });
        const edgeLine = new THREE.Mesh(edgeLineGeo, edgeLineMat);
        edgeLine.rotation.x = Math.PI / 2;
        edgeLine.position.y = -1.992;
        scene.add(edgeLine);
      }

      const modelSlot = new THREE.Group();
      scene.add(modelSlot);

      const smoke = new SmokeSystem();
      modelSlot.add(smoke.group);
      smokeRef.current = smoke;

      stateRef.current = {
        scene,
        modelSlot,
        currentRig: null,
        camera,
        controls,
        defaultCamPos,
      };

      const resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        const w = Math.max(100, entry.contentRect.width);
        const h = Math.max(100, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(container);

      const clock = new THREE.Clock();
      let rafId = 0;

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();

        puffBoostRef.current = Math.max(0, puffBoostRef.current - dt * 0.9);

        if (autoSpinRef.current) {
          modelSlot.rotation.y += dt * 0.34;
        }

        const rig = stateRef.current?.currentRig;
        if (rig) {
          rig.update(elapsed, explodedRef.current ? 1 : 0, puffBoostRef.current);
          smoke.setOrigin(rig.smokeOrigin);
          smoke.update(dt, modelKindRef.current === 'cigarette');
        }

        controls.update();
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        controls.dispose();
        smoke.dispose();
        if (stateRef.current?.currentRig) {
          stateRef.current.currentRig.dispose();
        }
        envMap.dispose();
        renderer.dispose();
        stateRef.current = null;
        smokeRef.current = null;
      };
    }, [cameraDistance, showFloorShadow]);

    // Swap model rig cleanly whenever modelKind or finish changes
    useEffect(() => {
      const st = stateRef.current;
      if (!st) return;

      if (st.currentRig) {
        st.modelSlot.remove(st.currentRig.group);
        st.currentRig.dispose();
        st.currentRig = null;
      }

      const rig = buildProductRig(modelKind, finish);
      st.modelSlot.add(rig.group);
      st.currentRig = rig;
      st.modelSlot.rotation.y = modelKind === 'vape' ? -0.35 : 0.2;

      if (smokeRef.current) {
        smokeRef.current.setOrigin(rig.smokeOrigin);
        smokeRef.current.setTint(rig.smokeColor);
      }
    }, [modelKind, finish]);

    return (
      <div
        ref={hostRef}
        className={`scene3d-host ${className}`}
        aria-label="Interactive 3D hardware viewport"
      />
    );
  }
);
