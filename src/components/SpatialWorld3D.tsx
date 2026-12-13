"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function SpatialWorld3D() {
  const containerRef = useRef<HTMLDivElement>(null);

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
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    // Studio Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.1);
    scene.add(ambient);

    const orangeLight = new THREE.PointLight(0xf97316, 40, 35);
    orangeLight.position.set(6, 5, 8);
    scene.add(orangeLight);

    const coolLight = new THREE.PointLight(0x0f172a, 24, 30);
    coolLight.position.set(-6, -4, 6);
    scene.add(coolLight);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];

    // 1. Floating 3D Orange Metallic Icosahedron (Upper-Mid Depth)
    const icoGeo = new THREE.IcosahedronGeometry(1.4, 0);
    const icoMat = new THREE.MeshPhysicalMaterial({
      color: 0xf97316,
      metalness: 0.25,
      roughness: 0.18,
      clearcoat: 1,
      transparent: true,
      opacity: 0.22,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    icoMesh.position.set(-5.2, 2.2, -3.5);
    worldGroup.add(icoMesh);
    disposableGeos.push(icoGeo);
    disposableMats.push(icoMat);

    // 2. Floating 3D Wireframe TorusKnot (Mid-Page Depth)
    const knotGeo = new THREE.TorusKnotGeometry(1.5, 0.35, 110, 18);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x0f172a,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    knotMesh.position.set(5.4, -4.5, -4);
    worldGroup.add(knotMesh);
    disposableGeos.push(knotGeo);
    disposableMats.push(knotMat);

    // 3. Floating 3D Octahedron Crystal (Lower-Page Depth)
    const octGeo = new THREE.OctahedronGeometry(1.3, 0);
    const octMat = new THREE.MeshPhysicalMaterial({
      color: 0xfb923c,
      metalness: 0.35,
      roughness: 0.15,
      clearcoat: 1,
      transparent: true,
      opacity: 0.2,
    });
    const octMesh = new THREE.Mesh(octGeo, octMat);
    octMesh.position.set(-4.6, -10.5, -3);
    worldGroup.add(octMesh);
    disposableGeos.push(octGeo);
    disposableMats.push(octMat);

    // 4. Deep 3D Particle Constellation spanning scroll space
    const pCount = 150;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 24;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 26;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 3;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xf97316,
      size: 0.06,
      transparent: true,
      opacity: 0.38,
    });
    const particles = new THREE.Points(pGeo, pMat);
    worldGroup.add(particles);
    disposableGeos.push(pGeo);
    disposableMats.push(pMat);

    let targetScroll = 0;
    let currentScroll = 0;
    let mx = 0;
    let my = 0;

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetScroll = window.scrollY / maxScroll;
    };

    const onPointerMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 1.4;
      my = -(e.clientY / window.innerHeight - 0.5) * 1.0;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    let frameId = 0;
    let t = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.01;

      currentScroll += (targetScroll - currentScroll) * 0.07;

      // Fly 3D camera smoothly through spatial depth on scroll
      camera.position.y = -currentScroll * 11;
      camera.position.x += (mx * 0.7 - camera.position.x) * 0.04;
      camera.position.z = 12 - Math.sin(currentScroll * Math.PI) * 2.2;
      camera.lookAt(mx * 0.25, -currentScroll * 11, -2);

      // Continuous 3D rotation + scroll spin boost
      icoMesh.rotation.x = t * 0.45 + currentScroll * 4;
      icoMesh.rotation.y = t * 0.6 + currentScroll * 3;
      icoMesh.position.y = 2.2 + Math.sin(t * 1.1) * 0.35;

      knotMesh.rotation.x = t * 0.35 - currentScroll * 3.5;
      knotMesh.rotation.y = t * 0.5 + currentScroll * 4.5;

      octMesh.rotation.x = t * 0.5 + currentScroll * 5;
      octMesh.rotation.z = t * 0.4;
      octMesh.position.y = -10.5 + Math.cos(t) * 0.4;

      particles.rotation.y = t * 0.04 + currentScroll * 0.8;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen overflow-hidden"
      aria-hidden="true"
    />
  );
}
