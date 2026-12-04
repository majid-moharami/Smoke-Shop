import * as THREE from 'three';

/**
 * Generates a high-contrast hardware photography studio environment map
 * using sharp softbox strips and dark negative-fill panels so anodized alloy,
 * brushed steel, Pyrex glass, and glossy resin catch realistic highlights.
 */
export function createStudioEnvMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#0c0e12');

  // Overhead diffused daylight softbox
  const topSoftbox = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 10),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#f7f9fc').multiplyScalar(2.6),
      side: THREE.DoubleSide,
    })
  );
  topSoftbox.position.set(0, 9, 0);
  topSoftbox.rotation.x = Math.PI / 2;
  envScene.add(topSoftbox);

  // Left vertical key strip light (crisp specular reflection edge)
  const leftKey = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 14),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ffffff').multiplyScalar(3.2),
      side: THREE.DoubleSide,
    })
  );
  leftKey.position.set(-7.5, 1.5, 3.5);
  leftKey.lookAt(0, 0, 0);
  envScene.add(leftKey);

  // Right warm copper/ember rim strip
  const rightRim = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 13),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ffbe88').multiplyScalar(2.2),
      side: THREE.DoubleSide,
    })
  );
  rightRim.position.set(7.8, 2.0, -2.5);
  rightRim.lookAt(0, 0, 0);
  envScene.add(rightRim);

  // Front fill bounce card
  const frontFill = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 6),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#dce4ef').multiplyScalar(0.9),
      side: THREE.DoubleSide,
    })
  );
  frontFill.position.set(0, 1.2, 9.5);
  frontFill.lookAt(0, 0, 0);
  envScene.add(frontFill);

  // Subtle floor bounce
  const floorBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 18),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color('#1c2028'),
      side: THREE.DoubleSide,
    })
  );
  floorBounce.position.set(0, -7, 0);
  floorBounce.rotation.x = -Math.PI / 2;
  envScene.add(floorBounce);

  const renderTarget = pmrem.fromScene(envScene, 0.03);
  pmrem.dispose();
  return renderTarget.texture;
}
