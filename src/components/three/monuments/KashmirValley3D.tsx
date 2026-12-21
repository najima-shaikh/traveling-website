import * as THREE from "three";
import { addAnimeOutline, createToonMaterial } from "../animeMaterials";

export interface KashmirValley3DBuild {
  group: THREE.Group;
  snowPoints: THREE.Points;
  shikaraGroup: THREE.Group;
}

/**
 * High-detail Anime Cel-Shaded 3D Kashmir Valley complex:
 * - Snow-capped Himalayan & Zabarwan mountain valley walls
 * - Snow-dusted Deodar pine trees lining the mountain road
 * - Dal Lake water channel with Cedar Houseboat & floating Shikara
 * - Open Zabarwan Valley Archway for the Heritage Tuk-Tuk to pass through
 * - Animated 3D snowfall particle system
 */
export function buildKashmirValley3D(
  ramp: THREE.DataTexture,
  zOffset = -115
): KashmirValley3DBuild {
  const group = new THREE.Group();

  const snowWhite = createToonMaterial("#FFFFFF", ramp);
  const iceBlue = createToonMaterial("#E0F2FE", ramp);
  const mountainSlate = createToonMaterial("#1B4965", ramp);
  const pineGreen = createToonMaterial("#14532D", ramp);
  const cedarWood = createToonMaterial("#7C3F1D", ramp);
  const saffronAccent = createToonMaterial("#FF6B00", ramp);
  const goldMat = createToonMaterial("#FFB703", ramp);
  const lakeMat = new THREE.MeshToonMaterial({
    color: "#38BDF8",
    gradientMap: ramp,
    transparent: true,
    opacity: 0.92,
  });

  // 1. Snow-Covered Valley Ground & Road Base
  const snowGround = new THREE.Mesh(
    new THREE.PlaneGeometry(190, 120),
    iceBlue
  );
  snowGround.rotation.x = -Math.PI / 2;
  snowGround.position.set(0, 0.02, -5);
  snowGround.receiveShadow = true;
  group.add(snowGround);

  const valleyRoad = new THREE.Mesh(
    new THREE.BoxGeometry(7.8, 0.12, 115),
    createToonMaterial("#1E293B", ramp)
  );
  valleyRoad.position.set(0, 0.06, -5);
  group.add(valleyRoad);

  const dashMat = new THREE.MeshBasicMaterial({ color: "#FFFFFF" });
  for (let z = 48; z >= -58; z -= 4.5) {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.13, 1.9), dashMat);
    dash.position.set(0, 0.07, z);
    group.add(dash);
  }

  // 2. Flanking Snow-Capped Himalayan Peaks
  [
    { x: -24, z: 32, r: 14, h: 28 },
    { x: 25, z: 24, r: 15, h: 32 },
    { x: -26, z: 2, r: 16, h: 34 },
    { x: 24, z: -8, r: 14, h: 29 },
    { x: -22, z: -32, r: 16, h: 36 },
    { x: 26, z: -38, r: 15, h: 31 },
  ].forEach((p) => {
    const peak = new THREE.Group();
    const rock = new THREE.Mesh(
      new THREE.ConeGeometry(p.r, p.h, 6),
      mountainSlate
    );
    rock.position.y = p.h / 2;
    addAnimeOutline(rock, 0x0b1f3a, 0.65);

    const cap = new THREE.Mesh(
      new THREE.ConeGeometry(p.r * 0.48, p.h * 0.46, 6),
      snowWhite
    );
    cap.position.y = p.h * 0.78;
    addAnimeOutline(cap, 0x0b1f3a, 0.45);

    peak.add(rock, cap);
    peak.position.set(p.x, 0, p.z);
    group.add(peak);
  });

  // 3. Snow-Dusted Deodar Pine Trees
  const trunkGeo = new THREE.CylinderGeometry(0.22, 0.34, 1.6, 6);
  const tier1Geo = new THREE.ConeGeometry(1.7, 2.8, 7);
  const tier2Geo = new THREE.ConeGeometry(1.2, 2.4, 7);
  const snowCapGeo = new THREE.ConeGeometry(0.85, 1.2, 7);

  for (let z = 44; z >= -48; z -= 8) {
    [-7.6, 7.6].forEach((tx, idx) => {
      const pine = new THREE.Group();
      const trunk = new THREE.Mesh(trunkGeo, cedarWood);
      trunk.position.y = 0.8;

      const t1 = new THREE.Mesh(tier1Geo, pineGreen);
      t1.position.y = 2.6;
      addAnimeOutline(t1, 0x0b1f3a, 0.4);

      const t2 = new THREE.Mesh(tier2Geo, pineGreen);
      t2.position.y = 4.1;
      addAnimeOutline(t2, 0x0b1f3a, 0.4);

      const sc = new THREE.Mesh(snowCapGeo, snowWhite);
      sc.position.y = 5.0;

      pine.add(trunk, t1, t2, sc);
      pine.position.set(tx + (idx === 0 ? -1.5 : 1.5), 0, z);
      group.add(pine);
    });
  }

  // 4. Dal Lake Water Channel & Cedar Houseboat + Floating Shikara
  const dalLake = new THREE.Mesh(new THREE.BoxGeometry(24, 0.14, 48), lakeMat);
  dalLake.position.set(17, 0.07, -14);
  group.add(dalLake);

  const houseboat = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.2, 11.5), cedarWood);
  hull.position.y = 0.6;
  addAnimeOutline(hull, 0x0b1f3a, 0.7);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.0, 8.2), snowWhite);
  cabin.position.y = 2.1;
  addAnimeOutline(cabin, 0x0b1f3a, 0.7);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.8, 1.4, 4), saffronAccent);
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(1, 1, 2.4);
  roof.position.y = 3.6;
  houseboat.add(hull, cabin, roof);
  houseboat.position.set(16.5, 0.1, -18);
  group.add(houseboat);

  const shikaraGroup = new THREE.Group();
  const sHull = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 4.2), cedarWood);
  sHull.position.y = 0.25;
  const sCanopy = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.9, 2.0), goldMat);
  sCanopy.position.y = 0.95;
  addAnimeOutline(sCanopy, 0x0b1f3a, 0.65);
  shikaraGroup.add(sHull, sCanopy);
  shikaraGroup.position.set(10.5, 0.12, -8);
  group.add(shikaraGroup);

  // 5. Open Zabarwan Valley Gateway Arch
  const arch = new THREE.Group();
  [-5.6, 5.6].forEach((px) => {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 9.2, 2.8),
      mountainSlate
    );
    col.position.set(px, 4.6, 0);
    addAnimeOutline(col, 0x0b1f3a, 0.75);
    const colSnow = new THREE.Mesh(
      new THREE.BoxGeometry(2.7, 0.6, 2.9),
      snowWhite
    );
    colSnow.position.set(px, 9.4, 0);
    arch.add(col, colSnow);
  });

  const archBeam = new THREE.Mesh(
    new THREE.BoxGeometry(13.8, 2.2, 2.8),
    cedarWood
  );
  archBeam.position.set(0, 9.6, 0);
  addAnimeOutline(archBeam, 0x0b1f3a, 0.75);

  const archSnowRoof = new THREE.Mesh(
    new THREE.ConeGeometry(8.5, 2.4, 4),
    snowWhite
  );
  archSnowRoof.rotation.y = Math.PI / 4;
  archSnowRoof.scale.set(1.2, 1, 0.45);
  archSnowRoof.position.set(0, 11.8, 0);
  addAnimeOutline(archSnowRoof, 0x0b1f3a, 0.65);

  arch.add(archBeam, archSnowRoof);
  arch.position.set(0, 0, 14);
  group.add(arch);

  // 6. Animated 3D Snowfall Particles
  const snowCount = 340;
  const snowGeo = new THREE.BufferGeometry();
  const snowPos = new Float32Array(snowCount * 3);
  for (let i = 0; i < snowCount; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * 42;
    snowPos[i * 3 + 1] = Math.random() * 18 + 0.5;
    snowPos[i * 3 + 2] = (Math.random() - 0.5) * 95;
  }
  snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
  const snowPoints = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({
      color: "#FFFFFF",
      size: 0.34,
      transparent: true,
      opacity: 0.9,
    })
  );
  group.add(snowPoints);

  group.position.set(0, 0, zOffset);

  return { group, snowPoints, shikaraGroup };
}
