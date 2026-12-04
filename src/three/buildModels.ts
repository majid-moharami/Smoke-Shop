import * as THREE from 'three';
import { ColorFinish, ModelKind } from '../types/shop';
import {
  createBottleLabelTexture,
  createBrushedMetalBump,
  createCigarettePaperTextures,
  createCigarettePackFrontTexture,
  createCorkFilterTextures,
  createDisposableScreenTexture,
  createEmberAshTextures,
  createLeatherTextures,
  createModOledTexture,
  createPodScreenTexture,
  createResinSwirlTexture,
} from './textures';

export interface AnimatedRig {
  group: THREE.Group;
  smokeOrigin: THREE.Vector3;
  smokeColor: string;
  update: (elapsed: number, explodeTarget: number, puffBoost: number) => void;
  dispose: () => void;
}

function roundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  const cr = Math.min(r, w / 2 - 0.001, h / 2 - 0.001);
  s.moveTo(x + cr, y);
  s.lineTo(x + w - cr, y);
  s.quadraticCurveTo(x + w, y, x + w, y + cr);
  s.lineTo(x + w, y + h - cr);
  s.quadraticCurveTo(x + w, y + h, x + w - cr, y + h);
  s.lineTo(x + cr, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - cr);
  s.lineTo(x, y + cr);
  s.quadraticCurveTo(x, y, x + cr, y);
  return s;
}

function stadiumShape(w: number, d: number): THREE.Shape {
  return roundedRectShape(w, d, Math.min(w, d) * 0.49);
}

export function buildProductRig(kind: ModelKind, finish: ColorFinish): AnimatedRig {
  const root = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  let explodeProgress = 0;
  let smokeOrigin = new THREE.Vector3(0, 1.8, 0);
  let smokeColor = '#eef2f6';
  const tickHandlers: ((t: number, explode: number, puff: number) => void)[] = [];

  const brushedBump = track(createBrushedMetalBump());

  const bodyMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(finish.primaryHex),
      metalness: 0.82,
      roughness: 0.26,
      bumpMap: brushedBump,
      bumpScale: 0.004,
      envMapIntensity: 1.35,
    })
  );

  const secondaryMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(finish.secondaryHex),
      metalness: 0.35,
      roughness: 0.55,
      envMapIntensity: 1.0,
    })
  );

  const accentMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color(finish.accentHex),
      metalness: 0.9,
      roughness: 0.18,
      envMapIntensity: 1.5,
    })
  );

  const stainlessMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#cfd6de'),
      metalness: 0.94,
      roughness: 0.17,
      bumpMap: brushedBump,
      bumpScale: 0.003,
      envMapIntensity: 1.65,
    })
  );

  const goldPinMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#eab54d'),
      metalness: 0.96,
      roughness: 0.14,
      envMapIntensity: 1.7,
    })
  );

  const darkAlloyMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#181a1f'),
      metalness: 0.72,
      roughness: 0.32,
      envMapIntensity: 1.15,
    })
  );

  const siliconeMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#14161a'),
      metalness: 0.05,
      roughness: 0.85,
    })
  );

  const glassMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#eef5fa'),
      metalness: 0.04,
      roughness: 0.05,
      transparent: true,
      opacity: 0.34,
      reflectivity: 0.95,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      depthWrite: false,
    })
  );

  const smokedPctgMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#272c34'),
      metalness: 0.06,
      roughness: 0.08,
      transparent: true,
      opacity: 0.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      depthWrite: false,
    })
  );

  const liquidHex = finish.liquidHex ?? '#d97b29';
  const liquidMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(liquidHex),
      emissive: new THREE.Color(liquidHex),
      emissiveIntensity: 0.16,
      metalness: 0.05,
      roughness: 0.12,
      transparent: true,
      opacity: 0.82,
      clearcoat: 0.6,
    })
  );

  // ---------------------------------------------------------------------------
  // 1. REAL CIGARETTE (84mm King Size) + FLIP-TOP HARD PACK
  // ---------------------------------------------------------------------------
  if (kind === 'cigarette') {
    smokeColor = '#cbd5e1';

    const corkTex = createCorkFilterTextures();
    track(corkTex.map);
    track(corkTex.bumpMap);

    const paperTex = createCigarettePaperTextures();
    track(paperTex.map);
    track(paperTex.bumpMap);

    const emberTex = createEmberAshTextures();
    track(emberTex.map);
    track(emberTex.emissiveMap);
    track(emberTex.bumpMap);

    const corkMat = track(
      new THREE.MeshStandardMaterial({
        map: corkTex.map,
        bumpMap: corkTex.bumpMap,
        bumpScale: 0.008,
        roughness: 0.72,
        metalness: 0.04,
      })
    );

    const paperMat = track(
      new THREE.MeshStandardMaterial({
        map: paperTex.map,
        bumpMap: paperTex.bumpMap,
        bumpScale: 0.009,
        roughness: 0.84,
        metalness: 0.02,
      })
    );

    const ashMat = track(
      new THREE.MeshStandardMaterial({
        map: emberTex.map,
        bumpMap: emberTex.bumpMap,
        bumpScale: 0.025,
        emissive: new THREE.Color('#ff5412'),
        emissiveMap: emberTex.emissiveMap,
        emissiveIntensity: 1.5,
        roughness: 0.95,
        metalness: 0.02,
      })
    );

    // Helper to build an exact 84mm proportioned cigarette stick
    const buildStick = (lit: boolean): THREE.Group => {
      const stick = new THREE.Group();
      const radius = 0.108;
      // 27mm filter / 57mm tobacco rod scaled nicely (~2.85 units total)
      const filterH = 0.88;
      const rodH = lit ? 1.72 : 1.92;

      const filterGeo = track(new THREE.CylinderGeometry(radius, radius, filterH, 32));
      const filterMesh = new THREE.Mesh(filterGeo, corkMat);
      filterMesh.position.y = -1.35 + filterH / 2;
      stick.add(filterMesh);

      // Recessed cotton acetate filter face at mouth end
      const mouthCapMat = track(
        new THREE.MeshStandardMaterial({ color: '#f3efe7', roughness: 0.94 })
      );
      const mouthCap = new THREE.Mesh(
        track(new THREE.CircleGeometry(radius * 0.96, 24)),
        mouthCapMat
      );
      mouthCap.rotation.x = Math.PI / 2;
      mouthCap.position.y = -1.3505;
      stick.add(mouthCap);

      // Laid-paper rod
      const rodGeo = track(new THREE.CylinderGeometry(radius * 0.995, radius, rodH, 32, 16, false));
      const rodMesh = new THREE.Mesh(rodGeo, paperMat);
      rodMesh.position.y = -1.35 + filterH + rodH / 2;
      stick.add(rodMesh);

      if (lit) {
        // Tapered ash & glowing ember tip
        const ashGeo = track(new THREE.CylinderGeometry(radius * 0.72, radius * 0.99, 0.22, 24, 6));
        const pos = ashGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const vx = pos.getX(i);
          const vy = pos.getY(i);
          const vz = pos.getZ(i);
          if (vy > 0.02) {
            const jitter = 0.92 + Math.sin(vx * 42 + vz * 31) * 0.1;
            pos.setX(i, vx * jitter);
            pos.setZ(i, vz * jitter);
          }
        }
        ashGeo.computeVertexNormals();
        const ashMesh = new THREE.Mesh(ashGeo, ashMat);
        ashMesh.position.y = -1.35 + filterH + rodH + 0.1;
        stick.add(ashMesh);

        const coalCone = new THREE.Mesh(
          track(new THREE.ConeGeometry(radius * 0.68, 0.12, 20)),
          ashMat
        );
        coalCone.position.y = -1.35 + filterH + rodH + 0.24;
        stick.add(coalCone);
      } else {
        // Unlit shredded tobacco end
        const tobaccoMat = track(
          new THREE.MeshStandardMaterial({ color: '#5b391e', roughness: 0.92 })
        );
        const tobaccoEnd = new THREE.Mesh(
          track(new THREE.CircleGeometry(radius * 0.95, 20)),
          tobaccoMat
        );
        tobaccoEnd.rotation.x = -Math.PI / 2;
        tobaccoEnd.position.y = -1.35 + filterH + rodH + 0.001;
        stick.add(tobaccoEnd);
      }

      return stick;
    };

    // --- Flip-Top 20s Hard Pack (angled cleanly on left-back) ---
    const packGroup = new THREE.Group();
    packGroup.position.set(-0.42, -0.15, -0.22);
    packGroup.rotation.set(0.06, 0.34, -0.05);

    const packW = 1.48;
    const packD = 0.62;
    const lowerH = 1.72;
    const lidH = 0.62;

    const frontTex = track(createCigarettePackFrontTexture(finish));
    const packCardMat = track(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(finish.secondaryHex),
        roughness: 0.42,
        metalness: 0.08,
      })
    );
    const packAccentMat = track(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(finish.primaryHex),
        roughness: 0.38,
        metalness: 0.1,
      })
    );
    const packFrontMat = track(
      new THREE.MeshStandardMaterial({
        map: frontTex,
        roughness: 0.36,
        metalness: 0.08,
      })
    );

    // Lower pack body
    const lowerGeo = track(
      new THREE.ExtrudeGeometry(roundedRectShape(packW, packD, 0.06), {
        depth: lowerH,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.015,
        bevelThickness: 0.015,
      })
    );
    lowerGeo.rotateX(-Math.PI / 2);
    const lowerMesh = new THREE.Mesh(lowerGeo, packCardMat);
    lowerMesh.position.y = -1.15;
    packGroup.add(lowerMesh);

    // Printed front lower panel overlay
    const frontLowerPlane = new THREE.Mesh(
      track(new THREE.PlaneGeometry(packW * 0.97, lowerH * 0.96)),
      packFrontMat
    );
    frontLowerPlane.position.set(0, -1.15 + lowerH / 2, packD / 2 + 0.018);
    // Clip UV to lower 74% of pack texture
    const uvAttr = frontLowerPlane.geometry.attributes.uv;
    for (let i = 0; i < uvAttr.count; i++) {
      const v = uvAttr.getY(i);
      uvAttr.setY(i, v * 0.74);
    }
    packGroup.add(frontLowerPlane);

    // Metallic foil inner collar visible when flip-top opens
    const foilMat = track(
      new THREE.MeshStandardMaterial({
        color: '#d8dce2',
        metalness: 0.88,
        roughness: 0.24,
      })
    );
    const foilCollar = new THREE.Mesh(
      track(new THREE.BoxGeometry(packW * 0.88, 0.42, packD * 0.82)),
      foilMat
    );
    foilCollar.position.set(0, -1.15 + lowerH + 0.14, 0);
    packGroup.add(foilCollar);

    // Staggered unlit cigarettes seated inside the pack
    const packSticks = new THREE.Group();
    const stickSlots = [-0.46, -0.23, 0, 0.23, 0.46];
    stickSlots.forEach((sx, idx) => {
      const s = buildStick(false);
      s.scale.setScalar(0.84);
      s.position.set(sx, 0.25 + (idx === 2 ? 0.14 : idx % 2 === 0 ? 0.05 : 0), idx % 2 === 0 ? 0.09 : -0.09);
      packSticks.add(s);
    });
    packGroup.add(packSticks);

    // Hinged flip-top lid pivoting from the back edge
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, -1.15 + lowerH, -packD / 2);

    const lidGeo = track(
      new THREE.ExtrudeGeometry(roundedRectShape(packW, packD, 0.06), {
        depth: lidH,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.015,
        bevelThickness: 0.015,
      })
    );
    lidGeo.rotateX(-Math.PI / 2);
    const lidMesh = new THREE.Mesh(lidGeo, packAccentMat);
    lidMesh.position.set(0, 0, packD / 2);
    lidPivot.add(lidMesh);

    const lidFrontPlane = new THREE.Mesh(
      track(new THREE.PlaneGeometry(packW * 0.97, lidH * 0.94)),
      packFrontMat
    );
    lidFrontPlane.position.set(0, lidH / 2, packD + 0.018);
    const lidUv = lidFrontPlane.geometry.attributes.uv;
    for (let i = 0; i < lidUv.count; i++) {
      const v = lidUv.getY(i);
      lidUv.setY(i, 0.74 + v * 0.26);
    }
    lidPivot.add(lidFrontPlane);

    packGroup.add(lidPivot);
    root.add(packGroup);

    // --- Hero Foreground Lit Cigarette ---
    const heroStick = buildStick(true);
    heroStick.position.set(0.68, 0.12, 0.56);
    heroStick.rotation.set(0.14, -0.22, -0.34);
    heroStick.scale.setScalar(1.16);
    root.add(heroStick);

    const emberLight = new THREE.PointLight('#ff5a14', 2.4, 3.2);
    emberLight.position.set(1.22, 1.6, 0.42);
    root.add(emberLight);

    smokeOrigin = new THREE.Vector3(1.22, 1.72, 0.35);

    tickHandlers.push((t, explode, puff) => {
      // Smoothly tilt open flip-top lid & raise inner cigarettes
      lidPivot.rotation.x = -0.18 - explode * 1.18;
      packSticks.position.y = explode * 0.22;
      heroStick.position.x = 0.68 + explode * 0.18;
      heroStick.position.y = 0.12 + explode * 0.14 + Math.sin(t * 1.4) * 0.025;

      const pulse = 1.45 + Math.sin(t * 3.1) * 0.28 + puff * 2.4;
      ashMat.emissiveIntensity = pulse;
      emberLight.intensity = 1.8 + Math.sin(t * 3.1) * 0.4 + puff * 3.5;

      // Update smoke origin dynamically with heroStick tip
      const tipWorld = new THREE.Vector3(0, 1.56, 0);
      heroStick.localToWorld(tipWorld);
      root.worldToLocal(tipWorld);
      smokeOrigin.copy(tipWorld);
    });
  }

  // ---------------------------------------------------------------------------
  // 2. REAL POD SYSTEM (Vaporesso XROS / Uwell Caliburn Pro Clone)
  // ---------------------------------------------------------------------------
  else if (kind === 'pod') {
    smokeColor = '#f4f8fc';
    const chassisW = 0.78;
    const chassisD = 0.42;
    const chassisH = 2.52;

    const chassisGroup = new THREE.Group();

    // Stadium cross-section CNC alloy unibody
    const bodyGeo = track(
      new THREE.ExtrudeGeometry(stadiumShape(chassisW, chassisD), {
        depth: chassisH,
        bevelEnabled: true,
        bevelSegments: 4,
        bevelSize: 0.032,
        bevelThickness: 0.032,
      })
    );
    bodyGeo.rotateX(-Math.PI / 2);
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.position.y = -1.65;
    chassisGroup.add(bodyMesh);

    // Side precision grip micro-ribs (left & right)
    for (const side of [-1, 1]) {
      for (let i = 0; i < 8; i++) {
        const rib = new THREE.Mesh(
          track(new THREE.BoxGeometry(0.012, 0.035, chassisD * 0.44)),
          secondaryMat
        );
        rib.position.set(side * (chassisW / 2 + 0.024), -0.95 + i * 0.11, 0);
        chassisGroup.add(rib);
      }
    }

    // Front recessed pill OLED display + status LED bar
    const screenBezel = new THREE.Mesh(
      track(new THREE.ExtrudeGeometry(stadiumShape(0.26, 0.62), { depth: 0.02, bevelEnabled: false })),
      darkAlloyMat
    );
    screenBezel.position.set(0, -0.58, chassisD / 2 + 0.018);
    chassisGroup.add(screenBezel);

    const screenTex = track(createPodScreenTexture(finish));
    const screenMat = track(
      new THREE.MeshStandardMaterial({
        map: screenTex,
        emissiveMap: screenTex,
        emissive: new THREE.Color('#ffffff'),
        emissiveIntensity: 0.9,
        roughness: 0.15,
      })
    );
    const screenMesh = new THREE.Mesh(track(new THREE.PlaneGeometry(0.21, 0.46)), screenMat);
    screenMesh.position.set(0, -0.58, chassisD / 2 + 0.041);
    chassisGroup.add(screenMesh);

    // Chamfered tactile fire button above screen
    const btnRing = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.11, 0.125, 0.04, 28)),
      accentMat
    );
    btnRing.rotation.x = Math.PI / 2;
    btnRing.position.set(0, 0.05, chassisD / 2 + 0.022);
    chassisGroup.add(btnRing);

    const fireBtn = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.085, 0.085, 0.055, 28)),
      darkAlloyMat
    );
    fireBtn.rotation.x = Math.PI / 2;
    fireBtn.position.set(0, 0.05, chassisD / 2 + 0.028);
    chassisGroup.add(fireBtn);

    // Back recessed airflow control slider (real mechanical detail!)
    const afTrack = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.28, 0.085, 0.024)),
      darkAlloyMat
    );
    afTrack.position.set(0, 0.24, -chassisD / 2 - 0.022);
    chassisGroup.add(afTrack);

    const afSlider = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.09, 0.11, 0.055)),
      stainlessMat
    );
    afSlider.position.set(-0.04, 0.24, -chassisD / 2 - 0.032);
    chassisGroup.add(afSlider);

    // Bottom USB-C recessed port & tongue
    const usbcRim = new THREE.Mesh(
      track(new THREE.ExtrudeGeometry(stadiumShape(0.24, 0.09), { depth: 0.03, bevelEnabled: false })),
      stainlessMat
    );
    usbcRim.rotateX(Math.PI / 2);
    usbcRim.position.set(0, -1.68, 0);
    chassisGroup.add(usbcRim);

    const usbcInner = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.18, 0.04, 0.055)),
      darkAlloyMat
    );
    usbcInner.position.set(0, -1.69, 0);
    chassisGroup.add(usbcInner);

    // Top recessed magnetic pod bay (revealed when pod detaches in Explode View!)
    const bayPlate = new THREE.Mesh(
      track(new THREE.ExtrudeGeometry(stadiumShape(chassisW * 0.84, chassisD * 0.8), { depth: 0.03, bevelEnabled: false })),
      darkAlloyMat
    );
    bayPlate.rotateX(-Math.PI / 2);
    bayPlate.position.y = 0.88;
    chassisGroup.add(bayPlate);

    // Twin spring-loaded gold pogo pins + twin magnets + central draw sensor
    for (const px of [-0.12, 0.12]) {
      const pogo = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.035, 0.035, 0.11, 18)),
        goldPinMat
      );
      pogo.position.set(px, 0.93, 0);
      chassisGroup.add(pogo);
    }
    for (const mx of [-0.26, 0.26]) {
      const magnet = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 18)),
        stainlessMat
      );
      magnet.position.set(mx, 0.9, 0);
      chassisGroup.add(magnet);
    }
    const airSensor = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.05, 0.05, 0.07, 18)),
      stainlessMat
    );
    airSensor.position.set(0, 0.91, 0);
    chassisGroup.add(airSensor);

    root.add(chassisGroup);

    // --- Detachable Magnetic PCTG Pod Cartridge ---
    const podGroup = new THREE.Group();

    // Clear PCTG liquid reservoir
    const tankGeo = track(
      new THREE.ExtrudeGeometry(stadiumShape(chassisW * 0.88, chassisD * 0.84), {
        depth: 0.72,
        bevelEnabled: true,
        bevelSegments: 3,
        bevelSize: 0.02,
        bevelThickness: 0.02,
      })
    );
    tankGeo.rotateX(-Math.PI / 2);
    const tankShell = new THREE.Mesh(tankGeo, smokedPctgMat);
    tankShell.position.y = 0.86;
    tankShell.renderOrder = 3;
    podGroup.add(tankShell);

    // E-liquid fill volume inside pod
    const liqGeo = track(
      new THREE.ExtrudeGeometry(stadiumShape(chassisW * 0.78, chassisD * 0.72), {
        depth: 0.48,
        bevelEnabled: false,
      })
    );
    liqGeo.rotateX(-Math.PI / 2);
    const liqMesh = new THREE.Mesh(liqGeo, liquidMat);
    liqMesh.position.y = 0.9;
    liqMesh.renderOrder = 2;
    podGroup.add(liqMesh);

    // Internal stainless chimney & 0.8-ohm mesh coil core
    const chimney = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.075, 0.075, 0.82, 24)),
      stainlessMat
    );
    chimney.position.y = 1.32;
    podGroup.add(chimney);

    const coilCore = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.115, 0.115, 0.42, 24)),
      stainlessMat
    );
    coilCore.position.y = 1.12;
    podGroup.add(coilCore);

    // White organic cotton wicking ports on the coil core
    const cottonMat = track(new THREE.MeshStandardMaterial({ color: '#f4f1ea', roughness: 0.95 }));
    for (const wz of [-0.11, 0.11]) {
      const wickDot = new THREE.Mesh(track(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 16)), cottonMat);
      wickDot.rotation.x = Math.PI / 2;
      wickDot.position.set(0, 1.12, wz);
      podGroup.add(wickDot);
    }

    // Silicone side-fill plug
    const fillPlug = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.04, 0.24, 0.16)),
      siliconeMat
    );
    fillPlug.position.set(chassisW * 0.44, 1.24, 0);
    podGroup.add(fillPlug);

    // Gold base contacts on bottom of pod
    for (const cx of [-0.12, 0.12]) {
      const podContact = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.042, 0.042, 0.025, 16)),
        goldPinMat
      );
      podContact.position.set(cx, 0.84, 0);
      podGroup.add(podContact);
    }

    // Ergonomic tapered duckbill mouthpiece
    const tipGeo = track(new THREE.CylinderGeometry(0.17, 0.27, 0.56, 28));
    tipGeo.scale(1.22, 1, 0.66);
    const tipMat = track(
      new THREE.MeshPhysicalMaterial({
        color: '#191c22',
        metalness: 0.08,
        roughness: 0.14,
        clearcoat: 0.95,
        clearcoatRoughness: 0.08,
      })
    );
    const mouthpiece = new THREE.Mesh(tipGeo, tipMat);
    mouthpiece.position.y = 1.84;
    podGroup.add(mouthpiece);

    const boreRing = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.08, 0.022, 12, 24)),
      darkAlloyMat
    );
    boreRing.rotation.x = Math.PI / 2;
    boreRing.position.y = 2.12;
    podGroup.add(boreRing);

    root.add(podGroup);

    const podLed = new THREE.PointLight(finish.ledHex ?? '#38d39f', 0.4, 2.2);
    podLed.position.set(0, -0.58, 0.52);
    root.add(podLed);

    smokeOrigin = new THREE.Vector3(0, 2.2, 0);

    tickHandlers.push((t, explode, puff) => {
      podGroup.position.y = explode * 0.92;
      fireBtn.position.z = chassisD / 2 + 0.028 - puff * 0.015;
      screenMat.emissiveIntensity = 0.88 + puff * 1.4;
      podLed.intensity = 0.3 + puff * 2.2;
      smokeOrigin.y = 2.2 + podGroup.position.y;
      afSlider.position.x = -0.04 + Math.sin(t * 0.8) * 0.02;
    });
  }

  // ---------------------------------------------------------------------------
  // 3. REAL SUB-OHM BOX MOD VAPE (Centaurus 200W + Knurled Mesh Tank Clone)
  // ---------------------------------------------------------------------------
  else if (kind === 'vape') {
    smokeColor = '#f8fafc';
    const leatherTex = createLeatherTextures();
    track(leatherTex.bumpMap);
    track(leatherTex.roughnessMap);

    const leatherMat = track(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(finish.secondaryHex),
        bumpMap: leatherTex.bumpMap,
        bumpScale: 0.018,
        roughnessMap: leatherTex.roughnessMap,
        roughness: 0.78,
        metalness: 0.08,
      })
    );

    const modGroup = new THREE.Group();

    // Sculpted C-Frame Zinc Alloy Chassis
    const chassisGeo = track(
      new THREE.ExtrudeGeometry(roundedRectShape(1.12, 0.72, 0.16), {
        depth: 2.15,
        bevelEnabled: true,
        bevelSegments: 4,
        bevelSize: 0.045,
        bevelThickness: 0.045,
      })
    );
    chassisGeo.rotateX(-Math.PI / 2);
    const chassisMesh = new THREE.Mesh(chassisGeo, bodyMat);
    chassisMesh.position.y = -1.78;
    modGroup.add(chassisMesh);

    // Wrap-around pebbled saddle-stitched leather spine grip (back & sides)
    const gripGeo = track(
      new THREE.CylinderGeometry(0.41, 0.41, 1.92, 32, 1, false, Math.PI * 0.55, Math.PI * 0.9)
    );
    const gripMesh = new THREE.Mesh(gripGeo, leatherMat);
    gripMesh.scale.set(1.22, 1, 1.12);
    gripMesh.position.set(-0.22, -0.7, 0);
    gripMesh.rotation.y = Math.PI / 2;
    modGroup.add(gripMesh);

    // Side beveled accent armor frames
    for (const sz of [-0.38, 0.38]) {
      const sidePlate = new THREE.Mesh(
        track(new THREE.ExtrudeGeometry(roundedRectShape(0.84, 1.86, 0.09), { depth: 0.03, bevelEnabled: false })),
        accentMat
      );
      sidePlate.position.set(0.06, -0.7, sz);
      modGroup.add(sidePlate);
    }

    // Front control face bevel
    const facePlate = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.08, 1.92, 0.48)),
      darkAlloyMat
    );
    facePlate.position.set(0.56, -0.7, 0);
    modGroup.add(facePlate);

    // 0.96" Color TFT OLED Screen
    const oledTex = track(createModOledTexture(finish, false));
    const oledMat = track(
      new THREE.MeshStandardMaterial({
        map: oledTex,
        emissiveMap: oledTex,
        emissive: new THREE.Color('#ffffff'),
        emissiveIntensity: 0.95,
        roughness: 0.14,
      })
    );
    const oledMesh = new THREE.Mesh(track(new THREE.PlaneGeometry(0.32, 0.68)), oledMat);
    oledMesh.rotation.y = Math.PI / 2;
    oledMesh.position.set(0.606, -0.68, 0);
    modGroup.add(oledMesh);

    // Ergonomic slanted firing trigger above OLED
    const fireRing = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.15, 0.16, 0.05, 28)),
      accentMat
    );
    fireRing.rotation.z = Math.PI / 2;
    fireRing.position.set(0.59, -0.05, 0);
    modGroup.add(fireRing);

    const fireTrigger = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.115, 0.125, 0.075, 28)),
      stainlessMat
    );
    fireTrigger.rotation.z = Math.PI / 2;
    fireTrigger.position.set(0.605, -0.05, 0);
    modGroup.add(fireTrigger);

    // Wattage + / - buttons below screen
    for (const dy of [-1.18, -1.36]) {
      const rockBtn = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.055, 0.06, 0.06, 18)),
        accentMat
      );
      rockBtn.rotation.z = Math.PI / 2;
      rockBtn.position.set(0.595, dy, 0);
      modGroup.add(rockBtn);
    }

    // Recessed USB-C port near bottom of control face
    const modUsbc = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.05, 0.07, 0.18)),
      stainlessMat
    );
    modUsbc.position.set(0.59, -1.56, 0);
    modGroup.add(modUsbc);

    // Top 510 Stainless Steel Atomizer Plate + 3 Hex Screws + Spring Gold 510 Pin
    const plate510 = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.38, 0.4, 0.055, 36)),
      stainlessMat
    );
    plate510.position.set(0.14, 0.42, 0);
    modGroup.add(plate510);

    const pin510 = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 20)),
      goldPinMat
    );
    pin510.position.set(0.14, 0.44, 0);
    modGroup.add(pin510);

    for (let s = 0; s < 3; s++) {
      const ang = (s / 3) * Math.PI * 2;
      const screw = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.028, 0.028, 0.065, 6)),
        darkAlloyMat
      );
      screw.position.set(0.14 + Math.cos(ang) * 0.28, 0.425, Math.sin(ang) * 0.28);
      modGroup.add(screw);
    }

    root.add(modGroup);

    // --- Detachable Explodable Sub-Ohm Tank ---
    const tankCenterX = 0.14;

    // Stage 1: Knurled Bottom Airflow Base
    const tankBaseGroup = new THREE.Group();
    tankBaseGroup.position.set(tankCenterX, 0.45, 0);

    const afRing = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.39, 0.39, 0.24, 36)),
      stainlessMat
    );
    afRing.position.y = 0.12;
    tankBaseGroup.add(afRing);

    // 24 precision machined knurling teeth around airflow ring
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      // Leave two wide cyclops airflow intake gaps!
      if (Math.abs(Math.sin(a)) < 0.28) continue;
      const tooth = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.025, 0.18, 0.025)),
        darkAlloyMat
      );
      tooth.position.set(Math.cos(a) * 0.392, 0.12, Math.sin(a) * 0.392);
      tooth.rotation.y = -a;
      tankBaseGroup.add(tooth);
    }

    // Milled dark cyclops airflow intake slots
    for (const sz of [-0.37, 0.37]) {
      const slot = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.24, 0.09, 0.06)),
        darkAlloyMat
      );
      slot.position.set(0, 0.12, sz);
      tankBaseGroup.add(slot);
    }
    root.add(tankBaseGroup);

    // Stage 2: Internal Dual-Mesh Coil Core + Bubble Pyrex Glass
    const coilGlassGroup = new THREE.Group();
    coilGlassGroup.position.set(tankCenterX, 0.69, 0);

    const coilBarrel = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.165, 0.165, 0.68, 28)),
      stainlessMat
    );
    coilBarrel.position.y = 0.34;
    coilGlassGroup.add(coilBarrel);

    // Visible cotton juice-flow windows on coil barrel
    const cottonMat = track(new THREE.MeshStandardMaterial({ color: '#f2efe6', roughness: 0.94 }));
    for (let c = 0; c < 4; c++) {
      const a = (c / 4) * Math.PI * 2 + Math.PI / 4;
      const port = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.048, 0.048, 0.03, 16)),
        cottonMat
      );
      port.rotation.z = Math.PI / 2;
      port.rotation.y = -a;
      port.position.set(Math.cos(a) * 0.162, 0.34, Math.sin(a) * 0.162);
      coilGlassGroup.add(port);
    }

    // E-liquid fill cylinder inside glass
    const tankLiquid = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.36, 0.34, 0.56, 32)),
      liquidMat
    );
    tankLiquid.position.y = 0.29;
    tankLiquid.renderOrder = 2;
    coilGlassGroup.add(tankLiquid);

    // Convex Bubble Pyrex Glass profile using LatheGeometry
    const glassPts = [
      new THREE.Vector2(0.37, 0),
      new THREE.Vector2(0.41, 0.12),
      new THREE.Vector2(0.445, 0.34),
      new THREE.Vector2(0.41, 0.56),
      new THREE.Vector2(0.37, 0.68),
    ];
    const bubbleGlass = new THREE.Mesh(
      track(new THREE.LatheGeometry(glassPts, 36)),
      glassMat
    );
    bubbleGlass.renderOrder = 3;
    coilGlassGroup.add(bubbleGlass);

    root.add(coilGlassGroup);

    // Stage 3: Knurled Quarter-Turn Top-Fill Cap
    const topCapGroup = new THREE.Group();
    topCapGroup.position.set(tankCenterX, 1.37, 0);

    const topCapBody = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.35, 0.39, 0.18, 36)),
      stainlessMat
    );
    topCapBody.position.y = 0.09;
    topCapGroup.add(topCapBody);

    for (let k = 0; k < 28; k++) {
      const a = (k / 28) * Math.PI * 2;
      const ridge = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.02, 0.12, 0.02)),
        accentMat
      );
      ridge.position.set(Math.cos(a) * 0.375, 0.09, Math.sin(a) * 0.375);
      ridge.rotation.y = -a;
      topCapGroup.add(ridge);
    }
    root.add(topCapGroup);

    // Stage 4: 810 Marbled Resin Drip Tip + Twin O-Rings
    const dripTipGroup = new THREE.Group();
    dripTipGroup.position.set(tankCenterX, 1.55, 0);

    const resinTex = track(createResinSwirlTexture(finish.accentHex));
    const resinMat = track(
      new THREE.MeshPhysicalMaterial({
        map: resinTex,
        roughness: 0.12,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      })
    );

    const dripPts = [
      new THREE.Vector2(0.14, -0.06),
      new THREE.Vector2(0.14, 0.02),
      new THREE.Vector2(0.2, 0.04),
      new THREE.Vector2(0.185, 0.18),
      new THREE.Vector2(0.215, 0.33),
      new THREE.Vector2(0.16, 0.35),
      new THREE.Vector2(0.115, 0.31),
      new THREE.Vector2(0.115, -0.06),
    ];
    const dripMesh = new THREE.Mesh(track(new THREE.LatheGeometry(dripPts, 32)), resinMat);
    dripTipGroup.add(dripMesh);

    // Twin silicone O-rings on 810 base
    for (const oy of [-0.015, -0.042]) {
      const oring = new THREE.Mesh(
        track(new THREE.TorusGeometry(0.142, 0.012, 10, 24)),
        siliconeMat
      );
      oring.rotation.x = Math.PI / 2;
      oring.position.y = oy;
      dripTipGroup.add(oring);
    }

    root.add(dripTipGroup);

    const oledLight = new THREE.PointLight(finish.ledHex ?? '#f59e0b', 0.45, 2.5);
    oledLight.position.set(0.85, -0.68, 0);
    root.add(oledLight);

    smokeOrigin = new THREE.Vector3(tankCenterX, 1.94, 0);

    tickHandlers.push((_t, explode, puff) => {
      tankBaseGroup.position.y = 0.45 + explode * 0.42;
      coilGlassGroup.position.y = 0.69 + explode * 0.78;
      topCapGroup.position.y = 1.37 + explode * 1.18;
      dripTipGroup.position.y = 1.55 + explode * 1.55;

      fireTrigger.position.x = 0.605 - puff * 0.018;
      oledMat.emissiveIntensity = 0.95 + puff * 1.3;
      oledLight.intensity = 0.45 + puff * 2.1;
      smokeOrigin.y = 1.94 + explode * 1.55;
    });
  }

  // ---------------------------------------------------------------------------
  // 4. REAL DISPOSABLE VAPE (Geek Bar Pulse Dual-Layer Crystal Shell Clone)
  // ---------------------------------------------------------------------------
  else if (kind === 'disposable') {
    smokeColor = '#f4f8fc';

    const coreGroup = new THREE.Group();
    const innerCoreGeo = track(
      new THREE.ExtrudeGeometry(roundedRectShape(0.84, 0.46, 0.21), {
        depth: 1.95,
        bevelEnabled: true,
        bevelSegments: 4,
        bevelSize: 0.04,
        bevelThickness: 0.04,
      })
    );
    innerCoreGeo.rotateX(-Math.PI / 2);
    const innerCore = new THREE.Mesh(innerCoreGeo, bodyMat);
    innerCore.position.y = -1.35;
    coreGroup.add(innerCore);

    // Side Smart LED Display
    const dispTex = track(createDisposableScreenTexture(finish));
    const dispMat = track(
      new THREE.MeshStandardMaterial({
        map: dispTex,
        emissiveMap: dispTex,
        emissive: new THREE.Color('#ffffff'),
        emissiveIntensity: 0.92,
        roughness: 0.14,
      })
    );
    const screenPlane = new THREE.Mesh(track(new THREE.PlaneGeometry(0.42, 0.88)), dispMat);
    screenPlane.position.set(0, -0.35, 0.275);
    coreGroup.add(screenPlane);

    // Soft-touch duckbill mouthpiece
    const spoutGeo = track(new THREE.CylinderGeometry(0.15, 0.26, 0.54, 28));
    spoutGeo.scale(1.15, 1, 0.68);
    const spout = new THREE.Mesh(spoutGeo, secondaryMat);
    spout.position.set(0.18, 0.88, 0);
    coreGroup.add(spout);

    // Bottom USB-C & Pulse switch
    const botSwitch = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.24, 0.06, 0.12)),
      stainlessMat
    );
    botSwitch.position.set(-0.15, -1.4, 0);
    coreGroup.add(botSwitch);

    root.add(coreGroup);

    // Crystal translucent acrylic outer jacket
    const outerJacketGeo = track(
      new THREE.ExtrudeGeometry(roundedRectShape(0.98, 0.58, 0.26), {
        depth: 2.04,
        bevelEnabled: true,
        bevelSegments: 4,
        bevelSize: 0.05,
        bevelThickness: 0.05,
      })
    );
    outerJacketGeo.rotateX(-Math.PI / 2);
    const jacketMesh = new THREE.Mesh(outerJacketGeo, glassMat);
    jacketMesh.position.y = -1.38;
    jacketMesh.renderOrder = 3;
    root.add(jacketMesh);

    smokeOrigin = new THREE.Vector3(0.18, 1.2, 0);

    tickHandlers.push((_t, explode, puff) => {
      jacketMesh.position.y = -1.38 + explode * 0.95;
      dispMat.emissiveIntensity = 0.92 + puff * 1.4;
    });
  }

  // ---------------------------------------------------------------------------
  // 5. REAL 60ML CHUBBY GORILLA E-LIQUID BOTTLE
  // ---------------------------------------------------------------------------
  else if (kind === 'eliquid') {
    smokeColor = '#e2e8f0';

    const bottleGroup = new THREE.Group();

    const petMat = track(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#211c17'),
        metalness: 0.05,
        roughness: 0.12,
        transparent: true,
        opacity: 0.62,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        depthWrite: false,
      })
    );

    const bottlePts = [
      new THREE.Vector2(0, -1.45),
      new THREE.Vector2(0.56, -1.45),
      new THREE.Vector2(0.61, -1.38),
      new THREE.Vector2(0.61, 0.42),
      new THREE.Vector2(0.54, 0.62),
      new THREE.Vector2(0.24, 0.78),
      new THREE.Vector2(0.24, 0.98),
      new THREE.Vector2(0.19, 0.98),
    ];
    const bottleMesh = new THREE.Mesh(track(new THREE.LatheGeometry(bottlePts, 40)), petMat);
    bottleMesh.renderOrder = 3;
    bottleGroup.add(bottleMesh);

    // Liquid inside
    const juiceVol = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.56, 0.56, 1.58, 36)),
      liquidMat
    );
    juiceVol.position.y = -0.58;
    juiceVol.renderOrder = 2;
    bottleGroup.add(juiceVol);

    // Retail matte wraparound label
    const labelTex = track(createBottleLabelTexture(finish));
    const labelMat = track(
      new THREE.MeshStandardMaterial({
        map: labelTex,
        roughness: 0.48,
        metalness: 0.08,
      })
    );
    const labelMesh = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.614, 0.614, 1.48, 40, 1, true)),
      labelMat
    );
    labelMesh.position.y = -0.48;
    labelMesh.rotation.y = -Math.PI * 0.5;
    bottleGroup.add(labelMesh);

    // Fine Unicorn Needle Dropper Nozzle
    const nozzlePts = [
      new THREE.Vector2(0.21, 0.94),
      new THREE.Vector2(0.21, 1.04),
      new THREE.Vector2(0.075, 1.12),
      new THREE.Vector2(0.04, 1.56),
      new THREE.Vector2(0.02, 1.58),
    ];
    const nozzleMat = track(
      new THREE.MeshStandardMaterial({ color: '#d8dee6', roughness: 0.35 })
    );
    const nozzle = new THREE.Mesh(track(new THREE.LatheGeometry(nozzlePts, 28)), nozzleMat);
    bottleGroup.add(nozzle);

    root.add(bottleGroup);

    // Detachable Knurled Child-Resistant Cap
    const capGroup = new THREE.Group();
    const capMesh = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.29, 0.31, 0.66, 36)),
      darkAlloyMat
    );
    capMesh.position.y = 1.32;
    capGroup.add(capMesh);

    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      const rib = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.022, 0.52, 0.022)),
        accentMat
      );
      rib.position.set(Math.cos(a) * 0.302, 1.32, Math.sin(a) * 0.302);
      rib.rotation.y = -a;
      capGroup.add(rib);
    }

    const tamperRing = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.28, 0.024, 10, 28)),
      accentMat
    );
    tamperRing.rotation.x = Math.PI / 2;
    tamperRing.position.y = 0.94;
    capGroup.add(tamperRing);

    root.add(capGroup);

    smokeOrigin = new THREE.Vector3(0, 1.72, 0);

    tickHandlers.push((_t, explode) => {
      capGroup.position.y = explode * 0.85;
      capGroup.rotation.y = explode * 1.4;
    });
  }

  return {
    group: root,
    smokeOrigin,
    smokeColor,
    update: (elapsed: number, explodeTarget: number, puffBoost: number) => {
      explodeProgress += (explodeTarget - explodeProgress) * 0.1;
      for (const fn of tickHandlers) {
        fn(elapsed, explodeProgress, puffBoost);
      }
    },
    dispose: () => {
      for (const d of disposables) {
        d.dispose();
      }
    },
  };
}
