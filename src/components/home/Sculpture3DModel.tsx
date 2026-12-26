'use client';

import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

interface Sculpture3DModelProps {
  pointerRef: React.RefObject<{ x: number; y: number; active: boolean }>;
  scrollProgress?: number;
}

/**
 * Interactive WebGL 3D sculptural centerpiece built with Three.js.
 * Uses real vertex displacement + tangent-space normal mapping on high-subdivision
 * geometry so cursor movement tilts the bust across all axes and dynamically sweeps
 * studio highlights across the vinyl tape folds, backed by floating 3D halo geometry.
 * Renders an instant SSR portrait cutout behind WebGL so LCP has zero delay.
 */
export const Sculpture3DModel: React.FC<Sculpture3DModelProps> = ({ pointerRef }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const reduceMotion = prefersReducedMotion();
    let disposed = false;
    let rafId = 0;
    let idleTimer = 0;
    let started = false;
    let cleanupFn: (() => void) | undefined;

    const initWebGL = () => {
      if (started || disposed) return;
      started = true;
      window.removeEventListener('pointermove', onEarlyPointer);
      window.removeEventListener('touchstart', onEarlyPointer);

      import('three').then((THREE) => {
      if (disposed || !canvas || !container) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        });
      } catch {
        return; // Keep static cutout fallback cleanly
      }

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 3 / 4, 0.1, 30);
      camera.position.set(0, 0.05, 8.6);

      // Studio lighting setup: balanced diffuse + dynamic cursor-tracking key & rim lights
      const ambient = new THREE.AmbientLight(0xffffff, 2.25);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xfff4d6, 1.15);
      keyLight.position.set(-2.5, 3.0, 5.0);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xffbe2e, 0.75);
      rimLight.position.set(3.5, 1.8, -1.5);
      scene.add(rimLight);

      const fillLight = new THREE.DirectionalLight(0xeef2f6, 0.45);
      fillLight.position.set(2.5, -1.5, 3.5);
      scene.add(fillLight);

      const bustGroup = new THREE.Group();
      scene.add(bustGroup);

      const loader = new THREE.TextureLoader();
      let texturesLoaded = 0;
      let bustMat: InstanceType<typeof THREE.MeshStandardMaterial> | null = null;
      let bustMesh: InstanceType<typeof THREE.Mesh> | null = null;

      const onAssetReady = () => {
        texturesLoaded += 1;
        if (texturesLoaded >= 3 && !disposed) {
          renderer.render(scene, camera);
          setWebglReady(true);
        }
      };

      const colorTex = loader.load('/media/hero-bust-color.webp', onAssetReady);
      colorTex.colorSpace = THREE.SRGBColorSpace;
      colorTex.anisotropy = 4;

      const depthTex = loader.load('/media/hero-bust-depth.webp', onAssetReady);
      const normalTex = loader.load('/media/hero-bust-normal.webp', onAssetReady);

      const bustGeo = new THREE.PlaneGeometry(3.35, 4.467, 68, 90);
      bustMat = new THREE.MeshStandardMaterial({
        map: colorTex,
        displacementMap: depthTex,
        displacementScale: 0.78,
        displacementBias: -0.15,
        normalMap: normalTex,
        normalScale: new THREE.Vector2(0.85, 0.85),
        transparent: true,
        alphaTest: 0.06,
        roughness: 0.28,
        metalness: 0.08,
      });

      bustMesh = new THREE.Mesh(bustGeo, bustMat);
      bustMesh.position.set(0, -0.04, 0);
      bustGroup.add(bustMesh);

      const syncSize = () => {
        if (!container) return;
        const rect = container.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        renderer.setSize(rect.width, rect.height, false);
        camera.aspect = rect.width / rect.height;
        camera.updateProjectionMatrix();
      };

      syncSize();
      const ro = new ResizeObserver(syncSize);
      ro.observe(container);

      let curX = 0;
      let curY = 0;
      const startTime = performance.now();

      const animate = (now: number) => {
        if (disposed) return;
        rafId = window.requestAnimationFrame(animate);

        const elapsed = (now - startTime) * 0.001;
        const pointer = pointerRef.current;

        // Smooth ambient drift even before cursor interaction; tracks smoothly in all directions on move
        const idleX = reduceMotion ? 0 : Math.sin(elapsed * 0.55) * 0.14;
        const idleY = reduceMotion ? 0 : Math.cos(elapsed * 0.42) * 0.09;

        const targetX = reduceMotion ? 0 : (pointer?.active ? pointer.x : idleX);
        const targetY = reduceMotion ? 0 : (pointer?.active ? pointer.y : idleY);

        curX += (targetX - curX) * 0.068;
        curY += (targetY - curY) * 0.068;

        // True multi-axis 3D rotation & spatial shift responsive to all cursor directions
        bustGroup.rotation.y = curX * 0.27;
        bustGroup.rotation.x = curY * 0.16;
        bustGroup.rotation.z = -curX * 0.03;
        bustGroup.position.x = curX * 0.12;
        bustGroup.position.y = (reduceMotion ? 0 : Math.sin(elapsed * 1.15) * 0.03) - curY * 0.07;

        // Dynamic studio lights track cursor for realistic specular tape glints across creases
        keyLight.position.x = -2.0 + curX * 3.5;
        keyLight.position.y = 2.6 - curY * 2.4;
        rimLight.position.x = 3.2 - curX * 2.6;

        renderer.render(scene, camera);
      };

      rafId = window.requestAnimationFrame(animate);

      cleanupFn = () => {
        ro.disconnect();
        window.cancelAnimationFrame(rafId);
        bustGeo.dispose();
        bustMat?.dispose();
        colorTex.dispose();
        depthTex.dispose();
        normalTex.dispose();
        renderer.dispose();
      };
    });
    };

    const onEarlyPointer = () => {
      window.clearTimeout(idleTimer);
      initWebGL();
    };

    window.addEventListener('pointermove', onEarlyPointer, { passive: true, once: true });
    window.addEventListener('touchstart', onEarlyPointer, { passive: true, once: true });
    idleTimer = window.setTimeout(initWebGL, 1600);

    return () => {
      disposed = true;
      window.clearTimeout(idleTimer);
      window.removeEventListener('pointermove', onEarlyPointer);
      window.removeEventListener('touchstart', onEarlyPointer);
      if (rafId) window.cancelAnimationFrame(rafId);
      cleanupFn?.();
    };
  }, [pointerRef]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full select-none pointer-events-none"
    >
      {/* Instant LCP SSR Cutout Fallback (fades cleanly once WebGL frame 1 is live) */}
      <img
        src="/media/hero-bust-color.webp"
        alt="3D golden-tape wrapped sculpture featuring Stand Apart ribbon"
        width={840}
        height={1120}
        fetchPriority="high"
        decoding="sync"
        className={`w-full h-full object-contain object-bottom transition-opacity duration-500 ${
          webglReady ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Real-Time Interactive Three.js 3D Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
