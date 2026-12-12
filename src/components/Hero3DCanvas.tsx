import React, { useRef, useState, useEffect } from 'react';
import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  AmbientLight,
  PointLight,
  DirectionalLight,
  Group,
  Mesh,
  IcosahedronGeometry,
  OctahedronGeometry,
  TorusGeometry,
  MeshStandardMaterial,
  MeshBasicMaterial,
  BufferGeometry,
  Float32BufferAttribute,
  PointsMaterial,
  Points,
} from 'three';
import { THEME } from '../theme';

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const Hero3DCanvas: React.FC<{ className?: string }> = ({
  className = 'min-h-[220px] max-h-[260px]',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [hasWebGL] = useState(() => (typeof window !== 'undefined' ? checkWebGLSupport() : true));

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleMotionChange);

    if (!hasWebGL || mediaQuery.matches || !containerRef.current) {
      return () => mediaQuery.removeEventListener('change', handleMotionChange);
    }

    const container = containerRef.current;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 320;

    const scene = new Scene();
    const camera = new PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new AmbientLight(0xffffff, 0.6);
    const pointLight1 = new PointLight(THEME.accent, 1.8);
    pointLight1.position.set(10, 10, 10);
    const pointLight2 = new PointLight(THEME.accent2, 1.2);
    pointLight2.position.set(-10, -10, -10);
    const dirLight = new DirectionalLight(0xffffff, 1);
    dirLight.position.set(0, 5, 5);
    scene.add(ambientLight, pointLight1, pointLight2, dirLight);

    // Core Group
    const coreGroup = new Group();
    scene.add(coreGroup);

    const outerGeo = new IcosahedronGeometry(2.2, 1);
    const outerMat = new MeshStandardMaterial({
      color: THEME.accent,
      wireframe: true,
      emissive: THEME.accent,
      emissiveIntensity: 0.65,
      roughness: 0.2,
      metalness: 0.9,
    });
    const outerMesh = new Mesh(outerGeo, outerMat);

    const innerGeo = new OctahedronGeometry(1.2, 0);
    const innerMat = new MeshStandardMaterial({
      color: THEME.accent2,
      emissive: THEME.accent2,
      emissiveIntensity: 0.85,
      roughness: 0.15,
      metalness: 0.85,
    });
    const innerMesh = new Mesh(innerGeo, innerMat);

    const ring1Geo = new TorusGeometry(3.0, 0.035, 12, 72);
    const ring1Mat = new MeshBasicMaterial({ color: THEME.accent });
    const ring1 = new Mesh(ring1Geo, ring1Mat);

    const ring2Geo = new TorusGeometry(3.45, 0.02, 12, 72);
    const ring2Mat = new MeshBasicMaterial({ color: THEME.accent2 });
    const ring2 = new Mesh(ring2Geo, ring2Mat);

    coreGroup.add(outerMesh, innerMesh, ring1, ring2);

    // Particle Field
    const isLowPower =
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
      window.innerWidth < 768;
    const count = isLowPower ? 60 : 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 18;
    }
    const particleGeo = new BufferGeometry();
    particleGeo.setAttribute('position', new Float32BufferAttribute(positions, 3));
    const particleMat = new PointsMaterial({
      size: 0.065,
      color: THEME.accent,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new Points(particleGeo, particleMat);
    scene.add(particles);

    let isVisible = !document.hidden;
    let pointerX = 0;
    let pointerY = 0;
    let rafId = 0;
    let lastTime = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.5;
        pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.5;
      }
    };
    container.addEventListener('pointermove', handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible) {
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting && !document.hidden;
        if (isVisible) {
          lastTime = performance.now();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      outerMesh.rotation.x += delta * 0.18;
      outerMesh.rotation.y += delta * 0.25;
      innerMesh.rotation.x -= delta * 0.35;
      innerMesh.rotation.z += delta * 0.3;
      ring1.rotation.x += delta * 0.45;
      ring1.rotation.y += delta * 0.22;
      ring2.rotation.y -= delta * 0.28;
      ring2.rotation.z += delta * 0.35;

      particles.rotation.y += delta * 0.04;
      particles.rotation.x += delta * 0.015;

      const elapsed = now * 0.002;
      coreGroup.position.y = Math.sin(elapsed) * 0.14;
      coreGroup.rotation.y += (pointerX - coreGroup.rotation.y) * 0.05;
      coreGroup.rotation.x += (pointerY - coreGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      mediaQuery.removeEventListener('change', handleMotionChange);
      container.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [hasWebGL]);

  if (!hasWebGL || reducedMotion) {
    return (
      <div
        ref={containerRef}
        className={`w-full h-full flex items-center justify-center p-4 relative ${className}`}
      >
        <img
          src="./jarvis-core.webp"
          alt="J.A.R.V.I.S. Arc Reactor Hologram Core"
          className="w-48 h-48 object-contain arc-glow rounded-full opacity-90"
          width="192"
          height="192"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`w-full h-full relative pointer-events-auto ${className}`}
    />
  );
};
