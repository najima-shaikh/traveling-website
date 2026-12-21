import * as THREE from "three";

export function createAnimeToonRamp(): THREE.DataTexture {
  // 4-band crisp anime cel-shading gradient
  const colors = new Uint8Array([90, 155, 215, 255]);
  const tex = new THREE.DataTexture(colors, 4, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

export function createToonMaterial(
  color: string | number,
  ramp: THREE.DataTexture
): THREE.MeshToonMaterial {
  return new THREE.MeshToonMaterial({
    color,
    gradientMap: ramp,
  });
}

export function addAnimeOutline(
  mesh: THREE.Mesh,
  color = 0x0b1f3a,
  opacity = 0.72,
  thresholdAngle = 28
): void {
  const edges = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity })
  );
  mesh.add(line);
}
