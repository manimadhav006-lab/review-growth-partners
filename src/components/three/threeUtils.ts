import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Detects software WebGL renderers (SwiftShader, llvmpipe, etc.) from the GPU string.
 * Used strictly to scale rendering cost (DPR, AA, shadows, loop pacing) while keeping scene content identical.
 */
export function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function createStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene
): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();
  return envTex;
}

export function createRadialShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 120);
  grad.addColorStop(0, 'rgba(3, 6, 18, 0.72)');
  grad.addColorStop(0.55, 'rgba(3, 6, 18, 0.28)');
  grad.addColorStop(1, 'rgba(3, 6, 18, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createRgpBadgeTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 256);

  // Subtle navy shield patch on royal hoodie
  ctx.fillStyle = '#0F172A';
  roundRect(ctx, 36, 36, 440, 184, 34);
  ctx.fill();

  ctx.strokeStyle = '#14B8A6';
  ctx.lineWidth = 8;
  roundRect(ctx, 36, 36, 440, 184, 34);
  ctx.stroke();

  // Rising growth bars
  ctx.fillStyle = '#2563EB';
  ctx.fillRect(92, 134, 24, 42);
  ctx.fillStyle = '#14B8A6';
  ctx.fillRect(126, 110, 24, 66);
  ctx.fillStyle = '#CCFF00';
  ctx.fillRect(160, 86, 24, 90);

  // Upward diagonal arrow
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(86, 174);
  ctx.lineTo(186, 78);
  ctx.stroke();

  // RGP bold mark
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 92px Sora, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('RGP', 216, 132);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createWebsiteScreenTexture(
  variant: 'build' | 'dashboard' | 'mobile' = 'build',
  maxAnisotropy = 4
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#090C14';
  ctx.fillRect(0, 0, 512, 320);

  // Top browser chrome
  ctx.fillStyle = '#151B2B';
  ctx.fillRect(0, 0, 512, 36);
  ['#EF4444', '#F59E0B', '#14B8A6'].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(22 + i * 20, 18, 5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#0F172A';
  roundRect(ctx, 110, 9, 280, 18, 6);
  ctx.fill();

  if (variant === 'dashboard') {
    ctx.fillStyle = '#111827';
    roundRect(ctx, 20, 54, 150, 92, 12);
    ctx.fill();
    roundRect(ctx, 182, 54, 150, 92, 12);
    ctx.fill();
    roundRect(ctx, 344, 54, 148, 92, 12);
    ctx.fill();

    // Accent bar inside cards
    ctx.fillStyle = '#2563EB';
    roundRect(ctx, 34, 72, 60, 10, 4);
    ctx.fill();
    ctx.fillStyle = '#14B8A6';
    roundRect(ctx, 196, 72, 74, 10, 4);
    ctx.fill();
    ctx.fillStyle = '#CCFF00';
    roundRect(ctx, 358, 72, 52, 10, 4);
    ctx.fill();

    // Main chart panel
    ctx.fillStyle = '#151B2B';
    roundRect(ctx, 20, 162, 472, 138, 14);
    ctx.fill();
    const bars = [42, 68, 55, 88, 74, 105, 96, 116];
    bars.forEach((h, i) => {
      ctx.fillStyle = i % 3 === 0 ? '#CCFF00' : i % 2 === 0 ? '#14B8A6' : '#2563EB';
      roundRect(ctx, 48 + i * 54, 282 - h, 30, h, 6);
      ctx.fill();
    });
  } else {
    // Hero headline blocks
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, 28, 66, 210, 26, 6);
    ctx.fill();
    ctx.fillStyle = '#14B8A6';
    roundRect(ctx, 28, 102, 165, 22, 6);
    ctx.fill();
    ctx.fillStyle = '#334155';
    roundRect(ctx, 28, 138, 220, 10, 4);
    ctx.fill();
    roundRect(ctx, 28, 156, 180, 10, 4);
    ctx.fill();
    ctx.fillStyle = '#CCFF00';
    roundRect(ctx, 28, 184, 112, 30, 15);
    ctx.fill();

    // Right preview visual block
    const grad = ctx.createLinearGradient(290, 62, 484, 210);
    grad.addColorStop(0, '#2563EB');
    grad.addColorStop(1, '#14B8A6');
    ctx.fillStyle = grad;
    roundRect(ctx, 290, 62, 194, 152, 16);
    ctx.fill();

    // Bottom 3 feature cards
    [0, 1, 2].forEach((i) => {
      ctx.fillStyle = '#151B2B';
      roundRect(ctx, 28 + i * 156, 236, 144, 62, 10);
      ctx.fill();
      ctx.fillStyle = ['#2563EB', '#14B8A6', '#CCFF00'][i];
      roundRect(ctx, 40 + i * 156, 250, 38, 8, 4);
      ctx.fill();
      ctx.fillStyle = '#475569';
      roundRect(ctx, 40 + i * 156, 268, 108, 7, 3);
      ctx.fill();
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Software-WebGL-friendly frame pacing (waits for GPU fence completion + 80ms yield).
 */
export function scheduleAfterDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  setTimer: (id: number) => void
) {
  const gl = renderer.getContext() as WebGL2RenderingContext;
  if (!gl || typeof gl.fenceSync !== 'function') {
    setTimer(window.setTimeout(cb, 90));
    return;
  }
  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  const poll = () => {
    const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
    if (state === gl.UNSIGNALED) {
      setTimer(window.setTimeout(poll, 8));
    } else {
      if (sync) gl.deleteSync(sync);
      setTimer(window.setTimeout(cb, 80));
    }
  };
  setTimer(window.setTimeout(poll, 8));
}

export function disposeScene(scene: THREE.Scene) {
  scene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (!m) return;
        for (const value of Object.values(m)) {
          if (value instanceof THREE.Texture) {
            value.dispose();
          }
        }
        m.dispose();
      });
    }
  });
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
