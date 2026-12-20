"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function SecurityHeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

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
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040711, 0.055);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 8.2);

    // ── Studio Cybernetic Lighting ───────────────────────────────────────────
    const ambient = new THREE.AmbientLight(0x1e293b, 1.4);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe0f7ff, 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x00e5ff, 12, 22);
    cyanRim.position.set(-4.5, 2.5, 3.5);
    scene.add(cyanRim);

    const blueFill = new THREE.PointLight(0x2563eb, 9, 20);
    blueFill.position.set(5, -2, 2);
    scene.add(blueFill);

    const lensGlowLight = new THREE.PointLight(0x22d3ee, 4, 8);
    lensGlowLight.position.set(0, 0, 2.5);
    scene.add(lensGlowLight);

    // ── Root Group for 3D PTZ / Dome CCTV Camera ────────────────────────────
    const cctvRoot = new THREE.Group();
    const isDesktop = width >= 1024;
    cctvRoot.position.set(isDesktop ? 2.35 : 0, isDesktop ? 0.15 : -0.35, 0);
    const baseScale = isDesktop ? 1.05 : 0.78;
    cctvRoot.scale.setScalar(baseScale);
    scene.add(cctvRoot);

    // Materials
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.85,
      roughness: 0.28,
    });
    const gunmetalMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.9,
      roughness: 0.22,
    });
    const chromeTrimMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.95,
      roughness: 0.14,
    });
    const cyanEmissiveMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
    });
    const cyanSoftEmissiveMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.7,
    });
    const smokedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x061020,
      metalness: 0.1,
      roughness: 0.08,
      transparent: true,
      opacity: 0.42,
      reflectivity: 1,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
    });
    const lensGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x020617,
      metalness: 0.3,
      roughness: 0.04,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      emissive: new THREE.Color(0x083344),
      emissiveIntensity: 0.7,
    });

    // 1. Upper Ceiling Mount & Shroud Collar
    const mountPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.55, 1.72, 0.22, 48),
      darkMetalMat
    );
    mountPlate.position.y = 1.42;
    cctvRoot.add(mountPlate);

    const mountCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.42, 1.56, 0.48, 48),
      gunmetalMat
    );
    mountCollar.position.y = 1.08;
    cctvRoot.add(mountCollar);

    // Metallic bevel ring + glowing cyan status seam
    const upperBevel = new THREE.Mesh(
      new THREE.TorusGeometry(1.52, 0.035, 16, 64),
      chromeTrimMat
    );
    upperBevel.rotation.x = Math.PI / 2;
    upperBevel.position.y = 0.85;
    cctvRoot.add(upperBevel);

    const statusSeamRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.49, 0.02, 12, 64),
      cyanEmissiveMat
    );
    statusSeamRing.rotation.x = Math.PI / 2;
    statusSeamRing.position.y = 0.79;
    cctvRoot.add(statusSeamRing);

    // Lower housing rim
    const housingBody = new THREE.Mesh(
      new THREE.CylinderGeometry(1.48, 1.38, 0.56, 48),
      darkMetalMat
    );
    housingBody.position.y = 0.52;
    cctvRoot.add(housingBody);

    // Precision armored fin ribs around the collar
    const finGeo = new THREE.BoxGeometry(0.06, 0.36, 0.14);
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const fin = new THREE.Mesh(finGeo, chromeTrimMat);
      fin.position.set(Math.cos(angle) * 1.46, 0.52, Math.sin(angle) * 1.46);
      fin.rotation.y = -angle;
      cctvRoot.add(fin);
    }

    // 2. Articulated Inner PTZ Gimbal + Optical Lens Assembly (tracks mouse!)
    const gimbalPivot = new THREE.Group();
    gimbalPivot.position.y = 0.05;
    cctvRoot.add(gimbalPivot);

    // Inner matte black gimbal sphere
    const innerCore = new THREE.Mesh(
      new THREE.SphereGeometry(1.06, 40, 32),
      darkMetalMat
    );
    gimbalPivot.add(innerCore);

    // Lens barrel facing +Z
    const lensAssembly = new THREE.Group();
    lensAssembly.position.z = 0.72;
    gimbalPivot.add(lensAssembly);

    const outerBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.64, 0.55, 40),
      gunmetalMat
    );
    outerBarrel.rotation.x = Math.PI / 2;
    lensAssembly.add(outerBarrel);

    const innerBezel = new THREE.Mesh(
      new THREE.TorusGeometry(0.51, 0.032, 16, 48),
      chromeTrimMat
    );
    innerBezel.position.z = 0.27;
    lensAssembly.add(innerBezel);

    // Glowing electric cyan optical tracking ring
    const opticRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.41, 0.018, 12, 48),
      cyanEmissiveMat
    );
    opticRing.position.z = 0.29;
    lensAssembly.add(opticRing);

    // 12 IR / Night-Vision micro-LEDs around the lens
    const ledGeo = new THREE.SphereGeometry(0.025, 10, 10);
    const ledMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const led = new THREE.Mesh(ledGeo, ledMat);
      led.position.set(Math.cos(a) * 0.46, Math.sin(a) * 0.46, 0.28);
      lensAssembly.add(led);
    }

    // Recessed sapphire optical lens glass
    const lensGlass = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.42),
      lensGlassMat
    );
    lensGlass.rotation.x = Math.PI / 2;
    lensGlass.position.z = 0.14;
    lensAssembly.add(lensGlass);

    // Inner aperture iris glint
    const apertureCore = new THREE.Mesh(
      new THREE.CircleGeometry(0.14, 24),
      new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.55,
      })
    );
    apertureCore.position.z = 0.34;
    lensAssembly.add(apertureCore);

    // Subtle volumetric scan cone projecting from lens
    const scanConeGeo = new THREE.ConeGeometry(1.15, 2.8, 32, 1, true);
    const scanConeMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.055,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const scanCone = new THREE.Mesh(scanConeGeo, scanConeMat);
    scanCone.rotation.x = -Math.PI / 2;
    scanCone.position.z = 1.72;
    lensAssembly.add(scanCone);

    // 3. Smoked Translucent Glass Dome Shell
    const domeGeo = new THREE.SphereGeometry(
      1.34,
      48,
      32,
      0,
      Math.PI * 2,
      Math.PI * 0.5,
      Math.PI * 0.5
    );
    const domeMesh = new THREE.Mesh(domeGeo, smokedGlassMat);
    domeMesh.position.y = 0.24;
    cctvRoot.add(domeMesh);

    // 4. Orbital Holographic Radar Rings Around Camera
    const radarGroup = new THREE.Group();
    radarGroup.position.copy(cctvRoot.position);
    radarGroup.scale.setScalar(baseScale);
    scene.add(radarGroup);

    const outerRadarRing = new THREE.Mesh(
      new THREE.RingGeometry(2.15, 2.18, 80),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.38,
        side: THREE.DoubleSide,
      })
    );
    outerRadarRing.rotation.x = Math.PI / 2.25;
    radarGroup.add(outerRadarRing);

    const midRadarRing = new THREE.Mesh(
      new THREE.RingGeometry(2.65, 2.675, 80),
      new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
      })
    );
    midRadarRing.rotation.x = Math.PI / 2.1;
    midRadarRing.rotation.y = 0.25;
    radarGroup.add(midRadarRing);

    // Sweeping radar arc sector
    const sweepArc = new THREE.Mesh(
      new THREE.RingGeometry(1.72, 2.65, 48, 1, 0, Math.PI * 0.42),
      new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sweepArc.rotation.x = -Math.PI / 2.25;
    radarGroup.add(sweepArc);

    // Pulsing expanding sonar ring
    const pulseRingMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    const pulseRing = new THREE.Mesh(
      new THREE.RingGeometry(1.6, 1.64, 64),
      pulseRingMat
    );
    pulseRing.rotation.x = Math.PI / 2.25;
    radarGroup.add(pulseRing);

    // ── Cyber Grid Floor ─────────────────────────────────────────────────────
    const gridHelper = new THREE.GridHelper(36, 36, 0x0ea5e9, 0x0f2544);
    gridHelper.position.set(0, -2.85, -3);
    const gridMaterials = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    gridMaterials.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.28;
    });
    scene.add(gridHelper);

    // ── Floating Cyber Particles ─────────────────────────────────────────────
    const particleCount = isDesktop ? 260 : 130;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cCyan = new THREE.Color(0x22d3ee);
    const cBlue = new THREE.Color(0x3b82f6);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;

      const c = Math.random() > 0.4 ? cCyan : cBlue;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ── Mouse Tracking & Smooth Animation Loop ──────────────────────────────
    const mouse = { x: 0, y: 0, active: false };
    const currentLook = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.x = THREE.MathUtils.clamp(nx, -1, 1);
      mouse.y = THREE.MathUtils.clamp(ny, -1, 1);
      mouse.active = true;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const desktop = w >= 1024;
      cctvRoot.position.set(desktop ? 2.35 : 0, desktop ? 0.15 : -0.35, 0);
      radarGroup.position.copy(cctvRoot.position);
      const s = desktop ? 1.05 : 0.78;
      cctvRoot.scale.setScalar(s);
      radarGroup.scale.setScalar(s);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();

      if (!prefersReduced) {
        // Gentle float of CCTV unit
        const baseY = (container.clientWidth || window.innerWidth) >= 1024 ? 0.15 : -0.35;
        cctvRoot.position.y = baseY + Math.sin(t * 1.1) * 0.11;
        radarGroup.position.y = cctvRoot.position.y;

        // Autonomous sweep + smooth mouse tracking for lens turret
        const targetYaw = mouse.active
          ? THREE.MathUtils.clamp(mouse.x * 0.72 - 0.12, -0.75, 0.75)
          : Math.sin(t * 0.65) * 0.48;
        const targetPitch = mouse.active
          ? THREE.MathUtils.clamp(-mouse.y * 0.36 + 0.12, -0.35, 0.45)
          : 0.14 + Math.sin(t * 0.45) * 0.12;

        currentLook.x += (targetYaw - currentLook.x) * 0.06;
        currentLook.y += (targetPitch - currentLook.y) * 0.06;

        gimbalPivot.rotation.y = currentLook.x;
        gimbalPivot.rotation.x = currentLook.y;

        // Radar scanning sweep & sonar pulse
        sweepArc.rotation.z = -t * 1.15;
        outerRadarRing.rotation.z = t * 0.2;
        midRadarRing.rotation.z = -t * 0.32;

        const pulseProgress = (t * 0.42) % 1;
        const pulseScale = 1 + pulseProgress * 0.95;
        pulseRing.scale.setScalar(pulseScale);
        pulseRingMat.opacity = (1 - pulseProgress) * 0.48;

        // Subtle particle drift & camera breathing
        particles.rotation.y = t * 0.03;
        particles.position.y = Math.sin(t * 0.35) * 0.18;

        // Subtle optic ring pulse
        opticRing.scale.setScalar(1 + Math.sin(t * 3.0) * 0.02);
        cyanSoftEmissiveMat.opacity = 0.55 + Math.sin(t * 2.4) * 0.2;
      } else {
        gimbalPivot.rotation.y = -0.22;
        gimbalPivot.rotation.x = 0.16;
      }

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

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
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(6,182,212,0.18),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(37,99,235,0.16),transparent_50%)] cyber-grid-bg" />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
