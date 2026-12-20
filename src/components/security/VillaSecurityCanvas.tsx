"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export type TourStage = "exterior" | "gate" | "living" | "kitchen" | "bedroom";

interface VillaSecurityCanvasProps {
  activeStage: TourStage;
  autoTour: boolean;
  onStageChange: (stage: TourStage) => void;
  gateOpen: boolean;
  curtainsOpen: boolean;
  lightsOn: boolean;
  tvOn: boolean;
}

interface StageCamera {
  id: TourStage;
  duration: number; // seconds per pan shot in auto-tour
  startPos: [number, number, number];
  endPos: [number, number, number];
  startLook: [number, number, number];
  endLook: [number, number, number];
}

// Continuous exterior-to-interior cinematic pan shots (coordinates relative to estate center)
const TOUR_SHOTS: StageCamera[] = [
  {
    id: "exterior",
    duration: 6.5,
    startPos: [11.8, 6.4, 11.8],
    endPos: [7.8, 5.2, 12.6],
    startLook: [-0.4, 1.8, -0.8],
    endLook: [0.4, 1.6, -0.4],
  },
  {
    id: "gate",
    duration: 5.5,
    startPos: [5.4, 2.9, 10.6],
    endPos: [1.6, 2.3, 9.2],
    startLook: [3.2, 1.0, 5.2],
    endLook: [1.8, 1.2, 1.8],
  },
  {
    id: "living",
    duration: 6.5,
    // Glides closely inside the ground-floor panoramic living room & pans across Smart TV, Sofa & AC
    startPos: [-2.8, 1.65, 3.0],
    endPos: [-0.2, 1.55, 2.45],
    startLook: [-2.3, 1.25, -2.6],
    endLook: [-2.9, 1.35, -2.5],
  },
  {
    id: "kitchen",
    duration: 6.5,
    // Smooth horizontal pan shot right into the Smart Kitchen (Island, Smart Fridge, Cooktop, Gas Sensor)
    startPos: [-0.3, 1.65, 2.35],
    endPos: [2.7, 1.7, 2.25],
    startLook: [1.3, 1.25, -2.4],
    endLook: [2.1, 1.2, -2.5],
  },
  {
    id: "bedroom",
    duration: 6.0,
    // Smooth upward pan to the upper Master Suite (Smart Bed, Motorized Curtains, Mood Lighting)
    startPos: [-3.4, 3.85, 3.4],
    endPos: [0.6, 3.95, 3.6],
    startLook: [-1.8, 3.45, -1.6],
    endLook: [-1.3, 3.4, -1.7],
  },
];

export default function VillaSecurityCanvas({
  activeStage,
  autoTour,
  onStageChange,
  gateOpen,
  curtainsOpen,
  lightsOn,
  tvOn,
}: VillaSecurityCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  const activeStageRef = useRef<TourStage>(activeStage);
  const autoTourRef = useRef<boolean>(autoTour);
  const onStageChangeRef = useRef(onStageChange);
  const gateOpenRef = useRef<boolean>(gateOpen);
  const curtainsOpenRef = useRef<boolean>(curtainsOpen);
  const lightsOnRef = useRef<boolean>(lightsOn);
  const tvOnRef = useRef<boolean>(tvOn);

  const stageTimerRef = useRef<number>(0);
  const userDraggingRef = useRef<boolean>(false);
  const userYawRef = useRef<number>(0);
  const userPitchRef = useRef<number>(0);

  useEffect(() => {
    if (activeStageRef.current !== activeStage) {
      activeStageRef.current = activeStage;
      stageTimerRef.current = 0;
      userYawRef.current = 0;
      userPitchRef.current = 0;
    }
  }, [activeStage]);

  useEffect(() => {
    autoTourRef.current = autoTour;
  }, [autoTour]);

  useEffect(() => {
    onStageChangeRef.current = onStageChange;
  }, [onStageChange]);

  useEffect(() => {
    gateOpenRef.current = gateOpen;
  }, [gateOpen]);

  useEffect(() => {
    curtainsOpenRef.current = curtainsOpen;
  }, [curtainsOpen]);

  useEffect(() => {
    lightsOnRef.current = lightsOn;
  }, [lightsOn]);

  useEffect(() => {
    tvOnRef.current = tvOn;
  }, [tvOn]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf0f7ff, 0.017);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);
    const estateOffsetX = width >= 1024 ? 1.55 : 0;

    camera.position.set(
      TOUR_SHOTS[0].startPos[0] + estateOffsetX,
      TOUR_SHOTS[0].startPos[1] - 0.6,
      TOUR_SHOTS[0].startPos[2]
    );
    const currentLookAt = new THREE.Vector3(
      TOUR_SHOTS[0].startLook[0] + estateOffsetX,
      TOUR_SHOTS[0].startLook[1] - 0.6,
      TOUR_SHOTS[0].startLook[2]
    );

    // ── Bright Daylight + Warm Interior Studio Lighting ──────────────────────
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xdbeafe, 1.35);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 2.0);
    sunLight.position.set(16, 22, 16);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 55;
    const d = 15;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const skyFill = new THREE.DirectionalLight(0xbae6fd, 0.75);
    skyFill.position.set(-14, 12, -10);
    scene.add(skyFill);

    // ── Root Estate Group ────────────────────────────────────────────────────
    const estate = new THREE.Group();
    estate.position.set(estateOffsetX, -0.6, 0);
    scene.add(estate);

    // Controllable Interior Room Lights (attached to estate so coordinates stay local!)
    const livingLight = new THREE.PointLight(0xffe4b5, 9, 10);
    livingLight.position.set(-2.2, 2.05, -0.9);
    estate.add(livingLight);

    const kitchenLight = new THREE.PointLight(0xfff1d0, 9, 9);
    kitchenLight.position.set(1.6, 2.05, -1.0);
    estate.add(kitchenLight);

    const bedroomLight = new THREE.PointLight(0xfde68a, 8, 9);
    bedroomLight.position.set(-1.6, 4.35, -1.1);
    estate.add(bedroomLight);

    const tvGlowLight = new THREE.PointLight(0x38bdf8, 3.5, 5.5);
    tvGlowLight.position.set(-2.3, 1.35, -2.5);
    estate.add(tvGlowLight);

    // ── Bright Architectural & Interior Materials ────────────────────────────
    const stuccoWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.04,
    });
    const warmCreamMat = new THREE.MeshStandardMaterial({
      color: 0xf5efe6,
      roughness: 0.52,
      metalness: 0.04,
    });
    const floorWoodMat = new THREE.MeshStandardMaterial({
      color: 0xc89a6a,
      roughness: 0.48,
      metalness: 0.08,
    });
    const marbleMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.18,
      metalness: 0.12,
    });
    const darkSlateMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.4,
      metalness: 0.35,
    });
    const champagneGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd0a353,
      roughness: 0.25,
      metalness: 0.82,
    });
    const warmTeakMat = new THREE.MeshStandardMaterial({
      color: 0xb4723c,
      roughness: 0.52,
      metalness: 0.08,
    });
    const sofaFabricMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.85,
    });
    const cushionAccentMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.78,
    });
    const kitchenCabinetMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.32,
      metalness: 0.25,
    });
    const steelApplianceMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.2,
      metalness: 0.85,
    });
    const bedSheetMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.85,
    });
    const bedThrowMat = new THREE.MeshStandardMaterial({
      color: 0xd0a353,
      roughness: 0.75,
    });
    const curtainMat = new THREE.MeshStandardMaterial({
      color: 0xf8f4ec,
      roughness: 0.82,
    });
    const brightLawnMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      roughness: 0.88,
    });
    const drivewayMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.72,
    });
    const poolWaterMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: new THREE.Color(0x0284c7),
      emissiveIntensity: 0.3,
      roughness: 0.1,
      transparent: true,
      opacity: 0.9,
    });
    const frontGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.08,
      metalness: 0.1,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    const warmLedMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    const cyanLedMat = new THREE.MeshBasicMaterial({ color: 0x0ea5e9 });
    const emeraldLedMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    const laserBeamMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.52,
    });
    const scanConeMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.085,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const solarPanelMat = new THREE.MeshStandardMaterial({
      color: 0x0f2d5e,
      metalness: 0.8,
      roughness: 0.18,
    });

    // Procedural Canvas Texture for the 4K Smart TV Screen!
    const tvCanvas = document.createElement("canvas");
    tvCanvas.width = 512;
    tvCanvas.height = 288;
    const tvCtx = tvCanvas.getContext("2d");
    const tvTexture = new THREE.CanvasTexture(tvCanvas);

    function drawTvScreen(t: number, active: boolean) {
      if (!tvCtx) return;
      if (!active) {
        tvCtx.fillStyle = "#0b1120";
        tvCtx.fillRect(0, 0, 512, 288);
        tvTexture.needsUpdate = true;
        return;
      }
      const grad = tvCtx.createLinearGradient(0, 0, 512, 288);
      grad.addColorStop(0, "#0c4a6e");
      grad.addColorStop(0.5, "#0284c7");
      grad.addColorStop(1, "#0f172a");
      tvCtx.fillStyle = grad;
      tvCtx.fillRect(0, 0, 512, 288);

      // Animated smart home dashboard / live CCTV 4-cam split on TV!
      tvCtx.strokeStyle = "rgba(56, 189, 248, 0.55)";
      tvCtx.lineWidth = 2;
      tvCtx.strokeRect(14, 14, 484, 260);
      tvCtx.beginPath();
      tvCtx.moveTo(256, 14);
      tvCtx.lineTo(256, 274);
      tvCtx.moveTo(14, 144);
      tvCtx.lineTo(498, 144);
      tvCtx.stroke();

      // Subtle animated bars / wave
      tvCtx.fillStyle = "rgba(255,255,255,0.9)";
      tvCtx.font = "bold 16px monospace";
      tvCtx.fillText("CAM 01 · GATE", 26, 40);
      tvCtx.fillText("CAM 02 · POOL", 270, 40);
      tvCtx.fillText("SMART HOME · 22°C", 26, 170);
      tvCtx.fillText("LIGHTS & CURTAINS", 270, 170);

      // Live pulsing dot
      const pulse = 0.5 + 0.5 * Math.sin(t * 5);
      tvCtx.fillStyle = `rgba(52, 211, 153, ${0.4 + pulse * 0.6})`;
      tvCtx.beginPath();
      tvCtx.arc(225, 34, 6, 0, Math.PI * 2);
      tvCtx.fill();

      // Animated audio/climate bars
      for (let i = 0; i < 8; i++) {
        const h = 16 + Math.abs(Math.sin(t * 2.5 + i * 0.7)) * 38;
        tvCtx.fillStyle = i % 2 === 0 ? "#38bdf8" : "#fbbf24";
        tvCtx.fillRect(34 + i * 24, 250 - h, 14, h);
      }

      tvTexture.needsUpdate = true;
    }
    drawTvScreen(0, true);

    const tvScreenMat = new THREE.MeshBasicMaterial({ map: tvTexture });

    // ── 1. Ground Grid, Estate Plinth, Lawn, Driveway & Infinity Pool ────────
    const groundGrid = new THREE.GridHelper(64, 48, 0x93c5fd, 0xe0f2fe);
    groundGrid.position.y = -0.14;
    const gMats = Array.isArray(groundGrid.material)
      ? groundGrid.material
      : [groundGrid.material];
    gMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.42;
    });
    scene.add(groundGrid);

    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(13.8, 0.28, 11.6),
      warmCreamMat
    );
    plinth.receiveShadow = true;
    estate.add(plinth);

    const lawn = new THREE.Mesh(
      new THREE.BoxGeometry(13.0, 0.08, 10.8),
      brightLawnMat
    );
    lawn.position.y = 0.16;
    lawn.receiveShadow = true;
    estate.add(lawn);

    const driveway = new THREE.Mesh(
      new THREE.BoxGeometry(4.1, 0.1, 6.4),
      drivewayMat
    );
    driveway.position.set(3.2, 0.17, 2.2);
    driveway.receiveShadow = true;
    estate.add(driveway);

    // Infinity Pool
    const poolDeck = new THREE.Mesh(
      new THREE.BoxGeometry(4.7, 0.12, 3.2),
      warmTeakMat
    );
    poolDeck.position.set(-3.3, 0.18, 2.85);
    poolDeck.receiveShadow = true;
    estate.add(poolDeck);

    const poolWater = new THREE.Mesh(
      new THREE.BoxGeometry(4.0, 0.14, 2.5),
      poolWaterMat
    );
    poolWater.position.set(-3.3, 0.19, 2.85);
    estate.add(poolWater);

    // Garden Pathway Stones & Bollards
    for (let i = 0; i < 4; i++) {
      const stone = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.08, 0.42),
        stuccoWhiteMat
      );
      stone.position.set(0.25, 0.18, 2.2 + i * 0.75);
      estate.add(stone);

      const bPost = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.06, 0.4, 10),
        darkSlateMat
      );
      bPost.position.set(-0.55, 0.36, 2.2 + i * 0.75);
      estate.add(bPost);

      const bLed = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.1, 10),
        warmLedMat
      );
      bLed.position.set(-0.55, 0.56, 2.2 + i * 0.75);
      estate.add(bLed);
    }

    // ── 2. OPEN-INTERIOR LUXURY VILLA ARCHITECTURE ───────────────────────────
    const villa = new THREE.Group();
    villa.position.set(0, 0.2, -1.4);
    estate.add(villa);

    // Ground Floor Interior Hardwood & Marble Floor Slab (W: 9.2, D: 4.4)
    const gfFloor = new THREE.Mesh(
      new THREE.BoxGeometry(9.2, 0.12, 4.4),
      floorWoodMat
    );
    gfFloor.position.set(0, 0.06, 0);
    gfFloor.receiveShadow = true;
    villa.add(gfFloor);

    // Kitchen Marble Floor Tile Section (right side)
    const kitchenFloor = new THREE.Mesh(
      new THREE.BoxGeometry(4.0, 0.13, 4.32),
      marbleMat
    );
    kitchenFloor.position.set(2.45, 0.065, 0);
    kitchenFloor.receiveShadow = true;
    villa.add(kitchenFloor);

    // Ground Floor Back Wall, Left Wall, Right Wall (Front is Panoramic Open Glass!)
    const gfBackWall = new THREE.Mesh(
      new THREE.BoxGeometry(9.2, 2.35, 0.22),
      warmCreamMat
    );
    gfBackWall.position.set(0, 1.24, -2.1);
    gfBackWall.receiveShadow = true;
    villa.add(gfBackWall);

    const gfLeftWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 2.35, 4.4),
      stuccoWhiteMat
    );
    gfLeftWall.position.set(-4.5, 1.24, 0);
    villa.add(gfLeftWall);

    const gfRightWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 2.35, 4.4),
      stuccoWhiteMat
    );
    gfRightWall.position.set(4.5, 1.24, 0);
    villa.add(gfRightWall);

    // Partial Interior Slatted Wood Divider between Living Room & Smart Kitchen
    for (let i = 0; i < 4; i++) {
      const slat = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 2.25, 0.14),
        warmTeakMat
      );
      slat.position.set(0.35, 1.2, -1.6 + i * 0.42);
      villa.add(slat);
    }

    // ── 2A. FURNISHED 3D SMART LIVING ROOM (LEFT SIDE: x = -4.2 to +0.2) ────
    const livingGroup = new THREE.Group();
    villa.add(livingGroup);

    // TV Feature Wall Accent Panel (Dark Marble with Warm Backlight)
    const tvWallPanel = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 1.9, 0.12),
      darkSlateMat
    );
    tvWallPanel.position.set(-2.3, 1.18, -1.94);
    livingGroup.add(tvWallPanel);

    // 4K Smart TV Bezel + Live Animated Screen
    const tvBezel = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 1.22, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.2, metalness: 0.8 })
    );
    tvBezel.position.set(-2.3, 1.32, -1.85);
    livingGroup.add(tvBezel);

    const tvScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.02, 1.12),
      tvScreenMat
    );
    tvScreen.position.set(-2.3, 1.32, -1.8);
    livingGroup.add(tvScreen);

    // Floating Smart TV Console & Soundbar + Floor Speakers
    const tvConsole = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.34, 0.48),
      warmTeakMat
    );
    tvConsole.position.set(-2.3, 0.34, -1.72);
    tvConsole.castShadow = true;
    livingGroup.add(tvConsole);

    const soundbar = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.09, 0.12),
      darkSlateMat
    );
    soundbar.position.set(-2.3, 0.56, -1.68);
    livingGroup.add(soundbar);

    [-3.95, -0.65].forEach((sx) => {
      const speaker = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 1.08, 0.26),
        darkSlateMat
      );
      speaker.position.set(sx, 0.66, -1.78);
      livingGroup.add(speaker);

      const speakerRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.065, 0.012, 8, 20),
        champagneGoldMat
      );
      speakerRing.position.set(sx, 0.85, -1.64);
      livingGroup.add(speakerRing);
    });

    // Wall-Mounted Smart Split AC Unit (above TV feature wall)
    const acBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.28, 0.24),
      stuccoWhiteMat
    );
    acBody.position.set(-2.3, 2.15, -1.86);
    livingGroup.add(acBody);

    const acDisplay = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.07, 0.02),
      cyanLedMat
    );
    acDisplay.position.set(-1.92, 2.15, -1.73);
    livingGroup.add(acDisplay);

    // Modern L-Shaped Luxury Sofa facing the Smart TV
    const sofaBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.7, 0.36, 0.92),
      sofaFabricMat
    );
    sofaBase.position.set(-2.25, 0.3, 0.45);
    sofaBase.castShadow = true;
    livingGroup.add(sofaBase);

    const sofaBack = new THREE.Mesh(
      new THREE.BoxGeometry(2.7, 0.52, 0.22),
      sofaFabricMat
    );
    sofaBack.position.set(-2.25, 0.62, 0.82);
    livingGroup.add(sofaBack);

    const sofaChaise = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 0.36, 1.55),
      sofaFabricMat
    );
    sofaChaise.position.set(-3.16, 0.3, -0.15);
    livingGroup.add(sofaChaise);

    // Accent Throw Pillows
    [-2.8, -2.0, -1.35].forEach((px) => {
      const pillow = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.28, 0.14),
        cushionAccentMat
      );
      pillow.position.set(px, 0.62, 0.62);
      pillow.rotation.x = -0.2;
      livingGroup.add(pillow);
    });

    // Designer Coffee Table + Smart Home Touch Control Tablet & Voice Hub
    const coffeeTable = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.08, 0.72),
      marbleMat
    );
    coffeeTable.position.set(-2.0, 0.42, -0.55);
    coffeeTable.castShadow = true;
    livingGroup.add(coffeeTable);

    const coffeeTableLegs = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.34, 0.5),
      champagneGoldMat
    );
    coffeeTableLegs.position.set(-2.0, 0.22, -0.55);
    livingGroup.add(coffeeTableLegs);

    // Smart Voice Assistant Speaker + Glowing Cyan Ring on Coffee Table
    const voiceHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.12, 0.14, 18),
      darkSlateMat
    );
    voiceHub.position.set(-1.68, 0.53, -0.55);
    livingGroup.add(voiceHub);

    const voiceRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.105, 0.015, 8, 24),
      cyanLedMat
    );
    voiceRing.rotation.x = Math.PI / 2;
    voiceRing.position.set(-1.68, 0.6, -0.55);
    livingGroup.add(voiceRing);

    // Ceiling Smart Recessed Downlights + Warm Chandelier Ring
    const chandelierRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.035, 12, 36),
      warmLedMat
    );
    chandelierRing.rotation.x = Math.PI / 2;
    chandelierRing.position.set(-2.15, 2.26, -0.55);
    livingGroup.add(chandelierRing);

    // ── 2B. FURNISHED 3D SMART KITCHEN (RIGHT SIDE: x = +0.55 to +4.35) ─────
    const kitchenGroup = new THREE.Group();
    villa.add(kitchenGroup);

    // Lower Modular Counter & Cabinets along Back Wall
    const lowerCab = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 0.86, 0.68),
      kitchenCabinetMat
    );
    lowerCab.position.set(1.9, 0.55, -1.65);
    lowerCab.castShadow = true;
    kitchenGroup.add(lowerCab);

    const counterTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.72, 0.07, 0.74),
      marbleMat
    );
    counterTop.position.set(1.9, 1.0, -1.65);
    kitchenGroup.add(counterTop);

    // Smart Induction Cooktop (glowing subtle burner rings)
    const cooktop = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.03, 0.52),
      darkSlateMat
    );
    cooktop.position.set(1.75, 1.04, -1.65);
    kitchenGroup.add(cooktop);

    [-0.2, 0.2].forEach((bx) => {
      const burner = new THREE.Mesh(
        new THREE.TorusGeometry(0.11, 0.015, 8, 20),
        cyanLedMat
      );
      burner.rotation.x = Math.PI / 2;
      burner.position.set(1.75 + bx, 1.06, -1.65);
      kitchenGroup.add(burner);
    });

    // Sleek Smart Chimney Hood above Cooktop
    const chimneyBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.14, 0.52),
      steelApplianceMat
    );
    chimneyBase.position.set(1.75, 1.72, -1.7);
    kitchenGroup.add(chimneyBase);

    const chimneyFlue = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.65, 0.28),
      steelApplianceMat
    );
    chimneyFlue.position.set(1.75, 2.08, -1.8);
    kitchenGroup.add(chimneyFlue);

    // Upper Modular Kitchen Cabinets + Under-Cabinet Smart LED Strip
    const upperCab = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.62, 0.4),
      stuccoWhiteMat
    );
    upperCab.position.set(2.9, 1.88, -1.78);
    kitchenGroup.add(upperCab);

    const underCabLed = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 0.035, 0.04),
      warmLedMat
    );
    underCabLed.position.set(1.9, 1.54, -1.94);
    kitchenGroup.add(underCabLed);

    // Smart Double-Door Stainless Refrigerator with Glowing Touch Screen!
    const fridgeBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 1.92, 0.78),
      steelApplianceMat
    );
    fridgeBody.position.set(3.82, 1.08, -1.6);
    fridgeBody.castShadow = true;
    kitchenGroup.add(fridgeBody);

    const fridgeScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.44, 0.03),
      cyanLedMat
    );
    fridgeScreen.position.set(3.98, 1.42, -1.2);
    kitchenGroup.add(fridgeScreen);

    // Center Marble Kitchen Island + 3 Designer Gold Bar Stools
    const islandBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.25, 0.88, 0.88),
      kitchenCabinetMat
    );
    islandBase.position.set(2.2, 0.56, -0.05);
    islandBase.castShadow = true;
    kitchenGroup.add(islandBase);

    const islandTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.42, 0.08, 1.04),
      marbleMat
    );
    islandTop.position.set(2.2, 1.02, -0.05);
    kitchenGroup.add(islandTop);

    [1.45, 2.2, 2.95].forEach((sx) => {
      const stoolStem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.62, 10),
        champagneGoldMat
      );
      stoolStem.position.set(sx, 0.42, 0.65);
      kitchenGroup.add(stoolStem);

      const stoolSeat = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.18, 0.07, 16),
        sofaFabricMat
      );
      stoolSeat.position.set(sx, 0.74, 0.65);
      kitchenGroup.add(stoolSeat);
    });

    // 3 Warm Gold Smart Pendant Lights hanging over Kitchen Island
    [1.55, 2.2, 2.85].forEach((px) => {
      const cord = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.01, 0.62, 6),
        darkSlateMat
      );
      cord.position.set(px, 2.08, -0.05);
      kitchenGroup.add(cord);

      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 14, 14),
        warmLedMat
      );
      bulb.position.set(px, 1.74, -0.05);
      kitchenGroup.add(bulb);
    });

    // Smart Kitchen Ceiling Gas-Leak & Smoke Safety Sensor (emerald pulsing ring)
    const gasSensor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.07, 16),
      stuccoWhiteMat
    );
    gasSensor.position.set(2.2, 2.34, -0.8);
    kitchenGroup.add(gasSensor);

    const gasSensorLed = new THREE.Mesh(
      new THREE.TorusGeometry(0.1, 0.016, 8, 20),
      emeraldLedMat
    );
    gasSensorLed.rotation.x = Math.PI / 2;
    gasSensorLed.position.set(2.2, 2.3, -0.8);
    kitchenGroup.add(gasSensorLed);

    // Smart Touch Switch Panel on Interior Kitchen Wall
    const touchSwitch = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.28, 0.2),
      darkSlateMat
    );
    touchSwitch.position.set(4.38, 1.32, 0.6);
    kitchenGroup.add(touchSwitch);

    const touchSwitchGlow = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.12, 0.1),
      cyanLedMat
    );
    touchSwitchGlow.position.set(4.36, 1.32, 0.6);
    kitchenGroup.add(touchSwitchGlow);

    // Ground Floor Motorized Curtains & Front Panoramic Glass Wall (fades when camera enters!)
    const gfCurtainLeft = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 2.18, 0.07),
      curtainMat
    );
    gfCurtainLeft.position.set(-3.3, 1.22, 2.02);
    villa.add(gfCurtainLeft);

    const gfCurtainRight = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 2.18, 0.07),
      curtainMat
    );
    gfCurtainRight.position.set(-1.15, 1.22, 2.02);
    villa.add(gfCurtainRight);

    const gfFrontGlass = new THREE.Mesh(
      new THREE.BoxGeometry(8.9, 2.24, 0.05),
      frontGlassMat
    );
    gfFrontGlass.position.set(0, 1.24, 2.18);
    villa.add(gfFrontGlass);

    // Architectural Columns & Floor-2 Cantilevered Slab
    [-4.45, 0.1, 4.45].forEach((px) => {
      const col = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 2.35, 0.24),
        stuccoWhiteMat
      );
      col.position.set(px, 1.24, 2.25);
      villa.add(col);
    });

    const floor2Slab = new THREE.Mesh(
      new THREE.BoxGeometry(10.0, 0.24, 5.4),
      stuccoWhiteMat
    );
    floor2Slab.position.set(0, 2.52, 0.2);
    floor2Slab.castShadow = true;
    floor2Slab.receiveShadow = true;
    villa.add(floor2Slab);

    const floor2GoldTrim = new THREE.Mesh(
      new THREE.BoxGeometry(10.04, 0.06, 5.44),
      champagneGoldMat
    );
    floor2GoldTrim.position.set(0, 2.64, 0.2);
    villa.add(floor2GoldTrim);

    // ── 2C. UPPER MASTER SUITE (FURNISHED SMART BEDROOM + CURTAINS + AC) ────
    const ufFloor = new THREE.Mesh(
      new THREE.BoxGeometry(5.8, 0.1, 4.4),
      floorWoodMat
    );
    ufFloor.position.set(-1.55, 2.68, -0.05);
    villa.add(ufFloor);

    const ufBackWall = new THREE.Mesh(
      new THREE.BoxGeometry(5.8, 2.1, 0.22),
      warmCreamMat
    );
    ufBackWall.position.set(-1.55, 3.75, -2.12);
    villa.add(ufBackWall);

    const ufLeftWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 2.1, 4.4),
      stuccoWhiteMat
    );
    ufLeftWall.position.set(-4.35, 3.75, -0.05);
    villa.add(ufLeftWall);

    const ufRightWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 2.1, 4.4),
      stuccoWhiteMat
    );
    ufRightWall.position.set(1.25, 3.75, -0.05);
    villa.add(ufRightWall);

    // King Platform Smart Bed + Backlit Headboard + Nightstand Lamps
    const headboard = new THREE.Mesh(
      new THREE.BoxGeometry(2.55, 1.15, 0.14),
      warmTeakMat
    );
    headboard.position.set(-1.55, 3.3, -1.94);
    villa.add(headboard);

    const headboardGlow = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 0.06, 0.06),
      warmLedMat
    );
    headboardGlow.position.set(-1.55, 3.9, -1.98);
    villa.add(headboardGlow);

    const mattress = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 0.42, 2.05),
      bedSheetMat
    );
    mattress.position.set(-1.55, 2.94, -0.95);
    villa.add(mattress);

    const bedBlanket = new THREE.Mesh(
      new THREE.BoxGeometry(2.08, 0.44, 0.95),
      bedThrowMat
    );
    bedBlanket.position.set(-1.55, 2.95, -0.42);
    villa.add(bedBlanket);

    [-2.95, -0.15].forEach((nx) => {
      const stand = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.42, 0.45),
        warmTeakMat
      );
      stand.position.set(nx, 2.94, -1.7);
      villa.add(stand);

      const lamp = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.14, 0.26, 12),
        warmLedMat
      );
      lamp.position.set(nx, 3.28, -1.7);
      villa.add(lamp);
    });

    // Upper Motorized Curtains + Panoramic Glass
    const ufCurtainLeft = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 2.0, 0.07),
      curtainMat
    );
    ufCurtainLeft.position.set(-2.9, 3.72, 1.92);
    villa.add(ufCurtainLeft);

    const ufCurtainRight = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 2.0, 0.07),
      curtainMat
    );
    ufCurtainRight.position.set(-0.2, 3.72, 1.92);
    villa.add(ufCurtainRight);

    const ufFrontGlass = new THREE.Mesh(
      new THREE.BoxGeometry(5.45, 2.04, 0.05),
      frontGlassMat
    );
    ufFrontGlass.position.set(-1.55, 3.74, 2.1);
    villa.add(ufFrontGlass);

    // Upper Right Terrace Lounge + Louvers + Glass Balcony Rail
    const ufRightBox = new THREE.Mesh(
      new THREE.BoxGeometry(3.3, 2.08, 3.5),
      warmCreamMat
    );
    ufRightBox.position.set(3.0, 3.75, -0.4);
    ufRightBox.castShadow = true;
    villa.add(ufRightBox);

    for (let i = 0; i < 6; i++) {
      const louver = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 2.0, 0.18),
        warmTeakMat
      );
      louver.position.set(1.65 + i * 0.46, 3.75, 1.44);
      villa.add(louver);
    }

    const balconyRailGlass = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.72, 0.05),
      frontGlassMat
    );
    balconyRailGlass.position.set(3.1, 3.04, 2.72);
    villa.add(balconyRailGlass);

    const balconyGoldRail = new THREE.Mesh(
      new THREE.BoxGeometry(3.44, 0.05, 0.08),
      champagneGoldMat
    );
    balconyGoldRail.position.set(3.1, 3.4, 2.72);
    villa.add(balconyGoldRail);

    // Roof Slab + Gold Trim + Rooftop Solar Panels & Smart HVAC
    const roofSlab = new THREE.Mesh(
      new THREE.BoxGeometry(10.5, 0.24, 5.6),
      stuccoWhiteMat
    );
    roofSlab.position.set(0.15, 4.88, 0.15);
    roofSlab.castShadow = true;
    villa.add(roofSlab);

    const roofGold = new THREE.Mesh(
      new THREE.BoxGeometry(10.54, 0.06, 5.64),
      champagneGoldMat
    );
    roofGold.position.set(0.15, 5.01, 0.15);
    villa.add(roofGold);

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        const panel = new THREE.Mesh(
          new THREE.BoxGeometry(1.12, 0.05, 0.82),
          solarPanelMat
        );
        panel.position.set(-3.1 + c * 1.28, 5.2, -0.8 + r * 1.1);
        panel.rotation.x = 0.22;
        villa.add(panel);
      }
    }

    const hvac = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.62, 0.66),
      stuccoWhiteMat
    );
    hvac.position.set(3.3, 5.32, -0.5);
    villa.add(hvac);

    // Landscape Trees
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.78 });
    [
      [-5.6, 0.2, -3.7],
      [-5.6, 0.2, 0.3],
      [-5.5, 0.2, 4.1],
      [5.6, 0.2, -3.5],
      [5.6, 0.2, 0.6],
    ].forEach(([tx, ty, tz], i) => {
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.1, 0.9, 8),
        warmTeakMat
      );
      trunk.position.set(tx, ty + 0.45, tz);
      estate.add(trunk);

      const crown = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.55 + (i % 2) * 0.13, 1),
        foliageMat
      );
      crown.position.set(tx, ty + 1.28, tz);
      crown.castShadow = true;
      estate.add(crown);
    });

    // ── 3. Compound Perimeter Wall, Automated Sliding Gate & IR Lasers ───────
    const wallH = 1.02;
    const wallT = 0.2;
    const halfW = 6.7;
    const halfD = 5.55;

    const addWall = (w: number, dLen: number, x: number, z: number) => {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, wallH, dLen),
        stuccoWhiteMat
      );
      mesh.position.set(x, wallH / 2 + 0.14, z);
      mesh.castShadow = true;
      estate.add(mesh);
    };
    addWall(halfW * 2, wallT, 0, -halfD);
    addWall(wallT, halfD * 2, -halfW, 0);
    addWall(wallT, halfD * 2, halfW, 0);
    addWall(8.0, wallT, -2.7, halfD);
    addWall(1.55, wallT, 5.92, halfD);

    // Gate Pillars + Video Intercom Beacon
    [1.35, 5.15].forEach((gx) => {
      const p = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 1.56, 0.46),
        warmCreamMat
      );
      p.position.set(gx, 0.9, halfD);
      p.castShadow = true;
      estate.add(p);

      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.08, 0.5),
        champagneGoldMat
      );
      cap.position.set(gx, 1.7, halfD);
      estate.add(cap);
    });

    const gateIntercom = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.3, 0.08),
      cyanLedMat
    );
    gateIntercom.position.set(1.35, 1.15, halfD + 0.25);
    estate.add(gateIntercom);

    // Motorized Automated Sliding Gate
    const slidingGate = new THREE.Group();
    const gateClosedX = 3.25;
    const gateOpenX = -0.25;
    slidingGate.position.set(gateClosedX, 0.8, halfD - 0.18);
    estate.add(slidingGate);

    const gTop = new THREE.Mesh(
      new THREE.BoxGeometry(3.68, 0.1, 0.1),
      darkSlateMat
    );
    gTop.position.y = 0.52;
    slidingGate.add(gTop);

    const gBot = new THREE.Mesh(
      new THREE.BoxGeometry(3.68, 0.1, 0.1),
      darkSlateMat
    );
    gBot.position.y = -0.52;
    slidingGate.add(gBot);

    for (let i = -8; i <= 8; i++) {
      const slat = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 1.02, 0.05),
        i % 3 === 0 ? champagneGoldMat : warmTeakMat
      );
      slat.position.x = i * 0.21;
      slidingGate.add(slat);
    }

    // Photocell Driveway Laser Beam + Perimeter IR Lasers
    const photoBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 3.65, 8),
      laserBeamMat
    );
    photoBeam.rotation.z = Math.PI / 2;
    photoBeam.position.set(3.25, 0.5, halfD + 0.08);
    estate.add(photoBeam);

    [1.36, 1.56].forEach((lh) => {
      const bL = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, halfW * 2, 6), laserBeamMat);
      bL.rotation.z = Math.PI / 2;
      bL.position.set(0, lh, -halfD);
      estate.add(bL);

      const lL = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, halfD * 2, 6), laserBeamMat);
      lL.rotation.x = Math.PI / 2;
      lL.position.set(-halfW, lh, 0);
      estate.add(lL);

      const rL = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, halfD * 2, 6), laserBeamMat);
      rL.rotation.x = Math.PI / 2;
      rL.position.set(halfW, lh, 0);
      estate.add(rL);

      const fL = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 8.0, 6), laserBeamMat);
      fL.rotation.z = Math.PI / 2;
      fL.position.set(-2.7, lh, halfD);
      estate.add(fL);
    });

    // ── 4. 4x Mounted 3D CCTV Cameras with Refined Translucent FOV Cones ────
    const mountedCameras: {
      head: THREE.Group;
      baseYaw: number;
      amp: number;
      speed: number;
      phase: number;
    }[] = [];

    function addCctv(
      pos: [number, number, number],
      baseYaw: number,
      pitch: number,
      amp: number,
      speed: number,
      phase: number,
      coneLen = 3.8
    ) {
      const mount = new THREE.Group();
      mount.position.set(...pos);
      estate.add(mount);

      const head = new THREE.Group();
      mount.add(head);

      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.14, 0.36, 16),
        stuccoWhiteMat
      );
      body.rotation.x = Math.PI / 2;
      head.add(body);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.1, 0.018, 8, 20),
        cyanLedMat
      );
      ring.position.z = 0.18;
      head.add(ring);

      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(coneLen * 0.32, coneLen, 20, 1, true),
        scanConeMat
      );
      cone.rotation.x = -Math.PI / 2;
      cone.position.z = coneLen / 2 + 0.18;
      head.add(cone);

      head.rotation.order = "YXZ";
      head.rotation.y = baseYaw;
      head.rotation.x = pitch;
      mountedCameras.push({ head, baseYaw, amp, speed, phase });
    }

    addCctv([5.0, 4.7, 1.5], 0.35, 0.44, 0.5, 0.75, 0, 4.2);
    addCctv([-4.8, 4.7, 1.5], -0.45, 0.44, 0.45, 0.65, 1.8, 4.0);
    addCctv([0.2, 2.55, 1.2], 0.06, 0.36, 0.32, 0.8, 3.0, 3.4);
    addCctv([1.35, 1.76, halfD + 0.12], 0.25, 0.25, 0.48, 0.7, 4.2, 3.4);

    // ── Drag to Orbit Interaction ────────────────────────────────────────────
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      userDraggingRef.current = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!userDraggingRef.current) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      userYawRef.current -= dx * 0.0055;
      userPitchRef.current = THREE.MathUtils.clamp(
        userPitchRef.current + dy * 0.0035,
        -0.25,
        0.38
      );
    };
    const onPointerUp = () => {
      userDraggingRef.current = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      estate.position.x = w >= 1024 ? 1.55 : 0;
    };
    window.addEventListener("resize", onResize);

    // ── Cinematic Pan-Shot & Live Automation Animation Loop ──────────────────
    const clock = new THREE.Clock();
    let rafId = 0;
    let lastTvDraw = 0;
    let curtainFactor = curtainsOpenRef.current ? 1 : 0;

    const desiredPos = new THREE.Vector3();
    const desiredLook = new THREE.Vector3();

    const animate = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      const stageIdx = TOUR_SHOTS.findIndex((s) => s.id === activeStageRef.current);
      const shot = TOUR_SHOTS[stageIdx >= 0 ? stageIdx : 0];

      // Advance cinematic pan-shot timer
      if (!prefersReduced && !userDraggingRef.current) {
        stageTimerRef.current += dt;
        if (autoTourRef.current && stageTimerRef.current >= shot.duration) {
          stageTimerRef.current = 0;
          const nextShot = TOUR_SHOTS[(stageIdx + 1) % TOUR_SHOTS.length];
          activeStageRef.current = nextShot.id;
          onStageChangeRef.current(nextShot.id);
        }
      }

      // Smooth sine-eased progress along current pan shot (0 -> 1)
      const rawProgress = Math.min(stageTimerRef.current / shot.duration, 1);
      const panProgress = autoTourRef.current
        ? 0.5 - 0.5 * Math.cos(rawProgress * Math.PI)
        : 0.5 + 0.35 * Math.sin(t * 0.4);

      const ex = estate.position.x;
      const ey = estate.position.y;

      desiredPos.set(
        THREE.MathUtils.lerp(shot.startPos[0], shot.endPos[0], panProgress) + ex,
        THREE.MathUtils.lerp(shot.startPos[1], shot.endPos[1], panProgress) + ey,
        THREE.MathUtils.lerp(shot.startPos[2], shot.endPos[2], panProgress)
      );
      desiredLook.set(
        THREE.MathUtils.lerp(shot.startLook[0], shot.endLook[0], panProgress) + ex,
        THREE.MathUtils.lerp(shot.startLook[1], shot.endLook[1], panProgress) + ey,
        THREE.MathUtils.lerp(shot.startLook[2], shot.endLook[2], panProgress)
      );

      // Apply user drag orbit offset around lookAt target
      if (Math.abs(userYawRef.current) > 0.001 || Math.abs(userPitchRef.current) > 0.001) {
        const offset = desiredPos.clone().sub(desiredLook);
        offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), userYawRef.current);
        offset.y = THREE.MathUtils.clamp(offset.y + userPitchRef.current * 5, 0.8, 12);
        desiredPos.copy(desiredLook).add(offset);
      }

      camera.position.lerp(desiredPos, 0.055);
      currentLookAt.lerp(desiredLook, 0.065);
      camera.lookAt(currentLookAt);

      // Fade front glass cleanly when panning inside rooms so interior furniture is crystal clear!
      const isInsideShot =
        shot.id === "living" || shot.id === "kitchen" || shot.id === "bedroom";
      const targetGlassOpacity = isInsideShot ? 0.04 : 0.22;
      frontGlassMat.opacity += (targetGlassOpacity - frontGlassMat.opacity) * 0.08;

      // Subtle fade on CCTV cones when inside so interior rooms stay crystal crisp
      const targetConeOpacity = isInsideShot ? 0.015 : 0.085;
      scanConeMat.opacity += (targetConeOpacity - scanConeMat.opacity) * 0.08;

      // Auto-open gate when viewing the Gate shot in auto-tour, or respect manual toggle
      const shouldGateOpen =
        gateOpenRef.current || (autoTourRef.current && shot.id === "gate");
      const targetGateX = shouldGateOpen ? gateOpenX : gateClosedX;
      slidingGate.position.x += (targetGateX - slidingGate.position.x) * 0.065;

      // Smooth Motorized Smart Curtains (both Living Room & Master Suite!)
      const desiredCurtain = curtainsOpenRef.current ? 1 : 0;
      curtainFactor += (desiredCurtain - curtainFactor) * 0.065;
      const cScale = 1 - curtainFactor * 0.84;

      gfCurtainLeft.scale.x = cScale;
      gfCurtainLeft.position.x = -4.38 + (2.15 * cScale) / 2;
      gfCurtainRight.scale.x = cScale;
      gfCurtainRight.position.x = -0.08 - (2.15 * cScale) / 2;

      ufCurtainLeft.scale.x = cScale;
      ufCurtainLeft.position.x = -4.2 + (2.6 * cScale) / 2;
      ufCurtainRight.scale.x = cScale;
      ufCurtainRight.position.x = 1.1 - (2.6 * cScale) / 2;

      // Smart Lights (Living, Kitchen Pendants, Bedroom, Garden Bollards)
      const lightTarget = lightsOnRef.current ? 1 : 0;
      livingLight.intensity += (lightTarget * 9.5 - livingLight.intensity) * 0.08;
      kitchenLight.intensity += (lightTarget * 9.5 - kitchenLight.intensity) * 0.08;
      bedroomLight.intensity += (lightTarget * 8.5 - bedroomLight.intensity) * 0.08;
      warmLedMat.color.setHex(lightsOnRef.current ? 0xfbbf24 : 0x94a3b8);

      // Smart TV live animated canvas (throttled ~12fps for smooth performance)
      tvGlowLight.intensity += ((tvOnRef.current ? 3.5 : 0) - tvGlowLight.intensity) * 0.1;
      if (t - lastTvDraw > 0.08) {
        drawTvScreen(t, tvOnRef.current);
        lastTvDraw = t;
      }

      if (!prefersReduced) {
        mountedCameras.forEach((cam) => {
          cam.head.rotation.y =
            cam.baseYaw + Math.sin(t * cam.speed + cam.phase) * cam.amp;
        });
        poolWaterMat.emissiveIntensity = 0.28 + Math.sin(t * 2.0) * 0.07;
      }

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      tvTexture.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) {
            mat.forEach((m) => m.dispose());
          } else {
            mat?.dispose();
          }
        }
      });

      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-amber-50 flex items-center justify-center">
        <img
          src="/images/sol_luxury_villa.jpg"
          alt="Smart Villa 3D Showcase"
          className="w-full h-full object-cover opacity-50"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D Smart Luxury Villa Exterior and Interior Pan Tour"
      className="absolute inset-0 w-full h-full"
    />
  );
}
