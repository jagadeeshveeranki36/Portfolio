import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeScene3D({ theme = 'dark' }) {
  const containerRef = useRef(null);
  const materialsRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  // Sync Three.js material colors live when theme toggles
  useEffect(() => {
    const mats = materialsRef.current;
    if (!mats) return;

    if (theme === 'dark') {
      mats.wireMat.color.set(0x34d399);
      mats.wireMat.opacity = 0.28;
      mats.coreMat.color.set(0x10b981);
      mats.coreMat.opacity = 0.14;
      mats.ringAMat.color.set(0xa3b2ac);
      mats.ringAMat.opacity = 0.3;
      mats.ringBMat.color.set(0x34d399);
      mats.ringBMat.opacity = 0.36;
      mats.pointsMat.color.set(0x6ee7b7);
      mats.pointsMat.opacity = 0.55;
      mats.keyLight.color.set(0x34d399);
      mats.keyLight.intensity = 1.6;
    } else {
      mats.wireMat.color.set(0x047857);
      mats.wireMat.opacity = 0.22;
      mats.coreMat.color.set(0x059669);
      mats.coreMat.opacity = 0.1;
      mats.ringAMat.color.set(0x43534d);
      mats.ringAMat.opacity = 0.24;
      mats.ringBMat.color.set(0x047857);
      mats.ringBMat.opacity = 0.3;
      mats.pointsMat.color.set(0x047857);
      mats.pointsMat.opacity = 0.38;
      mats.keyLight.color.set(0x047857);
      mats.keyLight.intensity = 1.25;
    }
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 6.2;

    // Master sculpture group positioned slightly right behind portrait stage
    const group = new THREE.Group();
    group.position.set(1.55, 0, 0);
    scene.add(group);

    const isDark = themeRef.current === 'dark';

    // 1. Machined outer geodesic lattice
    const icoGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: isDark ? 0x34d399 : 0x047857,
      transparent: true,
      opacity: isDark ? 0.28 : 0.22,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    group.add(wireMesh);

    // 2. Inner translucent faceted crystalline core
    const coreGeo = new THREE.OctahedronGeometry(0.95, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x10b981 : 0x059669,
      metalness: 0.65,
      roughness: 0.25,
      transparent: true,
      opacity: isDark ? 0.14 : 0.1,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // 3. Outer precision platinum orbital ring
    const ringAGeo = new THREE.TorusGeometry(2.35, 0.014, 12, 96);
    const ringAMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0xa3b2ac : 0x43534d,
      transparent: true,
      opacity: isDark ? 0.3 : 0.24,
    });
    const ringA = new THREE.Mesh(ringAGeo, ringAMat);
    ringA.rotation.x = Math.PI / 2.6;
    ringA.rotation.y = 0.3;
    group.add(ringA);

    // 4. Inner counter-rotating emerald orbital ring
    const ringBGeo = new THREE.TorusGeometry(2.05, 0.016, 12, 96);
    const ringBMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x34d399 : 0x047857,
      transparent: true,
      opacity: isDark ? 0.36 : 0.3,
    });
    const ringB = new THREE.Mesh(ringBGeo, ringBMat);
    ringB.rotation.x = -Math.PI / 3.2;
    ringB.rotation.z = 0.45;
    group.add(ringB);

    // 5. Coordinate field particles
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi) * 0.65;
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: isDark ? 0x6ee7b7 : 0x047857,
      size: 0.032,
      transparent: true,
      opacity: isDark ? 0.55 : 0.38,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(pointsGeo, pointsMat);
    scene.add(particles);

    // Studio lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);
    const keyLight = new THREE.DirectionalLight(
      isDark ? 0x34d399 : 0x047857,
      isDark ? 1.6 : 1.25
    );
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);

    materialsRef.current = { wireMat, coreMat, ringAMat, ringBMat, pointsMat, keyLight };

    // Responsive positioning & camera distance for all screen sizes
    const updateLayout = () => {
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 7.2 : w < 1024 ? 6.6 : 6.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (w >= 1280) {
        group.position.set(1.9, 0, 0);
        group.scale.setScalar(1);
      } else if (w >= 1024) {
        group.position.set(1.65, 0, 0);
        group.scale.setScalar(0.88);
      } else if (w >= 640) {
        group.position.set(0, 1.0, 0);
        group.scale.setScalar(0.76);
      } else {
        group.position.set(0, 1.15, 0);
        group.scale.setScalar(0.58);
      }
    };
    updateLayout();

    const resizeObserver = new ResizeObserver(updateLayout);
    resizeObserver.observe(container);

    // Smooth pointer tracking
    let targetX = 0;
    let targetY = 0;
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.55;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let frameId = null;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;

      wireMesh.rotation.y = t * 0.14 + pointerX;
      wireMesh.rotation.x = t * 0.09 + pointerY;

      coreMesh.rotation.y = -t * 0.24 - pointerX * 0.6;
      coreMesh.rotation.z = t * 0.12;

      ringA.rotation.z = t * 0.11;
      ringA.rotation.x = Math.PI / 2.6 + pointerY * 0.4;

      ringB.rotation.z = -t * 0.16;
      ringB.rotation.y = pointerX * 0.5;

      particles.rotation.y = t * 0.025 + pointerX * 0.2;
      particles.rotation.x = pointerY * 0.15;

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      materialsRef.current = null;
      icoGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringAGeo.dispose();
      ringAMat.dispose();
      ringBGeo.dispose();
      ringBMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
