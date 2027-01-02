import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function hasWebGLSupport() {
  try {
    const testCanvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (testCanvas.getContext('webgl2') ||
          testCanvas.getContext('webgl') ||
          testCanvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function TrophyFallback({ className = 'pitch-trophy-fallback' }) {
  return (
    <img
      src="/assets/pitch-trophy.jpg"
      alt="Pitch For Tomorrow Gold Championship Trophy"
      className={className}
      loading="lazy"
    />
  );
}

export function PitchTrophy3D() {
  const canvasRef = useRef(null);
  const [webglUnavailable, setWebglUnavailable] = useState(() => !hasWebGLSupport());

  useEffect(() => {
    if (webglUnavailable) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const media = canvas.closest('.pitch-media');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer = null;
    let pmrem = null;
    let envTex = null;
    let roomEnv = null;
    let ro = null;
    let io = null;
    let rafId = 0;
    let disposed = false;
    let loadedModel = null;

    const onContextLost = (e) => {
      e.preventDefault();
      disposed = true;
      cancelAnimationFrame(rafId);
      setWebglUnavailable(true);
    };

    const onContextRestored = () => {
      setWebglUnavailable(false);
    };

    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch {
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      setWebglUnavailable(true);
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;

    const scene = new THREE.Scene();
    pmrem = new THREE.PMREMGenerator(renderer);
    roomEnv = new RoomEnvironment();
    envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0.08, 4.4);

    scene.add(new THREE.HemisphereLight(0xfff1c9, 0x1a1208, 0.65));
    const keyLight = new THREE.DirectionalLight(0xffe6a3, 2.4);
    keyLight.position.set(-2.6, 3.8, 3.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf5d78e, 1.85);
    rimLight.position.set(3.2, 1.8, -2.4);
    scene.add(rimLight);

    const bounceLight = new THREE.PointLight(0xd4af37, 1.1, 10);
    bounceLight.position.set(0, -2.2, 2.0);
    scene.add(bounceLight);

    const trophyPivot = new THREE.Group();
    scene.add(trophyPivot);

    let baseY = -0.06;
    let modelLoaded = false;

    const loader = new GLTFLoader();
    loader.load(
      '/assets/E-HORYZON-Gold-Trophy.glb',
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        loadedModel = model;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetScale = 2.05 / maxDim;
        model.scale.setScalar(targetScale);
        model.position.set(-center.x * targetScale, -center.y * targetScale, -center.z * targetScale);

        model.traverse((child) => {
          if (child.isMesh && child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((m) => {
              if ('envMapIntensity' in m) m.envMapIntensity = 1.55;
              m.needsUpdate = true;
            });
          }
        });

        trophyPivot.add(model);
        modelLoaded = true;
        renderer.render(scene, camera);
      },
      undefined,
      () => {
        if (!disposed) setWebglUnavailable(true);
      }
    );

    function resize() {
      if (!renderer) return;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      renderer.setSize(w, h, false);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.position.z = aspect > 0.85 ? 4.85 : 4.35;
      baseY = aspect > 0.85 ? -0.1 : -0.05;
      camera.updateProjectionMatrix();
    }

    resize();
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(() => {
        resize();
        if (reducedMotion && renderer) renderer.render(scene, camera);
      });
      ro.observe(canvas);
    } else {
      window.addEventListener('resize', resize);
    }

    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragVelY = 0;
    let targetHoverX = 0;
    let targetHoverZ = 0;
    let currentHoverX = 0;
    let currentHoverZ = 0;

    const onPointerDown = (e) => {
      if (e.target.closest('a, button')) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dragVelY = 0;
    };

    const onPointerMove = (e) => {
      if (!media) return;
      const rect = media.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetHoverX = ny * 0.24;
      targetHoverZ = -nx * 0.14;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        trophyPivot.rotation.y += dx * 0.012;
        dragVelY = dx * 0.008;
        targetHoverX = Math.max(-0.4, Math.min(0.4, trophyPivot.rotation.x + dy * 0.005));
      }
    };

    const endDrag = () => {
      isDragging = false;
    };

    const onPointerLeave = () => {
      targetHoverX = 0;
      targetHoverZ = 0;
    };

    if (media) {
      media.addEventListener('pointerdown', onPointerDown);
      media.addEventListener('pointermove', onPointerMove);
      media.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);
    }

    let isVisible = true;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.02 }
      );
      io.observe(canvas);
    }

    let elapsed = 0;
    let lastTime = performance.now();

    function animate(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isVisible || !modelLoaded) return;

      if (!reducedMotion) {
        elapsed += dt;
        trophyPivot.position.y = baseY + Math.sin(elapsed * 1.45) * 0.055;
        if (!isDragging) {
          trophyPivot.rotation.y += dt * 0.42 + dragVelY;
          dragVelY *= 0.92;
        }
        currentHoverX += (targetHoverX - currentHoverX) * 0.08;
        currentHoverZ += (targetHoverZ - currentHoverZ) * 0.08;
        trophyPivot.rotation.x = 0.08 + currentHoverX;
        trophyPivot.rotation.z = currentHoverZ;
      } else {
        trophyPivot.position.y = baseY;
      }

      renderer.render(scene, camera);
    }

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      ro?.disconnect();
      io?.disconnect();
      window.removeEventListener('resize', resize);
      if (media) {
        media.removeEventListener('pointerdown', onPointerDown);
        media.removeEventListener('pointermove', onPointerMove);
        media.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('pointerup', endDrag);
        window.removeEventListener('pointercancel', endDrag);
      }
      if (loadedModel) {
        loadedModel.traverse((child) => {
          if (child.geometry) child.geometry.dispose();
          if (child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((m) => m.dispose?.());
          }
        });
      }
      roomEnv?.dispose?.();
      pmrem?.dispose();
      envTex?.dispose();
      renderer?.dispose();
    };
  }, [webglUnavailable]);

  if (webglUnavailable) {
    return <TrophyFallback />;
  }

  return <canvas id="pitch-trophy-3d" ref={canvasRef} className="pitch-trophy-canvas" />;
}
