"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Globe3D() {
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

    const size = 220;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(size, size);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.set(0, 0, 5.2);

    const globeGroup = new THREE.Group();
    globeGroup.rotation.z = 0.25;
    scene.add(globeGroup);

    // Wireframe sphere
    const sphereGeo = new THREE.SphereGeometry(1.55, 18, 14);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireSphere = new THREE.Mesh(sphereGeo, wireMat);
    globeGroup.add(wireSphere);

    // Glowing latitude points
    const ptsMat = new THREE.PointsMaterial({
      color: 0xfb923c,
      size: 0.055,
      transparent: true,
      opacity: 0.85,
    });
    const pts = new THREE.Points(sphereGeo, ptsMat);
    globeGroup.add(pts);

    // Tilted orbital ring
    const ringGeo = new THREE.TorusGeometry(1.95, 0.014, 12, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.45,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = 1.2;
    globeGroup.add(ring);

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      globeGroup.rotation.y += 0.0055;
      ring.rotation.z -= 0.004;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      sphereGeo.dispose();
      wireMat.dispose();
      ptsMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none h-[220px] w-[220px] opacity-85"
      aria-hidden="true"
    />
  );
}
