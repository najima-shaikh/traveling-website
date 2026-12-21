import * as THREE from "three";
import { addAnimeOutline, createToonMaterial } from "../animeMaterials";

export interface TajMahal3DBuild {
  group: THREE.Group;
  waterMesh: THREE.Mesh;
}

/**
 * Vector-Art / Anime-Illustrated 3D Taj Mahal inspired directly by the reference illustration:
 * - Warm Cream-Ivory Marble (#FFFBEB) with sunlit Amber-Peach shadows (#FDE68A / #F59E0B)
 * - Signature Teal-Jade decorative bands (#0D9488) on Dome Drum, Chhatris & Minarets
 * - Multi-tiered Golden Kalash finial (#F59E0B)
 * - Stepped marble terrace + Terracotta-Ochre arched retaining wall (#EA580C / #FB923C)
 * - 4 Tapered Minarets (outer + inner pairs) with 3 balconies each
 * - Open central Pishtaq archway so the Heritage Tuk-Tuk drives straight through!
 */
export function buildTajMahal3D(ramp: THREE.DataTexture): TajMahal3DBuild {
  const group = new THREE.Group();

  // Exact Reference Color Palette
  const creamMarble = createToonMaterial("#FFFBEB", ramp);
  const warmShadowMarble = createToonMaterial("#FDE68A", ramp);
  const peachMarble = createToonMaterial("#FED7AA", ramp);
  const tealJade = createToonMaterial("#0D9488", ramp);
  const deepIndigo = createToonMaterial("#1E3A8A", ramp);
  const goldKalash = createToonMaterial("#F59E0B", ramp);
  const terracotta = createToonMaterial("#EA580C", ramp);
  const salmonBorder = createToonMaterial("#FB923C", ramp);
  const emeraldLawn = createToonMaterial("#16A34A", ramp);
  const cypressTeal = createToonMaterial("#047857", ramp);
  const cypressDark = createToonMaterial("#065F46", ramp);
  const trunkMat = createToonMaterial("#9A3412", ramp);
  const waterMat = new THREE.MeshToonMaterial({
    color: "#38BDF8",
    gradientMap: ramp,
    transparent: true,
    opacity: 0.92,
  });

  // =========================================================
  // 1. GRAND RED SANDSTONE ENTRY GATEWAY (Darwaza-i-Rauza) at z = +32
  // =========================================================
  const gateway = new THREE.Group();
  [-6.2, 6.2].forEach((px) => {
    const pillar = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 10.5, 3.8),
      terracotta
    );
    pillar.position.set(px, 5.25, 0);
    pillar.castShadow = true;
    addAnimeOutline(pillar, 0x1e1b4b, 0.65);
    gateway.add(pillar);

    const turret = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 1.2, 11.8, 8),
      terracotta
    );
    turret.position.set(px + (px < 0 ? -1.8 : 1.8), 5.9, 0);
    addAnimeOutline(turret, 0x1e1b4b, 0.55);
    gateway.add(turret);

    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 12, 10),
      creamMarble
    );
    cap.position.set(px + (px < 0 ? -1.8 : 1.8), 12.1, 0);
    gateway.add(cap);
  });

  const gateSpan = new THREE.Mesh(
    new THREE.BoxGeometry(15.6, 2.8, 3.8),
    terracotta
  );
  gateSpan.position.set(0, 10.8, 0);
  gateSpan.castShadow = true;
  addAnimeOutline(gateSpan, 0x1e1b4b, 0.65);
  gateway.add(gateSpan);

  const gateTealTrim = new THREE.Mesh(
    new THREE.BoxGeometry(15.8, 0.42, 3.9),
    tealJade
  );
  gateTealTrim.position.set(0, 9.5, 0);
  gateway.add(gateTealTrim);

  [-4.2, -2.1, 0, 2.1, 4.2].forEach((cx) => {
    const miniDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.75, 12, 10),
      creamMarble
    );
    miniDome.position.set(cx, 12.7, 0);
    addAnimeOutline(miniDome, 0x1e1b4b, 0.5);
    gateway.add(miniDome);

    const finial = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.75, 8),
      goldKalash
    );
    finial.position.set(cx, 13.7, 0);
    gateway.add(finial);
  });

  gateway.position.set(0, 0, 32);
  group.add(gateway);

  // =========================================================
  // 2. CHARBAGH WALKWAY, TERRACOTTA-BORDERED POOLS & LAYERED CYPRESS TREES
  // =========================================================
  const centerPath = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 0.16, 48),
    peachMarble
  );
  centerPath.position.set(0, 0.08, 4);
  centerPath.receiveShadow = true;
  group.add(centerPath);

  // Flanking Reflecting Pools with Salmon-Terracotta Stone Borders
  let waterMesh!: THREE.Mesh;
  [-5.2, 5.2].forEach((px, idx) => {
    const border = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.24, 30),
      salmonBorder
    );
    border.position.set(px, 0.12, 12);
    addAnimeOutline(border, 0x1e1b4b, 0.4);
    group.add(border);

    const water = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.26, 29),
      waterMat
    );
    water.position.set(px, 0.14, 12);
    group.add(water);
    if (idx === 0) waterMesh = water;
  });

  // Layered Tapered Cypress Trees (matching the reference illustration!)
  for (let z = 24; z >= 0; z -= 5.5) {
    [-8.4, 8.4].forEach((cx) => {
      const cypress = new THREE.Group();
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.25, 1.2, 6),
        trunkMat
      );
      trunk.position.y = 0.6;
      cypress.add(trunk);

      // 3 Stacked Stylized Cones for the signature banded cypress look
      [
        { y: 2.2, r: 0.9, h: 2.4, mat: cypressTeal },
        { y: 3.3, r: 0.72, h: 2.0, mat: cypressDark },
        { y: 4.3, r: 0.48, h: 1.8, mat: cypressTeal },
      ].forEach((tier) => {
        const c = new THREE.Mesh(
          new THREE.ConeGeometry(tier.r, tier.h, 8),
          tier.mat
        );
        c.position.y = tier.y;
        c.castShadow = true;
        cypress.add(c);
      });

      cypress.position.set(cx, 0, z);
      group.add(cypress);
    });
  }

  // Bright Emerald Grass Lawns
  [-17, 17].forEach((lx) => {
    const lawn = new THREE.Mesh(new THREE.BoxGeometry(18, 0.1, 32), emeraldLawn);
    lawn.position.set(lx, 0.05, 12);
    group.add(lawn);
  });

  // =========================================================
  // 3. DETAILED TAJ MAHAL WITH OPEN CENTRAL PISHTAQ ARCH (z = -20)
  // =========================================================
  const tajCenter = new THREE.Group();

  // Terracotta Arched Retaining Wall & Stepped Marble Terrace Wings
  [-10.5, 10.5].forEach((px) => {
    const lowerWall = new THREE.Mesh(
      new THREE.BoxGeometry(14, 1.4, 24),
      salmonBorder
    );
    lowerWall.position.set(px, 0.7, 0);
    addAnimeOutline(lowerWall, 0x1e1b4b, 0.45);
    tajCenter.add(lowerWall);

    // 3 Stepped Marble Terrace Tiers
    [0, 1, 2].forEach((step) => {
      const tier = new THREE.Mesh(
        new THREE.BoxGeometry(13.6 - step * 0.5, 0.42, 23.6 - step * 0.5),
        step % 2 === 0 ? creamMarble : peachMarble
      );
      tier.position.set(px, 1.6 + step * 0.42, 0);
      tajCenter.add(tier);
    });
  });

  // Left & Right Chamfered Mausoleum Wings (leaving x: -3.2 to +3.2 open for Tuk-Tuk!)
  [-7.0, 7.0].forEach((wx) => {
    const wing = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 10.4, 16.5),
      creamMarble
    );
    wing.position.set(wx, 6.2, 0);
    wing.castShadow = true;
    addAnimeOutline(wing, 0x1e1b4b, 0.65);
    tajCenter.add(wing);

    // Two-tier pointed Mughal Arch Niches (warm golden-peach recessed shadow)
    [3.8, 7.8].forEach((ny) => {
      const niche = new THREE.Mesh(
        new THREE.BoxGeometry(2.8, 2.9, 0.45),
        warmShadowMarble
      );
      niche.position.set(wx, ny, 8.28);
      addAnimeOutline(niche, 0x1e1b4b, 0.45);
      tajCenter.add(niche);
    });

    // Inner Glowing Lanterns along the open marble tunnel
    [-5.0, 0, 5.0].forEach((lz) => {
      const lantern = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 1.4, 0.6),
        goldKalash
      );
      lantern.position.set(wx < 0 ? -3.38 : 3.38, 4.4, lz);
      tajCenter.add(lantern);
    });
  });

  // Overhead Vaulted Marble Roof & Grand Pishtaq Framing
  const roofDeck = new THREE.Mesh(
    new THREE.BoxGeometry(21.2, 2.4, 16.8),
    creamMarble
  );
  roofDeck.position.set(0, 10.8, 0);
  roofDeck.castShadow = true;
  addAnimeOutline(roofDeck, 0x1e1b4b, 0.65);
  tajCenter.add(roofDeck);

  // Double-framed Pishtaq Portal Crown (Front & Back)
  [8.45, -8.45].forEach((fz) => {
    const outerFrame = new THREE.Mesh(
      new THREE.BoxGeometry(8.6, 3.6, 0.9),
      peachMarble
    );
    outerFrame.position.set(0, 10.9, fz);
    addAnimeOutline(outerFrame, 0x1e1b4b, 0.65);
    tajCenter.add(outerFrame);

    const tealInlay = new THREE.Mesh(
      new THREE.BoxGeometry(8.7, 0.38, 0.95),
      tealJade
    );
    tealInlay.position.set(0, 9.2, fz);
    tajCenter.add(tealInlay);
  });

  // Central Drum with Signature TEAL-JADE Bands + Cream Onion Dome + Multi-tier Golden Kalash
  const drum = new THREE.Mesh(
    new THREE.CylinderGeometry(4.3, 4.5, 2.9, 28),
    creamMarble
  );
  drum.position.y = 13.4;
  addAnimeOutline(drum, 0x1e1b4b, 0.55);
  tajCenter.add(drum);

  // Two signature Teal-Jade horizontal bands on the drum (just like the illustration!)
  [12.7, 13.6].forEach((by, idx) => {
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(4.45 - idx * 0.08, 4.5 - idx * 0.08, 0.42, 28),
      tealJade
    );
    band.position.y = by;
    tajCenter.add(band);
  });

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(4.7, 32, 22),
    creamMarble
  );
  dome.scale.set(1, 1.24, 1);
  dome.position.y = 16.6;
  dome.castShadow = true;
  addAnimeOutline(dome, 0x1e1b4b, 0.65);
  tajCenter.add(dome);

  // Upper Teal Ring below Kalash
  const topTealRing = new THREE.Mesh(
    new THREE.CylinderGeometry(1.3, 1.6, 0.35, 20),
    tealJade
  );
  topTealRing.position.y = 21.8;
  tajCenter.add(topTealRing);

  // Multi-tiered Golden Kalash Finial (stacked spheres + crescent spire)
  [22.4, 23.0, 23.5].forEach((ky, idx) => {
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.45 - idx * 0.1, 12, 10),
      goldKalash
    );
    orb.position.y = ky;
    tajCenter.add(orb);
  });
  const spire = new THREE.Mesh(
    new THREE.ConeGeometry(0.16, 1.8, 10),
    goldKalash
  );
  spire.position.y = 24.5;
  tajCenter.add(spire);

  // 4 Corner Chhatris with Deep-Indigo Windows & Teal Bands
  [
    [-5.8, -5.2],
    [5.8, -5.2],
    [-5.8, 5.2],
    [5.8, 5.2],
  ].forEach(([cx, cz]) => {
    const chhatri = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.35, 1.9, 8),
      deepIndigo
    );
    base.position.y = 12.9;
    const tealCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 1.42, 0.35, 12),
      tealJade
    );
    tealCollar.position.y = 13.8;
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(1.45, 16, 12),
      creamMarble
    );
    cap.position.y = 14.5;
    addAnimeOutline(cap, 0x1e1b4b, 0.6);
    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.15, 1.1, 8),
      goldKalash
    );
    tip.position.y = 16.2;
    chhatri.add(base, tealCollar, cap, tip);
    chhatri.position.set(cx, 0, cz);
    tajCenter.add(chhatri);
  });

  // 4 Tapered Minarets (Outer pair + Inner flanking pair) with 3 Balconies & Teal Accents
  [
    { x: -13.8, z: 10.5, scale: 1.0 },
    { x: 13.8, z: 10.5, scale: 1.0 },
    { x: -13.8, z: -10.5, scale: 1.0 },
    { x: 13.8, z: -10.5, scale: 1.0 },
  ].forEach((m) => {
    const minaret = new THREE.Group();
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 1.1, 16.8, 16),
      creamMarble
    );
    shaft.position.y = 10.2;
    shaft.castShadow = true;
    addAnimeOutline(shaft, 0x1e1b4b, 0.65);
    minaret.add(shaft);

    [5.8, 10.6, 15.2].forEach((by, idx) => {
      const r = 1.3 - idx * 0.14;
      const balcony = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r * 0.85, 0.45, 16),
        peachMarble
      );
      balcony.position.y = by;
      addAnimeOutline(balcony, 0x1e1b4b, 0.5);
      minaret.add(balcony);
    });

    const topCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.85, 0.3, 12),
      tealJade
    );
    topCollar.position.y = 18.6;
    const topDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.9, 14, 10),
      creamMarble
    );
    topDome.position.y = 19.3;
    addAnimeOutline(topDome, 0x1e1b4b, 0.6);
    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.9, 8),
      goldKalash
    );
    tip.position.y = 20.5;

    minaret.add(topCollar, topDome, tip);
    minaret.position.set(m.x, 0, m.z);
    tajCenter.add(minaret);
  });

  tajCenter.position.set(0, 0, -20);
  group.add(tajCenter);

  return { group, waterMesh };
}
