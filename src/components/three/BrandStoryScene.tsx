import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  createRadialShadowTexture,
  createStudioEnvironment,
  createWebsiteScreenTexture,
  detectSoftwareGl,
  disposeScene,
  prefersReducedMotion,
  scheduleAfterDraw,
} from './threeUtils';

interface BrandStorySceneProps {
  stage: 0 | 1 | 2 | 3; // 0: BUILD, 1: CREATE, 2: CONNECT, 3: GROW
  className?: string;
}

export function BrandStoryScene({ stage, className = '' }: BrandStorySceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<number>(stage);
  const renderStageRef = useRef<(() => void) | null>(null);
  const [fallback, setFallback] = useState(false);

  stageRef.current = stage;

  useEffect(() => {
    renderStageRef.current?.();
  }, [stage]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const reducedMotion = prefersReducedMotion();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 420;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const scene = new THREE.Scene();
    const envTex = createStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(0, 1.35, 6.2);
    camera.lookAt(0, 0.4, 0);

    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x090c14, 1.0);
    scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff5e4, 2.0);
    key.position.set(4, 6, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x14b8a6, 1.5);
    rim.position.set(-4, 2.5, -3);
    scene.add(rim);

    const shadowTex = createRadialShadowTexture();
    const groundShadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.55 });
    const groundShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 4.4),
      groundShadowMat
    );
    groundShadow.rotation.x = -Math.PI / 2;
    groundShadow.position.y = -1.15;
    scene.add(groundShadow);

    const applyTheme = () => {
      const isDark = document.documentElement.classList.contains('dark');
      hemi.color.setHex(isDark ? 0x93c5fd : 0xffffff);
      hemi.groundColor.setHex(isDark ? 0x090c14 : 0xcbd5e1);
      hemi.intensity = isDark ? 1.0 : 1.35;
      rim.intensity = isDark ? 1.5 : 0.85;
      groundShadowMat.opacity = isDark ? 0.55 : 0.28;
    };
    applyTheme();

    // STAGE 0 — BUILD: Assembling Wireframe & Solid Laptop
    const buildGroup = new THREE.Group();
    const chassisMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.8 });
    const wireMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.65 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.45), chassisMat);
    base.position.y = -0.35;
    buildGroup.add(base);
    const baseWire = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.16, 1.58), wireMat);
    baseWire.position.y = -0.35;
    buildGroup.add(baseWire);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.38, 0.08), chassisMat);
    lid.position.set(0, 0.38, -0.68);
    buildGroup.add(lid);
    const screenTex = createWebsiteScreenTexture('build', maxAnisotropy);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.02, 1.22),
      new THREE.MeshBasicMaterial({ map: screenTex })
    );
    screen.position.set(0, 0.38, -0.635);
    buildGroup.add(screen);
    // Floating code brackets
    const bracketMat = new THREE.MeshStandardMaterial({ color: 0xccff00, emissive: 0xccff00, emissiveIntensity: 0.45, roughness: 0.3 });
    const brL = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 10, 20, Math.PI), bracketMat);
    brL.rotation.z = Math.PI / 2;
    brL.position.set(-1.55, 0.55, 0.25);
    const brR = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 10, 20, Math.PI), bracketMat);
    brR.rotation.z = -Math.PI / 2;
    brR.position.set(1.55, 0.55, 0.25);
    buildGroup.add(brL, brR);
    scene.add(buildGroup);

    // STAGE 1 — CREATE: Floating Palette, Paintbrush, Camera & Swatch Cards
    const createGroup = new THREE.Group();
    const paletteDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.15, 0.12, 32),
      new THREE.MeshStandardMaterial({ color: 0x151b2b, roughness: 0.42, metalness: 0.35 })
    );
    paletteDisc.rotation.x = 0.85;
    createGroup.add(paletteDisc);
    const swatches = [0x2563eb, 0x14b8a6, 0xccff00, 0x7c3aed, 0x22d3ee];
    swatches.forEach((col, i) => {
      const ang = (i / swatches.length) * Math.PI * 1.65 - 0.5;
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 16, 14),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.25, metalness: 0.1 })
      );
      dot.position.set(Math.cos(ang) * 0.72, 0.1, Math.sin(ang) * 0.72);
      paletteDisc.add(dot);
    });
    const brush = new THREE.Group();
    const handle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.035, 1.75, 12),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35, metalness: 0.4 })
    );
    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.09, 0.36, 14),
      new THREE.MeshStandardMaterial({ color: 0xccff00, emissive: 0xccff00, emissiveIntensity: 0.35, roughness: 0.5 })
    );
    tip.position.y = 1.05;
    brush.add(handle, tip);
    brush.position.set(1.1, 0.3, 0.35);
    brush.rotation.z = 0.55;
    createGroup.add(brush);
    const artCard = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.8, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x7c3aed, roughness: 0.35, metalness: 0.2 })
    );
    artCard.position.set(-1.18, 0.78, -0.3);
    artCard.rotation.set(0.1, 0.35, -0.14);
    createGroup.add(artCard);
    scene.add(createGroup);

    // STAGE 2 — CONNECT: Rotating Globe + Orbital Arcs + Nodes
    const connectGroup = new THREE.Group();
    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(1.08, 28, 24),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.55 })
    );
    connectGroup.add(globe);
    const globeWire = new THREE.Mesh(
      new THREE.SphereGeometry(1.12, 18, 14),
      new THREE.MeshBasicMaterial({ color: 0x14b8a6, wireframe: true, transparent: true, opacity: 0.55 })
    );
    connectGroup.add(globeWire);
    for (let i = 0; i < 3; i++) {
      const orbit = new THREE.Mesh(
        new THREE.TorusGeometry(1.48 + i * 0.16, 0.022, 10, 48),
        new THREE.MeshStandardMaterial({
          color: [0x2563eb, 0x22d3ee, 0xccff00][i],
          emissive: [0x2563eb, 0x22d3ee, 0xccff00][i],
          emissiveIntensity: 0.7,
        })
      );
      orbit.rotation.set(0.45 + i * 0.55, i * 0.7, 0.2);
      connectGroup.add(orbit);
    }
    const nodes = new THREE.Group();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const n = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 14, 14),
        new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xccff00 : 0x14b8a6, emissive: i % 2 === 0 ? 0xccff00 : 0x14b8a6, emissiveIntensity: 0.65 })
      );
      n.position.set(Math.cos(a) * 1.48, Math.sin(a * 1.5) * 0.65, Math.sin(a) * 1.48);
      nodes.add(n);
    }
    connectGroup.add(nodes);
    scene.add(connectGroup);

    // STAGE 3 — GROW: Ascending 3D Bar Chart + Sculptural Ribbon Arrow + Launching Rocket
    const growGroup = new THREE.Group();
    const barHeights = [0.65, 1.05, 1.48, 1.98];
    const barColors = [0x0f172a, 0x2563eb, 0x14b8a6, 0xccff00];
    barHeights.forEach((h, i) => {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, h, 0.42),
        new THREE.MeshStandardMaterial({
          color: barColors[i],
          emissive: barColors[i],
          emissiveIntensity: i === 3 ? 0.25 : 0.08,
          roughness: 0.28,
          metalness: 0.42,
        })
      );
      bar.position.set(-0.9 + i * 0.6, -0.9 + h / 2, 0);
      growGroup.add(bar);
    });

    const arrowCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, -0.75, 0.45),
      new THREE.Vector3(-0.35, -0.22, 0.45),
      new THREE.Vector3(0.55, 0.55, 0.45),
      new THREE.Vector3(1.25, 1.38, 0.45),
    ]);
    const arrowTube = new THREE.Mesh(
      new THREE.TubeGeometry(arrowCurve, 28, 0.085, 12, false),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, emissive: 0x14b8a6, emissiveIntensity: 0.35, roughness: 0.22, metalness: 0.55 })
    );
    growGroup.add(arrowTube);
    const arrowHead = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.48, 16),
      new THREE.MeshStandardMaterial({ color: 0xccff00, emissive: 0xccff00, emissiveIntensity: 0.5, roughness: 0.25 })
    );
    arrowHead.position.set(1.3, 1.46, 0.45);
    arrowHead.rotation.z = -0.68;
    growGroup.add(arrowHead);
    scene.add(growGroup);

    const groups = [buildGroup, createGroup, connectGroup, growGroup];

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const resizeObs = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObs.observe(container);

    let rafId = 0;
    let timerId = 0;
    let disposed = false;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let elapsed = 0;
    let last = performance.now();

    const drawFrame = (dt: number) => {
      const active = stageRef.current;
      groups.forEach((g, idx) => {
        if (reducedMotion) {
          g.scale.setScalar(idx === active ? 1 : 0.001);
          g.visible = idx === active;
          g.rotation.y = idx === 2 ? 0.45 : -0.18;
          g.position.y = 0.15;
        } else {
          const targetScale = idx === active ? 1 : 0.001;
          const nextScale = THREE.MathUtils.damp(g.scale.x, targetScale, 7, dt);
          g.scale.setScalar(nextScale);
          g.visible = nextScale > 0.02;
          g.rotation.y = Math.sin(elapsed * 0.7 + idx) * 0.26 + (idx === 2 ? elapsed * 0.35 : 0);
          g.position.y = Math.sin(elapsed * 1.4 + idx) * 0.08 + 0.15;
        }
      });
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
      drawFrame(dt);
      scheduleNext();
    };

    renderStageRef.current = () => {
      if (!disposed) {
        drawFrame(0.016);
      }
    };

    const themeObs = new MutationObserver(() => {
      if (disposed) return;
      applyTheme();
      if (reducedMotion || !isVisible || !isPageVisible) drawFrame(0.016);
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

    drawFrame(0.016);
    if (!reducedMotion) scheduleNext();

    return () => {
      disposed = true;
      renderStageRef.current = null;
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
  }, []);

  if (fallback) {
    const labels = ['BUILD', 'CREATE', 'CONNECT', 'GROW'];
    return (
      <div className={`flex items-center justify-center rounded-3xl bg-rgp-card border border-rgp-line ${className}`}>
        <span className="font-hand text-5xl text-rgp-lime-ink">{labels[stage]}</span>
      </div>
    );
  }

  return <div ref={mountRef} className={`w-full h-full ${className}`} aria-label="Interactive 3D Brand Journey" />;
}
