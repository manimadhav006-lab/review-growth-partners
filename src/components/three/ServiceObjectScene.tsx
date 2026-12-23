import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { ServiceItem } from '../../data/services';
import {
  createStudioEnvironment,
  createWebsiteScreenTexture,
  detectSoftwareGl,
  disposeScene,
  prefersReducedMotion,
  scheduleAfterDraw,
} from './threeUtils';

interface ServiceObjectSceneProps {
  demoType: ServiceItem['demoType'];
  accent?: string;
  className?: string;
}

export function ServiceObjectScene({ demoType, accent = '#2563EB', className = '' }: ServiceObjectSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const reducedMotion = prefersReducedMotion();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !isSoftwareGl, alpha: true });
    } catch {
      setFallback(true);
      return;
    }

    const w = container.clientWidth || 320;
    const h = container.clientHeight || 260;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTex = createStudioEnvironment(renderer, scene);
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 40);
    camera.position.set(0, 0.5, 4.4);
    camera.lookAt(0, 0, 0);

    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 1.05);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff4e0, 2.0);
    key.position.set(3, 5, 4);
    scene.add(key);

    const applyTheme = () => {
      const isDark = document.documentElement.classList.contains('dark');
      hemi.color.setHex(isDark ? 0x93c5fd : 0xffffff);
      hemi.groundColor.setHex(isDark ? 0x0f172a : 0xcbd5e1);
      hemi.intensity = isDark ? 1.05 : 1.35;
    };
    applyTheme();

    const accentHex = new THREE.Color(accent).getHex();
    const accentMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.28, metalness: 0.35 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.72 });
    const tealMat = new THREE.MeshStandardMaterial({ color: 0x14b8a6, roughness: 0.35, metalness: 0.25 });
    const limeMat = new THREE.MeshStandardMaterial({ color: 0xccff00, emissive: 0xccff00, emissiveIntensity: 0.35, roughness: 0.3 });

    const hero = new THREE.Group();
    scene.add(hero);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    if (demoType === 'campaign') {
      // Megaphone + sound rings
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.45, 24), accentMat);
      cone.rotation.z = Math.PI / 2;
      hero.add(cone);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.65, 0.2), darkMat);
      grip.position.set(0.35, -0.5, 0);
      hero.add(grip);
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.035, 10, 32), tealMat);
      ring1.rotation.y = Math.PI / 2;
      ring1.position.x = -0.95;
      hero.add(ring1);
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.03, 10, 32), limeMat);
      ring2.rotation.y = Math.PI / 2;
      ring2.position.x = -1.25;
      hero.add(ring2);
    } else if (demoType === 'social') {
      // Smartphone + floating notification cards
      const phone = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.95, 0.12), darkMat);
      hero.add(phone);
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.92, 1.72),
        new THREE.MeshBasicMaterial({ map: createWebsiteScreenTexture('dashboard', maxAniso) })
      );
      screen.position.z = 0.065;
      hero.add(screen);
      const bubble1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.32, 0.08), tealMat);
      bubble1.position.set(0.78, 0.55, 0.35);
      hero.add(bubble1);
      const bubble2 = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 14), limeMat);
      bubble2.position.set(-0.78, -0.35, 0.35);
      hero.add(bubble2);
    } else if (demoType === 'performance') {
      // Targeting rings + ascending growth bars
      const outer = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.09, 12, 36), accentMat);
      const inner = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.08, 12, 32), tealMat);
      const bullseye = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.14, 24), limeMat);
      bullseye.rotation.x = Math.PI / 2;
      hero.add(outer, inner, bullseye);
      const dart = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.95, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 }));
      dart.rotation.x = Math.PI / 2 - 0.35;
      dart.position.set(0.25, 0.25, 0.55);
      hero.add(dart);
    } else if (demoType === 'branding') {
      // Brand palette disc + angled brush
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.14, 32), darkMat);
      disc.rotation.x = 0.7;
      hero.add(disc);
      [0x2563eb, 0x14b8a6, 0xccff00, 0x7c3aed].forEach((c, i) => {
        const a = (i / 4) * Math.PI * 1.5;
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 14), new THREE.MeshStandardMaterial({ color: c, roughness: 0.25 }));
        p.position.set(Math.cos(a) * 0.65, 0.12, Math.sin(a) * 0.65);
        disc.add(p);
      });
      const card = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.12, 0.06), tealMat);
      card.position.set(0.65, 0.2, -0.35);
      card.rotation.z = -0.2;
      hero.add(card);
    } else if (demoType === 'web') {
      // Laptop assembling live UI
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.09, 1.25), darkMat);
      base.position.y = -0.45;
      hero.add(base);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.18, 0.08), darkMat);
      lid.position.set(0, 0.18, -0.58);
      hero.add(lid);
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(1.74, 1.04),
        new THREE.MeshBasicMaterial({ map: createWebsiteScreenTexture('build', maxAniso) })
      );
      screen.position.set(0, 0.18, -0.53);
      hero.add(screen);
    } else if (demoType === 'software') {
      // Connected CRM modules
      const core = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.75), accentMat);
      hero.add(core);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const sat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.38), i % 2 === 0 ? tealMat : limeMat);
        sat.position.set(Math.cos(a) * 1.12, Math.sin(a) * 0.45, Math.sin(a) * 0.8);
        hero.add(sat);
      }
    } else if (demoType === 'seo') {
      // Map slab + floating location pins + magnifying glass
      const slab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 1.55), darkMat);
      slab.rotation.x = 0.42;
      hero.add(slab);
      [[-0.55, 0.35, 0], [0.45, 0.42, 0.25], [0, 0.55, -0.35]].forEach(([x, y, z], i) => {
        const pin = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 14), i === 0 ? limeMat : tealMat);
        pin.position.set(x, y, z);
        hero.add(pin);
        const stem = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.35, 10), i === 0 ? limeMat : accentMat);
        stem.rotation.x = Math.PI;
        stem.position.set(x, y - 0.22, z);
        hero.add(stem);
      });
    } else {
      // Cinema camera + clapperboard
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.65), darkMat);
      hero.add(body);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.5, 20), accentMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.z = 0.48;
      hero.add(lens);
      const reel1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 20), tealMat);
      reel1.rotation.z = Math.PI / 2;
      reel1.position.set(-0.28, 0.56, -0.05);
      hero.add(reel1);
      const reel2 = reel1.clone();
      reel2.position.x = 0.28;
      hero.add(reel2);
    }

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const resizeObs = new ResizeObserver(() => {
      if (!container) return;
      const rw = container.clientWidth || 320;
      const rh = container.clientHeight || 260;
      camera.aspect = rw / rh;
      camera.updateProjectionMatrix();
      renderer.setSize(rw, rh);
    });
    resizeObs.observe(container);

    let rafId = 0;
    let timerId = 0;
    let disposed = false;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let elapsed = 0;
    let last = performance.now();

    const drawFrame = () => {
      hero.rotation.y = reducedMotion ? 0.35 : elapsed * 0.65;
      hero.position.y = reducedMotion ? 0 : Math.sin(elapsed * 1.8) * 0.1;
      renderer.render(scene, camera);
    };

    const scheduleNext = () => {
      if (disposed || reducedMotion || !isVisible || !isPageVisible) return;
      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, animate, (id) => {
          timerId = id;
        });
      } else {
        rafId = requestAnimationFrame(animate);
      }
    };

    const animate = () => {
      if (disposed || !isVisible || !isPageVisible) return;
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;
      drawFrame();
      scheduleNext();
    };

    const themeObs = new MutationObserver(() => {
      if (disposed) return;
      applyTheme();
      if (reducedMotion || !isVisible || !isPageVisible) drawFrame();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });

    const io = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible === isVisible) return;
        isVisible = nextVisible;
        if (isVisible && isPageVisible && !reducedMotion) {
          last = performance.now();
          scheduleNext();
        } else {
          cancelAnimationFrame(rafId);
          clearTimeout(timerId);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibility = () => {
      isPageVisible = !document.hidden;
      if (isVisible && isPageVisible && !reducedMotion) {
        last = performance.now();
        scheduleNext();
      } else {
        cancelAnimationFrame(rafId);
        clearTimeout(timerId);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    drawFrame();
    if (!reducedMotion) scheduleNext();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      themeObs.disconnect();
      io.disconnect();
      resizeObs.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeScene(scene);
      envTex.dispose();
      renderer.dispose();
    };
  }, [demoType, accent]);

  if (fallback) {
    return (
      <div className={`flex items-center justify-center rounded-2xl bg-rgp-card border border-rgp-line ${className}`}>
        <div className="w-16 h-16 rounded-2xl" style={{ backgroundColor: accent }} />
      </div>
    );
  }

  return <div ref={mountRef} className={`w-full h-full ${className}`} aria-label={`Interactive 3D illustration for ${demoType}`} />;
}
