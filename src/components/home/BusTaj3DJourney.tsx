"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import {
  Box,
  Compass,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Ticket,
} from "lucide-react";
import { cn } from "@/lib/utils";

const STAGES = [
  {
    id: 0,
    label: "Departing Village",
    title: "Passing Through Rural India",
    description:
      "Board the vibrant Explore India coach as it rolls past terracotta-roofed village homes, mustard fields, and banyan-lined highways.",
    badge: "Stage 01 · Village Trail",
  },
  {
    id: 1,
    label: "Entering Gateway",
    title: "Approaching the Mughal Gateway",
    description:
      "The coach glides past red sandstone arches and colourful roadside bazaars as the Agra skyline rises ahead.",
    badge: "Stage 02 · Agra Approach",
  },
  {
    id: 2,
    label: "Taj Mahal Arrival",
    title: "Standing Before the Taj Mahal",
    description:
      "Arrive at the ivory-white marble wonder along the Yamuna. Step off the coach and book your priority sunrise entry.",
    badge: "Stage 03 · Agra · Taj Mahal",
  },
];

export function BusTaj3DJourney() {
  const mountRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const isPlayingRef = useRef(true);

  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [viewMode, setViewMode] = useState<"threejs" | "sketchfab">("threejs");

  const activeStageIndex = progress < 0.38 ? 0 : progress < 0.72 ? 1 : 2;
  const activeStage = STAGES[activeStageIndex];

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    if (viewMode !== "threejs" || !mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth || 960;
    const height = container.clientHeight || 520;

    // Scene & Vibrant Sky
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#BAE6FD");
    scene.fog = new THREE.Fog("#BAE6FD", 42, 135);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 220);
    camera.position.set(10, 5.5, 14);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Bright Golden Sunlight + Hemisphere Sky
    const hemiLight = new THREE.HemisphereLight("#FFFBEB", "#138808", 1.15);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight("#FFE5B4", 1.8);
    sunLight.position.set(28, 38, 22);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 120;
    const d = 45;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    scene.add(sunLight);

    // Sun Sphere
    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(3.2, 24, 24),
      new THREE.MeshBasicMaterial({ color: "#FFB703" })
    );
    sunMesh.position.set(35, 28, -55);
    scene.add(sunMesh);

    // Lush Green Ground
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 240),
      new THREE.MeshStandardMaterial({ color: "#4ADE80", roughness: 0.9 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Highway Road (Z from +45 to -55)
    const road = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.08, 120),
      new THREE.MeshStandardMaterial({ color: "#1E293B", roughness: 0.85 })
    );
    road.position.set(0, 0.04, -5);
    road.receiveShadow = true;
    scene.add(road);

    // Road Dashed Center Markings
    const dashMat = new THREE.MeshBasicMaterial({ color: "#FFB703" });
    for (let z = 45; z >= -55; z -= 4) {
      const dash = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 1.8), dashMat);
      dash.position.set(0, 0.05, z);
      scene.add(dash);
    }

    // Helper: Village Hut
    function createVillageHut(x: number, z: number, wallColor: string, roofColor: string) {
      const hut = new THREE.Group();
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(3.2, 2.2, 3.0),
        new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.85 })
      );
      base.position.y = 1.1;
      base.castShadow = true;
      base.receiveShadow = true;
      hut.add(base);

      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(2.6, 1.5, 4),
        new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.8 })
      );
      roof.position.y = 2.95;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      hut.add(roof);

      const door = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 1.3, 0.12),
        new THREE.MeshStandardMaterial({ color: "#0B1F3A" })
      );
      door.position.set(0, 0.65, 1.5);
      hut.add(door);

      hut.position.set(x, 0, z);
      return hut;
    }

    // Helper: Green Tree
    function createTree(x: number, z: number, scale = 1) {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22 * scale, 0.32 * scale, 1.6 * scale, 8),
        new THREE.MeshStandardMaterial({ color: "#7C3F1D" })
      );
      trunk.position.y = 0.8 * scale;
      trunk.castShadow = true;
      tree.add(trunk);

      const crown = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.25 * scale, 1),
        new THREE.MeshStandardMaterial({ color: "#138808", roughness: 0.8 })
      );
      crown.position.y = 2.3 * scale;
      crown.castShadow = true;
      tree.add(crown);

      tree.position.set(x, 0, z);
      return tree;
    }

    // Populate Colourful Indian Villages (z: 40 down to 5)
    const hutConfigs = [
      { x: -7.5, z: 36, wall: "#FFF3E0", roof: "#FF6B00" },
      { x: 8.0, z: 31, wall: "#FFE4E6", roof: "#E11D48" },
      { x: -8.5, z: 22, wall: "#FEF9C3", roof: "#D97706" },
      { x: 7.5, z: 16, wall: "#E0F2FE", roof: "#0284C7" },
      { x: -7.2, z: 8, wall: "#DCFCE7", roof: "#16A34A" },
    ];
    hutConfigs.forEach((h) => scene.add(createVillageHut(h.x, h.z, h.wall, h.roof)));

    for (let z = 42; z >= -18; z -= 6.5) {
      scene.add(createTree(-5.2 - (Math.abs(z) % 3), z, 0.9 + (Math.abs(z) % 2) * 0.25));
      scene.add(createTree(5.4 + (Math.abs(z) % 2), z - 2, 1.0));
    }

    // Red Sandstone Gateway Arch (at z = -8)
    const gate = new THREE.Group();
    const sandstone = new THREE.MeshStandardMaterial({ color: "#C2410C", roughness: 0.75 });
    const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(1.8, 7.5, 2.2), sandstone);
    leftPillar.position.set(-4.3, 3.75, 0);
    leftPillar.castShadow = true;
    const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(1.8, 7.5, 2.2), sandstone);
    rightPillar.position.set(4.3, 3.75, 0);
    rightPillar.castShadow = true;
    const topBeam = new THREE.Mesh(new THREE.BoxGeometry(10.6, 2.0, 2.4), sandstone);
    topBeam.position.set(0, 7.8, 0);
    topBeam.castShadow = true;
    const domeTop = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: "#FFB703" })
    );
    domeTop.position.set(0, 8.8, 0);
    gate.add(leftPillar, rightPillar, topBeam, domeTop);
    gate.position.set(0, 0, -8);
    scene.add(gate);

    // 3D Taj Mahal Monument (at z = -42)
    const taj = new THREE.Group();
    const marble = new THREE.MeshStandardMaterial({
      color: "#FFFFFF",
      roughness: 0.25,
      metalness: 0.05,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: "#FFB703",
      roughness: 0.25,
      metalness: 0.7,
    });

    // Plinth
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(24, 1.8, 22), marble);
    plinth.position.y = 0.9;
    plinth.receiveShadow = true;
    plinth.castShadow = true;
    taj.add(plinth);

    // Main Mausoleum Body
    const mainBody = new THREE.Mesh(new THREE.BoxGeometry(12, 8.5, 12), marble);
    mainBody.position.y = 6.0;
    mainBody.castShadow = true;
    taj.add(mainBody);

    // Central Archway (Iwan)
    const iwan = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 6.2, 0.4),
      new THREE.MeshStandardMaterial({ color: "#0B1F3A", roughness: 0.6 })
    );
    iwan.position.set(0, 5.2, 6.02);
    taj.add(iwan);

    // Central Onion Dome + Drum
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 2.2, 24), marble);
    drum.position.y = 11.2;
    taj.add(drum);

    const centralDome = new THREE.Mesh(new THREE.SphereGeometry(3.5, 28, 20), marble);
    centralDome.scale.set(1, 1.18, 1);
    centralDome.position.y = 13.6;
    centralDome.castShadow = true;
    taj.add(centralDome);

    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.1, 12), goldMat);
    spire.position.y = 18.2;
    taj.add(spire);

    // 4 Corner Chhatris
    [
      [-3.8, -3.8],
      [3.8, -3.8],
      [-3.8, 3.8],
      [3.8, 3.8],
    ].forEach(([cx, cz]) => {
      const chhatri = new THREE.Mesh(new THREE.SphereGeometry(1.1, 16, 12), marble);
      chhatri.position.set(cx, 11.2, cz);
      taj.add(chhatri);
    });

    // 4 Corner Minarets
    [
      [-10.2, -9.2],
      [10.2, -9.2],
      [-10.2, 9.2],
      [10.2, 9.2],
    ].forEach(([mx, mz]) => {
      const minaret = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.85, 13.5, 16),
        marble
      );
      minaret.position.set(mx, 8.4, mz);
      minaret.castShadow = true;
      taj.add(minaret);

      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.75, 14, 10), marble);
      cap.position.set(mx, 15.4, mz);
      taj.add(cap);
    });

    // Reflecting Pool in Front of Taj Mahal
    const pool = new THREE.Mesh(
      new THREE.BoxGeometry(3.6, 0.14, 16),
      new THREE.MeshStandardMaterial({
        color: "#38BDF8",
        roughness: 0.12,
        metalness: 0.35,
      })
    );
    pool.position.set(0, 0.08, 19);
    taj.add(pool);

    taj.position.set(0, 0, -45);
    scene.add(taj);

    // 3D Explore India Tour Bus
    const bus = new THREE.Group();

    // Lower Saffron Body
    const busBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 1.9, 5.4),
      new THREE.MeshStandardMaterial({ color: "#FF6B00", roughness: 0.35 })
    );
    busBody.position.y = 1.45;
    busBody.castShadow = true;
    bus.add(busBody);

    // Tricolour Green & White Roof/Stripe
    const whiteStripe = new THREE.Mesh(
      new THREE.BoxGeometry(2.34, 0.32, 5.42),
      new THREE.MeshStandardMaterial({ color: "#FFFFFF" })
    );
    whiteStripe.position.y = 1.35;
    bus.add(whiteStripe);

    const greenStripe = new THREE.Mesh(
      new THREE.BoxGeometry(2.34, 0.28, 5.42),
      new THREE.MeshStandardMaterial({ color: "#138808" })
    );
    greenStripe.position.y = 1.05;
    bus.add(greenStripe);

    // Navy Panoramic Windows
    const glassMat = new THREE.MeshStandardMaterial({
      color: "#0B1F3A",
      roughness: 0.15,
      metalness: 0.5,
    });
    const sideWindows = new THREE.Mesh(new THREE.BoxGeometry(2.36, 0.72, 4.4), glassMat);
    sideWindows.position.y = 1.95;
    bus.add(sideWindows);

    const frontWindshield = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.85, 0.1),
      glassMat
    );
    frontWindshield.position.set(0, 1.9, -2.71);
    bus.add(frontWindshield);

    // Headlights
    const headlightMat = new THREE.MeshBasicMaterial({ color: "#FEF08A" });
    [-0.75, 0.75].forEach((hx) => {
      const hl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), headlightMat);
      hl.position.set(hx, 0.9, -2.72);
      bus.add(hl);
    });

    // 4 Rotating Wheels
    const wheels: THREE.Mesh[] = [];
    const wheelGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.36, 18);
    const wheelMat = new THREE.MeshStandardMaterial({ color: "#0F172A", roughness: 0.8 });
    [
      [-1.15, 0.48, -1.65],
      [1.15, 0.48, -1.65],
      [-1.15, 0.48, 1.65],
      [1.15, 0.48, 1.65],
    ].forEach(([wx, wy, wz]) => {
      const wheel = new THREE.Mesh(wheelGeo, wheelMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, wy, wz);
      wheel.castShadow = true;
      bus.add(wheel);
      wheels.push(wheel);
    });

    bus.position.set(0, 0, 38);
    scene.add(bus);

    // Animation Loop
    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isPlayingRef.current) {
        progressRef.current += dt * 0.075;
        if (progressRef.current > 1) {
          progressRef.current = 0;
        }
        setProgress(Number(progressRef.current.toFixed(3)));
      }

      const p = progressRef.current;
      // Bus drives from z = +38 through gateway (z = -8) to Taj plaza (z = -20)
      const busZ = 38 - p * 58;
      bus.position.z = busZ;
      bus.position.y = Math.sin(now * 0.012) * 0.03;

      wheels.forEach((w) => {
        w.rotation.x -= dt * (isPlayingRef.current ? 8 : 0);
      });

      // Dynamic cinematic camera
      const targetCamX = p < 0.72 ? 6.5 : 6.5 - (p - 0.72) * 14;
      const targetCamY = p < 0.72 ? 3.8 : 3.8 + (p - 0.72) * 11;
      const targetCamZ = busZ + (p < 0.72 ? 9.5 : 13.5);

      camera.position.lerp(new THREE.Vector3(targetCamX, targetCamY, targetCamZ), 0.08);
      camera.lookAt(0, p > 0.65 ? 5.2 : 1.6, busZ - 14);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [viewMode]);

  const handleSliderChange = (val: number) => {
    setIsPlaying(false);
    progressRef.current = val;
    setProgress(val);
  };

  return (
    <section
      id="bus-journey-3d"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF8EE] via-[#E0F2FE]/45 to-[#FFFDF8] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00]/12 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B00]">
              <Compass className="h-3.5 w-3.5" />
              <span>Interactive 3D Bus &amp; Taj Mahal Expedition</span>
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B1F3A] sm:text-5xl">
              Ride Through Villages to the{" "}
              <span className="text-[#FF6B00]">Taj Mahal</span>
            </h2>
            <p className="mt-3 text-base text-[#0B1F3A]/75">
              Watch our colourful Explore India 3D coach travel past rural
              Indian villages, pass through the Mughal gateway, and arrive
              before the Taj Mahal in Agra.
            </p>
          </div>

          {/* Toggle between Live 3D Bus Animation & Sketchfab 3D Taj Mahal */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setViewMode("threejs")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all",
                viewMode === "threejs"
                  ? "bg-[#0B1F3A] text-white shadow-md"
                  : "bg-white text-[#0B1F3A] ring-1 ring-[#0B1F3A]/15 hover:bg-[#FFF3E0]"
              )}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FFB703]" />
              <span>3D Bus &amp; Village Drive</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("sketchfab")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all",
                viewMode === "sketchfab"
                  ? "bg-[#FF6B00] text-white shadow-md"
                  : "bg-white text-[#0B1F3A] ring-1 ring-[#0B1F3A]/15 hover:bg-[#FFF3E0]"
              )}
            >
              <Box className="h-3.5 w-3.5" />
              <span>3D Taj Mahal Model (Sketchfab)</span>
            </button>
          </div>
        </div>

        {/* 3D Canvas + Story Panel */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#FF6B00]/25 bg-[#BAE6FD] shadow-2xl lg:col-span-8">
            {viewMode === "threejs" ? (
              <>
                <div
                  ref={mountRef}
                  className="h-[360px] w-full sm:h-[460px] lg:h-[520px]"
                />
                {/* Controls Overlay */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#0B1F3A]/10 bg-white/95 px-5 py-3.5 backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1F3A] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#FF6B00]"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" />
                          <span>Play Drive</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        progressRef.current = 0;
                        setProgress(0);
                        setIsPlaying(true);
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-[#0B1F3A]/15 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-[#FFF3E0]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Restart</span>
                    </button>
                  </div>

                  <div className="flex flex-1 items-center gap-3 min-w-[180px]">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#138808]">
                      Village
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={progress}
                      onChange={(e) => handleSliderChange(Number(e.target.value))}
                      aria-label="3D Bus Journey Progress"
                      className="w-full accent-[#FF6B00]"
                    />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
                      Taj Mahal
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="h-[420px] w-full bg-[#0B1F3A] sm:h-[520px]">
                <iframe
                  title="Taj Mahal 3D Model on Sketchfab"
                  className="h-full w-full border-0"
                  allowFullScreen
                  allow="autoplay; fullscreen; xr-spatial-tracking"
                  src="https://sketchfab.com/models/7b43e635cbfb47719d5a124302b78579/embed?autostart=1&ui_theme=dark"
                />
              </div>
            )}
          </div>

          {/* Right Stage Storytelling & Book Agra Ticket CTA */}
          <div className="flex flex-col justify-between rounded-3xl border-2 border-[#0B1F3A]/10 bg-white p-7 shadow-xl lg:col-span-4">
            <div>
              <span className="inline-block rounded-full bg-[#138808]/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#138808]">
                {activeStage.badge}
              </span>

              <h3 className="mt-4 font-display text-3xl font-bold text-[#0B1F3A]">
                {activeStage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#0B1F3A]/75">
                {activeStage.description}
              </p>

              {/* Stage Selector Pills */}
              <div className="mt-6 space-y-2.5">
                {STAGES.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setViewMode("threejs");
                      handleSliderChange(idx === 0 ? 0.12 : idx === 1 ? 0.52 : 0.92);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-xs font-semibold transition-all",
                      activeStageIndex === idx
                        ? "border-[#FF6B00] bg-[#FFF5EA] text-[#0B1F3A]"
                        : "border-[#0B1F3A]/10 bg-white text-[#0B1F3A]/70 hover:bg-[#FFFDF8]"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <MapPin
                        className={cn(
                          "h-4 w-4",
                          activeStageIndex === idx ? "text-[#FF6B00]" : "text-[#0B1F3A]/40"
                        )}
                      />
                      {st.label}
                    </span>
                    <span className="font-mono text-[10px]">0{idx + 1}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Book Agra / Taj Mahal Ticket Card */}
            <div className="mt-8 rounded-2xl bg-gradient-to-br from-[#0B1F3A] via-[#132E53] to-[#0B1F3A] p-5 text-white">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FFB703]">
                Agra · Uttar Pradesh
              </p>
              <p className="mt-1 font-display text-2xl font-semibold">
                Taj Mahal Sunrise &amp; Coach Tour
              </p>
              <p className="mt-1 text-xs text-white/75">
                Priority monument entry + luxury AC coach from ₹14,500
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <Link
                  href="/contact?destination=Agra%20(Taj%20Mahal)&duration=2%20%E2%80%93%203%20Days"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FFB703] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0B1F3A] shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <Ticket className="h-4 w-4" />
                  <span>Book Agra / Taj Mahal Ticket</span>
                </Link>
                <Link
                  href="/packages/agra-taj-mahal-tour"
                  className="flex w-full items-center justify-center rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10"
                >
                  View Agra Itinerary →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
