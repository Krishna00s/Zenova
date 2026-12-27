'use client';

import React, { useEffect, useRef, useState } from 'react';
import type * as THREEType from 'three';
import { prefersReducedMotion } from '@/lib/motion';

interface HeroMannequin3DProps {
  /** Normalized horizontal cursor position (-1..1). Vertical movement is intentionally ignored. */
  pointerXRef: React.RefObject<{ x: number; active: boolean }>;
}

/**
 * Renders the complete golden-wrapped sculptural mannequin in Three.js WebGL with
 * 3D vertex relief displacement, normal studio lighting, and horizontal-only cursor parallax.
 * Backed by an instant SSR high-priority image fallback so LCP loads cleanly.
 */
export const HeroMannequin3D: React.FC<HeroMannequin3DProps> = ({ pointerXRef }) => {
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
    let cleanupFn: (() => void) | undefined;

    import('three').then((THREE) => {
      if (disposed || !canvas || !container) return;

      let renderer: THREEType.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        });
      } catch {
        return;
      }

      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.02;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(31, 16 / 9, 0.1, 40);
      camera.position.set(0, 0.12, 9.6);

      const ambient = new THREE.AmbientLight(0xffffff, 2.25);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xfff5dc, 1.05);
      keyLight.position.set(-4.0, 4.5, 5.2);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xffcb3b, 0.6);
      rimLight.position.set(4.5, 2.5, 2.0);
      scene.add(rimLight);

      const figureStage = new THREE.Group();
      scene.add(figureStage);

      const loader = new THREE.TextureLoader();
      let loadedCount = 0;
      const checkReady = () => {
        loadedCount += 1;
        if (loadedCount >= 3 && !disposed) {
          renderer.render(scene, camera);
          setWebglReady(true);
        }
      };

      const colorTex = loader.load('/media/hero-mannequin-color.webp', checkReady);
      colorTex.colorSpace = THREE.SRGBColorSpace;
      colorTex.anisotropy = 4;
      const depthTex = loader.load('/media/hero-mannequin-depth.webp', checkReady);
      const normalTex = loader.load('/media/hero-mannequin-normal.webp', checkReady);

      // Complete 860x992 aspect ratio (`0.8669`) framed with generous shoulders extending past bottom edge
      const bustW = 4.28;
      const bustH = bustW * (992 / 860);
      const bustGeo = new THREE.PlaneGeometry(bustW, bustH, 76, 86);
      const bustMat = new THREE.MeshStandardMaterial({
        map: colorTex,
        displacementMap: depthTex,
        displacementScale: 0.64,
        displacementBias: -0.08,
        normalMap: normalTex,
        normalScale: new THREE.Vector2(0.72, 0.72),
        transparent: true,
        alphaTest: 0.08,
        roughness: 0.36,
        metalness: 0.04,
      });

      const bustMesh = new THREE.Mesh(bustGeo, bustMat);
      bustMesh.position.set(0, -0.26, 0);
      figureStage.add(bustMesh);

      const syncSize = () => {
        if (!container) return;
        const rect = container.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        renderer.setSize(rect.width, rect.height, false);
        camera.aspect = rect.width / rect.height;
        camera.updateProjectionMatrix();

        const isMobile = rect.width < 640;
        const isTablet = rect.width >= 640 && rect.width < 1024;
        const isLaptop = rect.width >= 1024 && rect.width < 1380;
        if (isMobile) {
          figureStage.position.set(0.06, -0.45, 0);
          figureStage.scale.setScalar(0.84);
        } else if (isTablet) {
          figureStage.position.set(0.36, -0.1, 0);
          figureStage.scale.setScalar(0.94);
        } else if (isLaptop) {
          figureStage.position.set(0.38, -0.04, 0);
          figureStage.scale.setScalar(1.0);
        } else {
          figureStage.position.set(0.44, -0.02, 0);
          figureStage.scale.setScalar(1.06);
        }
      };

      syncSize();
      const ro = new ResizeObserver(syncSize);
      ro.observe(container);

      const baseStageX = () => {
        const w = container?.getBoundingClientRect().width || 1440;
        return w < 640 ? 0.06 : w < 1024 ? 0.36 : w < 1380 ? 0.38 : 0.44;
      };

      let curPx = 0;

      const animate = () => {
        if (disposed) return;
        rafId = window.requestAnimationFrame(animate);

        // Strict horizontal-only cursor parallax (vertical movement ignored; zero whole-scene rotation)
        const px = reduceMotion ? 0 : pointerXRef.current?.active ? pointerXRef.current.x : 0;
        curPx += (px - curPx) * 0.065;

        figureStage.position.x = baseStageX() + curPx * 0.24;
        keyLight.position.x = -4.0 + curPx * 2.2;

        renderer.render(scene, camera);
      };

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);

      cleanupFn = () => {
        ro.disconnect();
        window.cancelAnimationFrame(rafId);
        bustGeo.dispose();
        bustMat.dispose();
        colorTex.dispose();
        depthTex.dispose();
        normalTex.dispose();
        renderer.dispose();
      };
    });

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      cleanupFn?.();
    };
  }, [pointerXRef]);

  return (
    <div ref={containerRef} className="relative w-full h-full select-none pointer-events-none">
      {/* Instant LCP SSR Cutout Fallback (fades cleanly once 3D WebGL frame 1 is live) */}
      <div
        className={`absolute inset-x-0 bottom-0 flex justify-center lg:justify-end lg:pr-[16%] transition-opacity duration-300 ${
          webglReady ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <img
          src="/media/hero-mannequin-color.webp"
          alt="Wrapped golden sculptural mannequin representing Zenova"
          width={860}
          height={992}
          fetchPriority="high"
          decoding="sync"
          className="w-[335px] sm:w-[445px] lg:w-[540px] xl:w-[590px] h-auto object-contain object-bottom"
        />
      </div>

      {/* Interactive Three.js 3D Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`relative w-full h-full block transition-opacity duration-300 ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
