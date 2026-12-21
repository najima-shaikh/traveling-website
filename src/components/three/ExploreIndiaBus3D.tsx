import * as THREE from "three";
import { addAnimeOutline, createToonMaterial } from "./animeMaterials";

export interface ExploreIndiaBus3DBuild {
  group: THREE.Group;
  wheels: THREE.Mesh[];
}

/**
 * Exact Reference-Matched Vintage Indian Painted Bus:
 * - Emerald Green lower body + front engine hood + black vertical radiator grille
 * - Orchid Purple / Violet upper body & curved rear with golden lightning accent
 * - Sky Blue window band with white & crimson-curtained windows
 * - Pink/Orchid curved wheel-arch fenders & front bumper with red tassels
 * - Red destination sign box above the front windshield + Royal Blue cab pillar
 * - Golden rooftop luggage rack with colourful turbaned passengers
 * - Black tires with Golden-Orange rims
 */
export function buildExploreIndiaBus3D(
  ramp: THREE.DataTexture
): ExploreIndiaBus3DBuild {
  const group = new THREE.Group();

  const emerald = createToonMaterial("#16A34A", ramp);
  const darkEmerald = createToonMaterial("#15803D", ramp);
  const purple = createToonMaterial("#A855F7", ramp);
  const pinkFender = createToonMaterial("#E879F9", ramp);
  const skyBlue = createToonMaterial("#38BDF8", ramp);
  const royalBlue = createToonMaterial("#1D4ED8", ramp);
  const gold = createToonMaterial("#FACC15", ramp);
  const orangeGold = createToonMaterial("#F59E0B", ramp);
  const crimson = createToonMaterial("#DC2626", ramp);
  const white = createToonMaterial("#FFFFFF", ramp);
  const black = createToonMaterial("#111827", ramp);
  const saffron = createToonMaterial("#FF6B00", ramp);

  // 1. Main Lower Emerald Green Body (z from -1.4 to +2.5)
  const lowerBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 1.0, 4.0),
    emerald
  );
  lowerBody.position.set(0, 1.05, 0.55);
  lowerBody.castShadow = true;
  addAnimeOutline(lowerBody, 0x0b1f3a, 0.85);
  group.add(lowerBody);

  // Golden-Yellow Horizontal Waist Band
  const waistBand = new THREE.Mesh(
    new THREE.BoxGeometry(2.24, 0.18, 4.02),
    gold
  );
  waistBand.position.set(0, 1.56, 0.55);
  addAnimeOutline(waistBand, 0x0b1f3a, 0.55);
  group.add(waistBand);

  // Decorative Folk Flowers along lower green side panels
  [-1.12, 1.12].forEach((sx) => {
    [-0.2, 0.7, 1.6].forEach((fz, idx) => {
      const motif = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.16, 0.04, 8),
        idx === 0 ? gold : pinkFender
      );
      motif.rotation.z = Math.PI / 2;
      motif.position.set(sx, 0.92, fz);
      group.add(motif);
    });
  });

  // 2. Upper Orchid-Purple Bus Body & Curved Rear
  const upperBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 1.15, 4.0),
    purple
  );
  upperBody.position.set(0, 2.22, 0.55);
  upperBody.castShadow = true;
  addAnimeOutline(upperBody, 0x0b1f3a, 0.85);
  group.add(upperBody);

  // Curved Purple Rear Dome
  const rearCurve = new THREE.Mesh(
    new THREE.CylinderGeometry(1.08, 1.08, 2.18, 12, 1, false, 0, Math.PI),
    purple
  );
  rearCurve.rotation.z = Math.PI / 2;
  rearCurve.position.set(0, 1.75, 2.5);
  addAnimeOutline(rearCurve, 0x0b1f3a, 0.75);
  group.add(rearCurve);

  // Golden Lightning Accent Stripe near roof
  [-1.12, 1.12].forEach((sx) => {
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.12, 3.2),
      gold
    );
    stripe.position.set(sx, 2.66, 0.55);
    group.add(stripe);
  });

  // 3. Sky-Blue Window Surround + 5 White & Red-Curtained Windows
  const windowBand = new THREE.Mesh(
    new THREE.BoxGeometry(2.24, 0.62, 3.45),
    skyBlue
  );
  windowBand.position.set(0, 2.18, 0.55);
  addAnimeOutline(windowBand, 0x0b1f3a, 0.65);
  group.add(windowBand);

  [-1.13, 1.13].forEach((sx) => {
    [-0.75, -0.1, 0.55, 1.2, 1.85].forEach((wz) => {
      const pane = new THREE.Mesh(
        new THREE.BoxGeometry(0.04, 0.42, 0.44),
        white
      );
      pane.position.set(sx, 2.18, wz);
      const curtain = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.42, 0.18),
        crimson
      );
      curtain.position.set(sx, 2.18, wz - 0.12);
      group.add(pane, curtain);
    });
  });

  // 4. Classic Vintage Front Engine Nose (Emerald Green + Black Vertical Grille)
  const engineHood = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.92, 1.25),
    darkEmerald
  );
  engineHood.position.set(0, 1.12, -2.05);
  engineHood.castShadow = true;
  addAnimeOutline(engineHood, 0x0b1f3a, 0.85);
  group.add(engineHood);

  const frontGrille = new THREE.Mesh(
    new THREE.BoxGeometry(1.22, 0.88, 0.18),
    black
  );
  frontGrille.position.set(0, 1.05, -2.7);
  addAnimeOutline(frontGrille, 0xfacc15, 0.5);
  group.add(frontGrille);

  // Royal Blue Front Cab Pillar & Orange Windshield Frame
  const cabPillar = new THREE.Mesh(
    new THREE.BoxGeometry(2.26, 1.55, 0.25),
    royalBlue
  );
  cabPillar.position.set(0, 1.75, -1.35);
  addAnimeOutline(cabPillar, 0x0b1f3a, 0.75);
  group.add(cabPillar);

  const windshield = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 0.65, 0.12),
    white
  );
  windshield.position.set(0, 2.05, -1.48);
  addAnimeOutline(windshield, 0xf59e0b, 0.85);
  group.add(windshield);

  // Red Destination Sign Box on Top of Windshield
  const destBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.65, 0.38, 0.45),
    crimson
  );
  destBox.position.set(0, 2.68, -1.45);
  addAnimeOutline(destBox, 0x0b1f3a, 0.8);
  group.add(destBox);

  // Round Orange Headlights
  const bulbMat = new THREE.MeshBasicMaterial({ color: "#FEF08A" });
  [-0.78, 0.78].forEach((hx) => {
    const lamp = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.2, 12),
      orangeGold
    );
    lamp.rotation.x = Math.PI / 2;
    lamp.position.set(hx, 1.08, -2.55);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 10), bulbMat);
    bulb.position.set(hx, 1.08, -2.64);
    group.add(lamp, bulb);
  });

  // 5. Pink/Orchid Curved Wheel-Arch Fenders & Pink Front Bumper + Red Tassels
  [-1.08, 1.08].forEach((fx) => {
    [-1.45, 1.45].forEach((fz) => {
      const fender = new THREE.Mesh(
        new THREE.CylinderGeometry(0.66, 0.66, 0.32, 14, 1, false, 0, Math.PI),
        pinkFender
      );
      fender.rotation.z = Math.PI / 2;
      fender.rotation.y = Math.PI / 2;
      fender.position.set(fx, 0.52, fz);
      addAnimeOutline(fender, 0x0b1f3a, 0.65);
      group.add(fender);
    });
  });

  const frontBumper = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.22, 0.32),
    pinkFender
  );
  frontBumper.position.set(0, 0.54, -2.8);
  addAnimeOutline(frontBumper, 0x0b1f3a, 0.75);
  group.add(frontBumper);

  // Red Dangling Tassels under front & rear
  [-0.85, 0.85].forEach((tx) => {
    const frontTassel = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.36, 6),
      crimson
    );
    frontTassel.position.set(tx, 0.34, -2.82);
    const rearTassel = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.36, 6),
      crimson
    );
    rearTassel.position.set(tx, 0.34, 2.55);
    group.add(frontTassel, rearTassel);
  });

  // 6. Golden Rooftop Carrier Rail + Colourful Turbaned Passengers
  const roofRail = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 0.34, 3.65),
    orangeGold
  );
  roofRail.position.set(0, 2.95, 0.55);
  addAnimeOutline(roofRail, 0x0b1f3a, 0.75);
  group.add(roofRail);

  const passengerColors = [saffron, skyBlue, crimson, emerald, gold, purple];
  [
    [-0.55, -0.7],
    [0.45, -0.6],
    [-0.45, 0.1],
    [0.5, 0.2],
    [-0.5, 0.9],
    [0.45, 1.0],
    [0.0, 1.65],
  ].forEach(([px, pz], idx) => {
    const pGroup = new THREE.Group();
    const torso = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.28, 0.48, 8),
      passengerColors[idx % passengerColors.length]
    );
    torso.position.y = 0.24;
    const turban = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 10, 10),
      passengerColors[(idx + 2) % passengerColors.length]
    );
    turban.position.y = 0.58;
    addAnimeOutline(turban, 0x0b1f3a, 0.65);
    pGroup.add(torso, turban);
    pGroup.position.set(px, 3.05, pz);
    group.add(pGroup);
  });

  // 7. Black Tires with Golden-Orange Rims
  const wheels: THREE.Mesh[] = [];
  const tireGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.34, 16);
  const rimGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.37, 12);

  [
    [-1.08, 0.48, -1.45],
    [1.08, 0.48, -1.45],
    [-1.08, 0.48, 1.45],
    [1.08, 0.48, 1.45],
  ].forEach(([wx, wy, wz]) => {
    const wGroup = new THREE.Group();
    const tire = new THREE.Mesh(tireGeo, black);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    addAnimeOutline(tire, 0x0b1f3a, 0.8);

    const rim = new THREE.Mesh(rimGeo, orangeGold);
    rim.rotation.z = Math.PI / 2;

    wGroup.add(tire, rim);
    wGroup.position.set(wx, wy, wz);
    group.add(wGroup);
    wheels.push(tire);
  });

  return { group, wheels };
}
