import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  createRadialShadowTexture,
  createRgpBadgeTexture,
  createStudioEnvironment,
  createWebsiteScreenTexture,
  detectSoftwareGl,
  disposeScene,
  prefersReducedMotion,
  scheduleAfterDraw,
} from './threeUtils';

export type MascotPose = 'hero' | 'services' | 'portfolio' | 'about' | 'contact' | 'celebrate';

interface MascotSceneProps {
  pose?: MascotPose;
  pointToCta?: boolean;
  className?: string;
}

const _targetVec = new THREE.Vector3();

function buildRocketProp(): THREE.Group {
  const rocket = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.15 });
  const noseMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3, metalness: 0.35 });
  const finMat = new THREE.MeshStandardMaterial({ color: 0x14b8a6, roughness: 0.35, metalness: 0.2 });
  const flameMat = new THREE.MeshStandardMaterial({
    color: 0xccff00,
    emissive: 0xccff00,
    emissiveIntensity: 1.2,
    roughness: 0.4,
  });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.42, 16), bodyMat);
  rocket.add(body);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.22, 16), noseMat);
  nose.position.y = 0.32;
  rocket.add(nose);

  const windowRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.05, 0.015, 10, 18),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.7 })
  );
  windowRing.position.set(0, 0.06, 0.115);
  rocket.add(windowRing);

  const glass = new THREE.Mesh(
    new THREE.CircleGeometry(0.045, 16),
    new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 0.7, roughness: 0.1 })
  );
  glass.position.set(0, 0.06, 0.118);
  rocket.add(glass);

  for (let i = 0; i < 3; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.18, 0.12), finMat);
    const angle = (i * Math.PI * 2) / 3;
    fin.position.set(Math.sin(angle) * 0.13, -0.14, Math.cos(angle) * 0.13);
    fin.rotation.y = angle;
    rocket.add(fin);
  }

  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.24, 12), flameMat);
  flame.rotation.x = Math.PI;
  flame.position.y = -0.32;
  flame.name = 'rocketFlame';
  rocket.add(flame);

  return rocket;
}

function buildMiniLaptop(maxAnisotropy: number): THREE.Group {
  const laptop = new THREE.Group();
  const shellMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.32, metalness: 0.78 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.045, 0.52), shellMat);
  laptop.add(base);

  const keys = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.015, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7, metalness: 0.15 })
  );
  keys.position.set(0, 0.026, -0.05);
  laptop.add(keys);

  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.02, -0.25);
  lidGroup.rotation.x = -0.32;
  const lid = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.48, 0.032), shellMat);
  lid.position.set(0, 0.24, 0);
  lidGroup.add(lid);

  const screenTex = createWebsiteScreenTexture('build', maxAnisotropy);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.4),
    new THREE.MeshBasicMaterial({ map: screenTex })
  );
  screen.position.set(0, 0.24, 0.018);
  lidGroup.add(screen);

  laptop.add(lidGroup);
  return laptop;
}

function buildCameraProp(): THREE.Group {
  const cam = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.26, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.65 })
  );
  cam.add(body);
  const lensBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.1, 0.18, 18),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.25, metalness: 0.85 })
  );
  lensBarrel.rotation.x = Math.PI / 2;
  lensBarrel.position.z = 0.17;
  cam.add(lensBarrel);
  const lensRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.088, 0.012, 10, 20),
    new THREE.MeshStandardMaterial({ color: 0x14b8a6, emissive: 0x14b8a6, emissiveIntensity: 0.5, roughness: 0.2 })
  );
  lensRing.position.z = 0.24;
  cam.add(lensRing);
  const glass = new THREE.Mesh(
    new THREE.CircleGeometry(0.075, 16),
    new THREE.MeshPhysicalMaterial({ color: 0x22d3ee, roughness: 0.08, metalness: 0.1, clearcoat: 1 })
  );
  glass.position.z = 0.262;
  cam.add(glass);
  const flash = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.07, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3, metalness: 0.4 })
  );
  flash.position.set(0, 0.15, 0);
  cam.add(flash);
  return cam;
}

export function MascotScene({ pose = 'hero', pointToCta = false, className = '' }: MascotSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const poseRef = useRef<MascotPose>(pose);
  const pointRef = useRef<boolean>(pointToCta);
  const renderOnceRef = useRef<(() => void) | null>(null);
  const [fallback, setFallback] = useState(false);

  poseRef.current = pose;
  pointRef.current = pointToCta;

  useEffect(() => {
    renderOnceRef.current?.();
  }, [pose, pointToCta]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = prefersReducedMotion();
    const isSoftwareGl = detectSoftwareGl();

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

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();
    const envTex = createStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(0, 1.55, 6.2);
    camera.lookAt(0, 1.28, 0);

    // Three-point warm/cool studio lighting
    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 1.05);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.1);
    keyLight.position.set(4.5, 6.5, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -3.5;
    keyLight.shadow.camera.right = 3.5;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -2;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimTeal = new THREE.DirectionalLight(0x14b8a6, 1.45);
    rimTeal.position.set(-4.5, 3.2, -3.5);
    scene.add(rimTeal);

    const rimLime = new THREE.DirectionalLight(0xccff00, 0.55);
    rimLime.position.set(3.5, 1.2, -3.8);
    scene.add(rimLime);

    // Soft radial contact shadow beneath mascot
    const shadowTex = createRadialShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.62 });
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.2),
      shadowMat
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.01;
    scene.add(shadowPlane);

    const applySceneTheme = () => {
      const isDark = document.documentElement.classList.contains('dark');
      hemi.color.setHex(isDark ? 0x93c5fd : 0xffffff);
      hemi.groundColor.setHex(isDark ? 0x0f172a : 0xcbd5e1);
      hemi.intensity = isDark ? 1.05 : 1.35;
      keyLight.intensity = isDark ? 2.1 : 1.95;
      rimTeal.intensity = isDark ? 1.45 : 0.9;
      rimLime.intensity = isDark ? 0.55 : 0.3;
      shadowMat.opacity = isDark ? 0.62 : 0.34;
    };
    applySceneTheme();

    // === ORIGINAL RGP 3D BRAND MASCOT ===
    const character = new THREE.Group();
    scene.add(character);

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd9966b, roughness: 0.58, metalness: 0.02 });
    const hoodieMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.78, metalness: 0.04 });
    const hoodieDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e40af, roughness: 0.82, metalness: 0.05 });
    const tealMat = new THREE.MeshStandardMaterial({ color: 0x14b8a6, roughness: 0.45, metalness: 0.12 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x0e121c, roughness: 0.88, metalness: 0.06 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.82, metalness: 0.05 });
    const shoeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.42, metalness: 0.08 });
    const limeMat = new THREE.MeshStandardMaterial({ color: 0xccff00, roughness: 0.35, metalness: 0.1 });
    const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.28, metalness: 0.78 });

    // Glowing studio platform disc
    const podium = new THREE.Group();
    const podiumBase = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.32, 0.14, 36), darkMetalMat);
    podiumBase.position.y = 0.07;
    podium.add(podiumBase);
    const podiumRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.03, 12, 48),
      new THREE.MeshStandardMaterial({ color: 0x14b8a6, emissive: 0x14b8a6, emissiveIntensity: 0.8, roughness: 0.25 })
    );
    podiumRing.rotation.x = Math.PI / 2;
    podiumRing.position.y = 0.145;
    podium.add(podiumRing);
    scene.add(podium);

    // Legs & sneakers (pivoted on top of podium y=0.14)
    const bodyBase = new THREE.Group();
    bodyBase.position.y = 0.14;
    character.add(bodyBase);

    const makeLeg = (x: number) => {
      const leg = new THREE.Group();
      leg.position.set(x, 0.42, 0);
      const pant = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.118, 0.68, 16), pantsMat);
      pant.position.y = 0.1;
      pant.castShadow = true;
      leg.add(pant);

      const shoeSole = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.42), shoeWhiteMat);
      shoeSole.position.set(0, -0.34, 0.06);
      leg.add(shoeSole);
      const shoeUpper = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.13, 0.34), hoodieMat);
      shoeUpper.position.set(0, -0.25, 0.03);
      leg.add(shoeUpper);
      const shoeStripe = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.035, 0.2), tealMat);
      shoeStripe.position.set(0, -0.25, 0.07);
      leg.add(shoeStripe);
      return leg;
    };
    bodyBase.add(makeLeg(-0.22));
    bodyBase.add(makeLeg(0.22));

    // Oversized Hoodie Torso
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 1.15, 0);
    bodyBase.add(torsoGroup);

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.44, 0.56, 12, 24), hoodieMat);
    torso.scale.set(1.06, 1.0, 0.78);
    torso.castShadow = true;
    torsoGroup.add(torso);

    // Hoodie bottom rib hem
    const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.45, 0.14, 24), hoodieDarkMat);
    hem.scale.set(1.02, 1, 0.78);
    hem.position.y = -0.36;
    torsoGroup.add(hem);

    // Front pouch pocket
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.18), hoodieDarkMat);
    pocket.position.set(0, -0.18, 0.3);
    torsoGroup.add(pocket);

    // RGP chest badge (procedural CanvasTexture)
    const badgeTex = createRgpBadgeTexture(maxAnisotropy);
    const badge = new THREE.Mesh(
      new THREE.PlaneGeometry(0.54, 0.27),
      new THREE.MeshBasicMaterial({ map: badgeTex, transparent: true })
    );
    badge.position.set(0, 0.16, 0.355);
    torsoGroup.add(badge);

    // Teal hood collar & drawstrings
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.095, 14, 28), hoodieDarkMat);
    collar.rotation.x = Math.PI / 2.2;
    collar.position.set(0, 0.44, -0.02);
    torsoGroup.add(collar);

    const stringL = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.28, 8), tealMat);
    stringL.position.set(-0.11, 0.26, 0.33);
    stringL.rotation.z = 0.08;
    torsoGroup.add(stringL);
    const stringR = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.24, 8), limeMat);
    stringR.position.set(0.11, 0.28, 0.33);
    stringR.rotation.z = -0.08;
    torsoGroup.add(stringR);

    // Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.14, 0.22, 16), skinMat);
    neck.position.set(0, 0.56, 0.02);
    torsoGroup.add(neck);

    // === HEAD & EXPRESSIVE FACE ===
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.96, 0.03);
    torsoGroup.add(headGroup);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 32, 28), skinMat);
    head.scale.set(1.0, 1.04, 0.96);
    head.castShadow = true;
    headGroup.add(head);

    // Ears
    const earGeo = new THREE.SphereGeometry(0.095, 14, 14);
    const earL = new THREE.Mesh(earGeo, skinMat);
    earL.position.set(-0.45, -0.02, -0.02);
    earL.scale.set(0.55, 1, 0.8);
    headGroup.add(earL);
    const earR = earL.clone();
    earR.position.x = 0.45;
    headGroup.add(earR);

    // Nose
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 14), skinMat);
    nose.position.set(0, -0.03, 0.44);
    nose.scale.set(0.85, 0.9, 1.2);
    headGroup.add(nose);

    // Subtle rosy cheeks
    const cheekMat = new THREE.MeshStandardMaterial({ color: 0xe07a5f, roughness: 0.7, transparent: true, opacity: 0.35 });
    const cheekL = new THREE.Mesh(new THREE.CircleGeometry(0.08, 16), cheekMat);
    cheekL.position.set(-0.24, -0.09, 0.385);
    cheekL.rotation.y = -0.45;
    headGroup.add(cheekL);
    const cheekR = cheekL.clone();
    cheekR.position.x = 0.24;
    cheekR.rotation.y = 0.45;
    headGroup.add(cheekR);

    // Expressive eyes with eyelids + cursor-tracking pupils
    const scleraMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15 });
    const irisMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.08 });
    const catchMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    const makeEye = (x: number) => {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(x, 0.06, 0.38);
      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.098, 20, 18), scleraMat);
      sclera.scale.set(1, 1.08, 0.55);
      eyeGroup.add(sclera);

      const pupilGroup = new THREE.Group();
      pupilGroup.position.z = 0.048;
      const iris = new THREE.Mesh(new THREE.SphereGeometry(0.056, 16, 14), irisMat);
      iris.scale.set(1, 1.06, 0.5);
      pupilGroup.add(iris);
      const catchLight = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), catchMat);
      catchLight.position.set(0.02, 0.025, 0.026);
      pupilGroup.add(catchLight);
      eyeGroup.add(pupilGroup);

      const eyelid = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.01, 0.12), skinMat);
      eyelid.position.set(0, 0.095, 0.03);
      eyelid.scale.y = 0.1;
      eyeGroup.add(eyelid);

      return { eyeGroup, pupilGroup, eyelid };
    };
    const leftEye = makeEye(-0.155);
    const rightEye = makeEye(0.155);
    headGroup.add(leftEye.eyeGroup, rightEye.eyeGroup);

    // Friendly eyebrows
    const browGeo = new THREE.BoxGeometry(0.17, 0.038, 0.04);
    const browL = new THREE.Mesh(browGeo, hairMat);
    browL.position.set(-0.16, 0.21, 0.4);
    browL.rotation.z = 0.1;
    headGroup.add(browL);
    const browR = new THREE.Mesh(browGeo, hairMat);
    browR.position.set(0.16, 0.21, 0.4);
    browR.rotation.z = -0.1;
    headGroup.add(browR);

    // Big cheerful smile
    const smile = new THREE.Mesh(
      new THREE.TorusGeometry(0.135, 0.024, 10, 24, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 })
    );
    smile.position.set(0, -0.145, 0.39);
    smile.rotation.z = Math.PI;
    headGroup.add(smile);

    // Stylish textured black hair clusters
    const hairGroup = new THREE.Group();
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.475, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.54), hairMat);
    hairCap.position.y = 0.05;
    hairCap.rotation.x = -0.18;
    hairGroup.add(hairCap);

    const puffs: Array<[number, number, number, number]> = [
      [0, 0.46, 0.16, 0.22],
      [-0.22, 0.42, 0.14, 0.2],
      [0.2, 0.44, 0.12, 0.19],
      [-0.36, 0.28, 0.05, 0.18],
      [0.36, 0.3, 0.06, 0.17],
      [0.08, 0.52, -0.02, 0.21],
      [-0.14, 0.49, -0.08, 0.2],
      [0.25, 0.42, -0.14, 0.18],
      [0, 0.36, -0.34, 0.22],
      [-0.24, 0.3, -0.3, 0.19],
      [0.24, 0.3, -0.3, 0.18],
    ];
    puffs.forEach(([px, py, pz, pr]) => {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(pr, 16, 14), hairMat);
      puff.position.set(px, py, pz);
      hairGroup.add(puff);
    });
    headGroup.add(hairGroup);

    // Creative over-ear headphones resting around head
    const hpGroup = new THREE.Group();
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.51, 0.042, 12, 32, Math.PI * 1.12), darkMetalMat);
    band.rotation.z = -0.18;
    band.position.y = 0.08;
    hpGroup.add(band);

    const makeEarCup = (x: number) => {
      const cup = new THREE.Group();
      cup.position.set(x, -0.01, -0.02);
      cup.rotation.y = Math.PI / 2;
      const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.11, 20), darkMetalMat);
      cup.add(shell);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.13, 0.022, 10, 24),
        new THREE.MeshStandardMaterial({ color: 0x14b8a6, emissive: 0x14b8a6, emissiveIntensity: 0.65, roughness: 0.2 })
      );
      ring.position.y = x > 0 ? 0.056 : -0.056;
      ring.rotation.x = Math.PI / 2;
      cup.add(ring);
      return cup;
    };
    hpGroup.add(makeEarCup(-0.5));
    hpGroup.add(makeEarCup(0.5));
    headGroup.add(hpGroup);

    // === ARTICULATED ARMS ===
    const makeArm = (side: -1 | 1) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.56, 0.34, 0);
      const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.125, 0.42, 8, 16), hoodieMat);
      upper.position.y = -0.22;
      upper.castShadow = true;
      shoulder.add(upper);

      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.09, 14), tealMat);
      cuff.position.y = -0.44;
      shoulder.add(cuff);

      if (side === -1) {
        // Smartwatch on left wrist
        const watchStrap = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.018, 8, 18), darkMetalMat);
        watchStrap.rotation.x = Math.PI / 2;
        watchStrap.position.y = -0.49;
        shoulder.add(watchStrap);
        const watchFace = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 0.09, 0.03),
          new THREE.MeshStandardMaterial({ color: 0xccff00, emissive: 0xccff00, emissiveIntensity: 0.7, roughness: 0.1 })
        );
        watchFace.position.set(0, -0.49, 0.09);
        shoulder.add(watchFace);
      }

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 14), skinMat);
      hand.position.y = -0.55;
      shoulder.add(hand);

      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.07, 6, 10), skinMat);
      thumb.position.set(-side * 0.09, -0.53, 0.05);
      thumb.rotation.z = side * 0.6;
      shoulder.add(thumb);

      return shoulder;
    };

    const leftArm = makeArm(-1);
    const rightArm = makeArm(1);
    torsoGroup.add(leftArm, rightArm);

    // === ORBITING FLOATING PROPS ===
    const propsGroup = new THREE.Group();
    scene.add(propsGroup);

    const rocket = buildRocketProp();
    rocket.position.set(1.42, 2.38, 0.35);
    rocket.rotation.z = -0.45;
    propsGroup.add(rocket);

    const miniLaptop = buildMiniLaptop(maxAnisotropy);
    miniLaptop.position.set(-1.35, 1.55, 0.55);
    miniLaptop.rotation.set(0.15, 0.55, -0.06);
    propsGroup.add(miniLaptop);

    const miniCamera = buildCameraProp();
    miniCamera.position.set(1.38, 1.15, 0.6);
    miniCamera.rotation.set(0.1, -0.55, 0.08);
    propsGroup.add(miniCamera);

    // Floating decorative accent stars (InstancedMesh >20 confetti pieces for celebrate pose!)
    const starGeo = new THREE.OctahedronGeometry(0.09, 0);
    const starLime = new THREE.Mesh(starGeo, limeMat);
    starLime.position.set(-1.25, 2.65, -0.2);
    const starCyan = new THREE.Mesh(
      starGeo,
      new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x22d3ee, emissiveIntensity: 0.6, roughness: 0.25 })
    );
    starCyan.position.set(1.05, 2.85, -0.4);
    const starPurple = new THREE.Mesh(
      starGeo,
      new THREE.MeshStandardMaterial({ color: 0x7c3aed, emissive: 0x7c3aed, emissiveIntensity: 0.5, roughness: 0.25 })
    );
    starPurple.position.set(-1.55, 0.85, -0.35);
    propsGroup.add(starLime, starCyan, starPurple);

    // Confetti instanced mesh (visible mainly in 'celebrate' pose)
    const confettiCount = 36;
    const confettiGeo = new THREE.BoxGeometry(0.08, 0.04, 0.015);
    const confettiMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, metalness: 0.2 });
    const confettiMesh = new THREE.InstancedMesh(confettiGeo, confettiMat, confettiCount);
    const confettiData = Array.from({ length: confettiCount }, (_, i) => ({
      x: (Math.sin(i * 12.9898) * 1.9),
      y: 0.6 + ((i * 0.23) % 2.8),
      z: (Math.cos(i * 78.233) * 1.1),
      speed: 0.6 + (i % 5) * 0.18,
      phase: i * 0.7,
    }));
    const palette = [0xccff00, 0x2563eb, 0x14b8a6, 0x22d3ee, 0x7c3aed, 0xffffff];
    const tmpColor = new THREE.Color();
    for (let i = 0; i < confettiCount; i++) {
      tmpColor.setHex(palette[i % palette.length]);
      confettiMesh.setColorAt(i, tmpColor);
    }
    if (confettiMesh.instanceColor) confettiMesh.instanceColor.needsUpdate = true;
    confettiMesh.frustumCulled = false;
    scene.add(confettiMesh);

    const tmpMatrix = new THREE.Matrix4();
    const tmpEuler = new THREE.Euler();
    const tmpQuat = new THREE.Quaternion();
    const tmpScale = new THREE.Vector3(1, 1, 1);

    // Pointer tracking (disabled under prefers-reduced-motion)
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.tx = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.ty = THREE.MathUtils.clamp(ny, -1, 1);
    };
    if (!reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(container);

    let rafId = 0;
    let timerId = 0;
    let disposed = false;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let elapsed = 0;
    let lastTime = performance.now();

    const applyPoseImmediate = (dt: number) => {
      const currentPose = poseRef.current;
      const isPointing = pointRef.current;

      if (reducedMotion) {
        torsoGroup.position.y = 1.15;
        podiumRing.rotation.z = 0;
        headGroup.rotation.set(0, 0, 0);
        leftEye.pupilGroup.position.set(0, 0, 0.048);
        rightEye.pupilGroup.position.set(0, 0, 0.048);
        leftEye.eyelid.scale.y = 0.1;
        rightEye.eyelid.scale.y = 0.1;
        character.position.y = 0;
        if (currentPose === 'celebrate') {
          leftArm.rotation.set(0, 0, 2.55);
          rightArm.rotation.set(0, 0, -2.55);
        } else if (isPointing || currentPose === 'contact') {
          leftArm.rotation.set(-0.35, 0, 1.35);
          rightArm.rotation.set(0, 0, -0.22);
        } else if (currentPose === 'about') {
          leftArm.rotation.set(-0.85, 0, 0.35);
          rightArm.rotation.set(-0.85, 0, -0.35);
          miniLaptop.position.set(0, 1.12, 0.92);
          miniLaptop.rotation.set(0.08, 0, 0);
        } else if (currentPose === 'portfolio') {
          leftArm.rotation.set(0, 0, 0.28);
          rightArm.rotation.set(-0.65, 0, -1.15);
          miniCamera.position.set(0.82, 1.45, 0.72);
        } else if (currentPose === 'services') {
          leftArm.rotation.set(0, 0, 1.15);
          rightArm.rotation.set(0, 0, -1.15);
        } else {
          rightArm.rotation.set(-0.18, 0, 2.35);
          leftArm.rotation.set(0, 0, 0.22);
        }
        confettiMesh.visible = false;
        renderer.render(scene, camera);
        return;
      }

      // Smooth cursor damping
      pointer.x = THREE.MathUtils.damp(pointer.x, pointer.tx, 6, dt);
      pointer.y = THREE.MathUtils.damp(pointer.y, pointer.ty, 6, dt);

      torsoGroup.position.y = 1.15 + Math.sin(elapsed * 2.1) * 0.025;
      podiumRing.rotation.z = elapsed * 0.4;

      const lookX = isPointing ? -0.55 : pointer.x;
      const lookY = isPointing ? -0.25 : pointer.y;
      headGroup.rotation.y = THREE.MathUtils.damp(headGroup.rotation.y, lookX * 0.34, 5, dt);
      headGroup.rotation.x = THREE.MathUtils.damp(headGroup.rotation.x, -lookY * 0.18, 5, dt);

      const eyeOffsetX = lookX * 0.024;
      const eyeOffsetY = lookY * 0.018;
      leftEye.pupilGroup.position.x = eyeOffsetX;
      leftEye.pupilGroup.position.y = eyeOffsetY;
      rightEye.pupilGroup.position.x = eyeOffsetX;
      rightEye.pupilGroup.position.y = eyeOffsetY;

      const blinkCycle = elapsed % 4.2;
      const blinkAmt = blinkCycle > 4.02 ? Math.sin(((blinkCycle - 4.02) / 0.18) * Math.PI) : 0;
      leftEye.eyelid.scale.y = 0.1 + blinkAmt * 18;
      rightEye.eyelid.scale.y = 0.1 + blinkAmt * 18;

      if (currentPose === 'celebrate') {
        leftArm.rotation.z = THREE.MathUtils.damp(leftArm.rotation.z, 2.55 + Math.sin(elapsed * 6) * 0.18, 6, dt);
        rightArm.rotation.z = THREE.MathUtils.damp(rightArm.rotation.z, -2.55 - Math.sin(elapsed * 6) * 0.18, 6, dt);
        character.position.y = Math.abs(Math.sin(elapsed * 3.8)) * 0.14;
      } else if (isPointing || currentPose === 'contact') {
        leftArm.rotation.z = THREE.MathUtils.damp(leftArm.rotation.z, 1.35, 6, dt);
        leftArm.rotation.x = THREE.MathUtils.damp(leftArm.rotation.x, -0.35, 6, dt);
        rightArm.rotation.z = THREE.MathUtils.damp(rightArm.rotation.z, -0.22, 6, dt);
        rightArm.rotation.x = THREE.MathUtils.damp(rightArm.rotation.x, 0, 6, dt);
        character.position.y = THREE.MathUtils.damp(character.position.y, 0, 6, dt);
      } else if (currentPose === 'about') {
        leftArm.rotation.z = THREE.MathUtils.damp(leftArm.rotation.z, 0.35, 6, dt);
        leftArm.rotation.x = THREE.MathUtils.damp(leftArm.rotation.x, -0.85, 6, dt);
        rightArm.rotation.z = THREE.MathUtils.damp(rightArm.rotation.z, -0.35, 6, dt);
        rightArm.rotation.x = THREE.MathUtils.damp(rightArm.rotation.x, -0.85, 6, dt);
        miniLaptop.position.lerp(_targetVec.set(0, 1.12, 0.92), 0.1);
        miniLaptop.rotation.set(0.08, 0, 0);
      } else if (currentPose === 'portfolio') {
        leftArm.rotation.z = THREE.MathUtils.damp(leftArm.rotation.z, 0.28, 6, dt);
        rightArm.rotation.z = THREE.MathUtils.damp(rightArm.rotation.z, -1.15, 6, dt);
        rightArm.rotation.x = THREE.MathUtils.damp(rightArm.rotation.x, -0.65, 6, dt);
        miniCamera.position.lerp(_targetVec.set(0.82, 1.45, 0.72), 0.1);
      } else if (currentPose === 'services') {
        leftArm.rotation.z = THREE.MathUtils.damp(leftArm.rotation.z, 1.15, 6, dt);
        rightArm.rotation.z = THREE.MathUtils.damp(rightArm.rotation.z, -1.15 + Math.sin(elapsed * 2.5) * 0.12, 6, dt);
      } else {
        rightArm.rotation.z = THREE.MathUtils.damp(
          rightArm.rotation.z,
          2.35 + Math.sin(elapsed * 5.2) * 0.28,
          6,
          dt
        );
        rightArm.rotation.x = THREE.MathUtils.damp(rightArm.rotation.x, -0.18, 6, dt);
        leftArm.rotation.z = THREE.MathUtils.damp(leftArm.rotation.z, 0.22 + Math.sin(elapsed * 1.8) * 0.06, 6, dt);
        leftArm.rotation.x = THREE.MathUtils.damp(leftArm.rotation.x, 0, 6, dt);
      }

      if (currentPose !== 'about') {
        miniLaptop.position.y = 1.55 + Math.sin(elapsed * 1.9 + 1) * 0.12;
        miniLaptop.rotation.y = 0.52 + Math.sin(elapsed * 1.1) * 0.16;
      }
      if (currentPose !== 'portfolio') {
        miniCamera.position.y = 1.15 + Math.sin(elapsed * 2.2 + 2) * 0.11;
        miniCamera.rotation.y = -0.55 + Math.cos(elapsed * 1.2) * 0.18;
      }
      rocket.position.y = 2.38 + Math.sin(elapsed * 2.8) * 0.14;
      rocket.rotation.z = -0.45 + Math.sin(elapsed * 1.7) * 0.08;
      const flame = rocket.getObjectByName('rocketFlame');
      if (flame) {
        const s = 0.85 + Math.sin(elapsed * 22) * 0.2;
        flame.scale.set(1, s, 1);
      }

      starLime.rotation.y = elapsed * 1.4;
      starLime.position.y = 2.65 + Math.sin(elapsed * 2.1) * 0.12;
      starCyan.rotation.x = elapsed * 1.2;
      starCyan.position.y = 2.85 + Math.cos(elapsed * 1.9) * 0.1;
      starPurple.rotation.z = elapsed * 1.3;

      confettiMesh.visible = currentPose === 'celebrate';
      if (confettiMesh.visible) {
        for (let i = 0; i < confettiCount; i++) {
          const d = confettiData[i];
          const py = ((d.y - elapsed * d.speed) % 3.2 + 3.2) % 3.2 + 0.3;
          _targetVec.set(
            d.x + Math.sin(elapsed * 2 + d.phase) * 0.22,
            py,
            d.z + Math.cos(elapsed * 1.8 + d.phase) * 0.18
          );
          tmpEuler.set(elapsed * 2 + d.phase, elapsed * 3, d.phase);
          tmpQuat.setFromEuler(tmpEuler);
          tmpMatrix.compose(_targetVec, tmpQuat, tmpScale);
          confettiMesh.setMatrixAt(i, tmpMatrix);
        }
        confettiMesh.instanceMatrix.needsUpdate = true;
      }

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
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;
      applyPoseImmediate(dt);
      scheduleNext();
    };

    renderOnceRef.current = () => {
      if (!disposed) {
        applyPoseImmediate(0.016);
      }
    };

    // Observe theme attribute without recreating WebGLRenderer
    const themeObs = new MutationObserver(() => {
      if (disposed) return;
      applySceneTheme();
      if (reducedMotion || !isVisible || !isPageVisible) {
        applyPoseImmediate(0.016);
      }
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });

    // Pause animation loop when offscreen
    const io = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible === isVisible) return;
        isVisible = nextVisible;
        if (isVisible && isPageVisible && !reducedMotion) {
          lastTime = performance.now();
          scheduleNext();
        } else {
          cancelAnimationFrame(rafId);
          clearTimeout(timerId);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isVisible && isPageVisible && !reducedMotion) {
        lastTime = performance.now();
        scheduleNext();
      } else {
        cancelAnimationFrame(rafId);
        clearTimeout(timerId);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Draw initial frame immediately
    applyPoseImmediate(0.016);
    if (!reducedMotion) {
      scheduleNext();
    }

    return () => {
      disposed = true;
      renderOnceRef.current = null;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      themeObs.disconnect();
      io.disconnect();
      resizeObs.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (!reducedMotion) {
        window.removeEventListener('pointermove', onPointerMove);
      }
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeScene(scene);
      envTex.dispose();
      renderer.dispose();
    };
  }, []);

  if (fallback) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <svg viewBox="0 0 260 280" className="w-full max-w-[300px]" aria-label="Review Growth Partners Mascot">
          <defs>
            <linearGradient id="rgpHoodie" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#14B8A6" />
            </linearGradient>
          </defs>
          <ellipse cx="130" cy="252" rx="78" ry="16" fill="#14B8A6" opacity="0.22" />
          <rect x="78" y="138" width="104" height="92" rx="34" fill="url(#rgpHoodie)" />
          <text x="130" y="192" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800" fontFamily="Sora, sans-serif">
            RGP
          </text>
          <circle cx="130" cy="92" r="46" fill="#D9966B" />
          <path d="M84 88 C86 42, 174 42, 176 88 C162 68, 98 68, 84 88 Z" fill="#0E121C" />
          <circle cx="114" cy="92" r="6" fill="#0F172A" />
          <circle cx="146" cy="92" r="6" fill="#0F172A" />
          <path d="M114 112 Q130 126 146 112" stroke="#FFFFFF" strokeWidth="5" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return <div ref={mountRef} className={`relative w-full h-full ${className}`} aria-label="Interactive 3D RGP Brand Mascot" />;
}
