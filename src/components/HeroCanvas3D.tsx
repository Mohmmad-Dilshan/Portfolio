"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function HeroCanvas3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setSupported(false);
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.8);

    // Bright Studio 3-Point Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 26, 18);
    blueLight.position.set(-3.5, 2.5, 4);
    scene.add(blueLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 22, 18);
    violetLight.position.set(3.5, -2.5, 3);
    scene.add(violetLight);

    const coralLight = new THREE.PointLight(0xf97316, 16, 15);
    coralLight.position.set(0, -3.5, 2.5);
    scene.add(coralLight);

    const group = new THREE.Group();
    scene.add(group);

    // Main Iridescent Pearl/Glass TorusKnot
    const knotGeo = new THREE.TorusKnotGeometry(1.22, 0.36, 180, 32);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      metalness: 0.15,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.9,
      iridescenceIOR: 1.35,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    group.add(knotMesh);

    // Floating Orbiting Studio Spheres
    const spheres: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; yAmp: number }[] = [];
    const sphereConfigs = [
      { size: 0.24, color: 0x2563eb, radius: 2.25, speed: 0.6, offset: 0, yAmp: 0.5 },
      { size: 0.18, color: 0x8b5cf6, radius: 2.45, speed: -0.45, offset: 2.1, yAmp: 0.7 },
      { size: 0.15, color: 0xf97316, radius: 2.05, speed: 0.8, offset: 4.2, yAmp: 0.4 },
    ];

    const disposableGeos: THREE.BufferGeometry[] = [knotGeo];
    const disposableMats: THREE.Material[] = [knotMat];

    sphereConfigs.forEach((cfg) => {
      const geo = new THREE.SphereGeometry(cfg.size, 32, 32);
      const mat = new THREE.MeshPhysicalMaterial({
        color: cfg.color,
        metalness: 0.1,
        roughness: 0.12,
        clearcoat: 1.0,
      });
      const mesh = new THREE.Mesh(geo, mat);
      group.add(mesh);
      spheres.push({
        mesh,
        radius: cfg.radius,
        speed: cfg.speed,
        offset: cfg.offset,
        yAmp: cfg.yAmp,
      });
      disposableGeos.push(geo);
      disposableMats.push(mat);
    });

    let targetX = 0;
    let targetY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 0.45;
      targetY = (-(((e.clientY - rect.top) / rect.height) * 2 - 1)) * 0.45;

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        velY = dx * 0.009;
        velX = dy * 0.009;
        group.rotation.y += velY;
        group.rotation.x += velX;
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        group.rotation.y += 0.004 + velY;
        group.rotation.x += 0.0015 + velX;
        velX *= 0.94;
        velY *= 0.94;
      }

      group.position.x += (targetX * 0.35 - group.position.x) * 0.06;
      group.position.y += (targetY * 0.35 - group.position.y) * 0.06;

      spheres.forEach((s) => {
        const angle = t * s.speed + s.offset;
        s.mesh.position.x = Math.cos(angle) * s.radius;
        s.mesh.position.z = Math.sin(angle) * s.radius;
        s.mesh.position.y = Math.sin(angle * 1.4) * s.yAmp;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!supported) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-56 w-56 rounded-full bg-gradient-to-tr from-blue-400/30 via-violet-400/30 to-orange-300/30 blur-2xl animate-pulse" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D Glass Sculpture — Drag to rotate"
    />
  );
}
