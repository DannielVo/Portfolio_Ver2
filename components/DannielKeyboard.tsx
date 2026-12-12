'use client';

import { useEffect, useRef } from 'react';

interface KeyState {
  char: string;
  index: number;
  hover: number;
  press: number;
  pressVel: number;
  targetPress: number;
  poly: Array<{ x: number; y: number }>;
}

const LETTERS = ['D', 'A', 'N', 'N', 'I', 'E', 'L'];

export default function DannielKeyboard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const keys: KeyState[] = LETTERS.map((char, i) => ({
      char,
      index: i,
      hover: 0,
      press: 0,
      pressVel: 0,
      targetPress: 0,
      poly: [],
    }));

    let hoveredIndex = -1;
    let isVisible = true;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let entranceDone = reducedMotion;
    const entranceStart = performance.now() + 180;
    const timeouts: number[] = [];

    // Isometric basis vectors
    const U = { x: 0.875, y: 0.484 };
    const V = { x: 0.54, y: -0.56 };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const lerpColor = (hex1: string, hex2: string, t: number) => {
      const c1 = parseInt(hex1.slice(1), 16);
      const c2 = parseInt(hex2.slice(1), 16);
      const r = Math.round(lerp((c1 >> 16) & 255, (c2 >> 16) & 255, t));
      const g = Math.round(lerp((c1 >> 8) & 255, (c2 >> 8) & 255, t));
      const b = Math.round(lerp(c1 & 255, c2 & 255, t));
      return `rgb(${r},${g},${b})`;
    };

    const isoPoint = (
      origin: { x: number; y: number },
      u: number,
      v: number,
      z = 0
    ) => ({
      x: origin.x + u * U.x + v * V.x,
      y: origin.y + u * U.y + v * V.y - z,
    });

    const drawPoly = (
      pts: Array<{ x: number; y: number }>,
      fill: string | null,
      stroke: string | null = null,
      lw = 1
    ) => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        ctx.stroke();
      }
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(rect.width || 520, 260);
      const h = Math.round(w * 0.65);
      canvas.style.height = `${h}px`;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    };

    let logicalSize = resizeCanvas();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!entranceDone && now >= entranceStart) {
        const elapsed = (now - entranceStart) / 1000;
        let allFinished = true;
        keys.forEach((k, i) => {
          const start = i * 0.13;
          const dur = 0.28;
          if (elapsed >= start && elapsed <= start + dur) {
            const p = (elapsed - start) / dur;
            k.targetPress = Math.sin(p * Math.PI);
            allFinished = false;
          } else if (elapsed < start) {
            allFinished = false;
          } else {
            k.targetPress = 0;
          }
        });
        if (elapsed > 1.25 && allFinished) entranceDone = true;
      }

      keys.forEach((k, i) => {
        const targetHover = i === hoveredIndex ? 1 : 0;
        const hoverSpeed = dt / 0.16;
        k.hover += (targetHover - k.hover) * Math.min(1, hoverSpeed * 2.2);
        if (reducedMotion) {
          k.press = k.targetPress;
        } else {
          const stiffness = 260;
          const damping = 20;
          const force = (k.targetPress - k.press) * stiffness;
          k.pressVel = (k.pressVel + force * dt) * Math.exp(-damping * dt);
          k.press = Math.max(0, Math.min(1.15, k.press + k.pressVel * dt));
        }
      });

      const { w, h } = logicalSize;
      ctx.clearRect(0, 0, w, h);

      const scale = w / 520;
      const origin = { x: 46 * scale, y: 120 * scale };
      const pitch = 56 * scale;
      const keyW = 50 * scale;
      const keyD = 54 * scale;
      const keyH = 21 * scale;
      const taperU = 7.5 * scale;
      const taperV = 7.5 * scale;
      const basePad = 6 * scale;
      const baseH = 9 * scale;
      const totalU = 6 * pitch + keyW;

      const sh0 = isoPoint(origin, -basePad - 2 * scale, -basePad - 2 * scale, -baseH - 4 * scale);
      const sh1 = isoPoint(origin, totalU + basePad + 2 * scale, -basePad - 2 * scale, -baseH - 4 * scale);
      const sh2 = isoPoint(origin, totalU + basePad + 2 * scale, keyD + basePad + 2 * scale, -baseH - 4 * scale);
      const sh3 = isoPoint(origin, -basePad - 2 * scale, keyD + basePad + 2 * scale, -baseH - 4 * scale);
      drawPoly([sh0, sh1, sh2, sh3], 'rgba(4, 7, 9, 0.72)');

      const bTop0 = isoPoint(origin, -basePad, -basePad, 0);
      const bTop1 = isoPoint(origin, totalU + basePad, -basePad, 0);
      const bTop2 = isoPoint(origin, totalU + basePad, keyD + basePad, 0);
      const bTop3 = isoPoint(origin, -basePad, keyD + basePad, 0);
      const bBot0 = isoPoint(origin, -basePad, -basePad, -baseH);
      const bBot1 = isoPoint(origin, totalU + basePad, -basePad, -baseH);
      const bBot2 = isoPoint(origin, totalU + basePad, keyD + basePad, -baseH);

      drawPoly([bTop0, bTop1, bBot1, bBot0], '#111A1F', '#24343B', 1);
      drawPoly([bTop1, bTop2, bBot2, bBot1], '#1A262C', '#24343B', 1);
      drawPoly([bTop0, bTop1, bTop2, bTop3], '#223037', '#35434A', 1);

      keys.forEach((k, i) => {
        const u0 = i * pitch;
        const u1 = u0 + keyW;
        const v0 = 0;
        const v1 = keyD;
        const zOff = -k.press * (6.5 * scale);
        const zTop = keyH + zOff;
        const zBot = Math.max(-2 * scale, zOff);

        const b0 = isoPoint(origin, u0, v0, zBot);
        const b1 = isoPoint(origin, u1, v0, zBot);
        const b2 = isoPoint(origin, u1, v1, zBot);
        const b3 = isoPoint(origin, u0, v1, zBot);

        const t0 = isoPoint(origin, u0 + taperU, v0 + taperV, zTop);
        const t1 = isoPoint(origin, u1 - taperU, v0 + taperV, zTop);
        const t2 = isoPoint(origin, u1 - taperU, v1 - taperV, zTop);
        const t3 = isoPoint(origin, u0 + taperU, v1 - taperV, zTop);

        const activeMix = Math.min(1, Math.max(k.hover * 0.75, k.press));
        const topFill = lerpColor('#2A373D', '#233836', activeMix);
        const frontFill = lerpColor('#0E161B', '#122224', activeMix);
        const sideFill = lerpColor('#1F2B31', '#1D3030', activeMix);
        const borderCol = lerpColor('#35434A', '#91D8C0', activeMix);

        drawPoly([b3, b0, t0, t3], '#162026');
        drawPoly([b0, b1, t1, t0], frontFill, '#0A1014', 0.8);
        drawPoly([b1, b2, t2, t1], sideFill, '#162026', 0.8);
        drawPoly([t0, t1, t2, t3], topFill, borderCol, activeMix > 0.15 ? 1.4 : 1.0);

        k.poly = [t3, t2, b2, b1, b0, t0];

        const center = isoPoint(origin, u0 + keyW / 2, v0 + keyD / 2, zTop);
        ctx.save();
        ctx.translate(center.x, center.y);
        ctx.transform(U.x * 0.92, U.y * 0.92, -V.x * 0.92, -V.y * 0.92, 0, 0);
        ctx.font = `700 ${Math.round(21 * scale)}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = lerpColor('#EBF6F9', '#91D8C0', activeMix);
        ctx.fillText(k.char, 0, 1);
        ctx.restore();
      });

      if (isVisible) rafId = requestAnimationFrame(renderFrame);
    };

    const pointInPoly = (x: number, y: number, poly: Array<{ x: number; y: number }>) => {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const xi = poly[i].x;
        const yi = poly[i].y;
        const xj = poly[j].x;
        const yj = poly[j].y;
        const intersect =
          yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 0.0001) + xi;
        if (intersect) inside = !inside;
      }
      return inside;
    };

    const getCanvasPos = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const handleResize = () => {
      logicalSize = resizeCanvas();
      renderFrame(performance.now());
    };

    const handlePointerMove = (e: PointerEvent) => {
      const pos = getCanvasPos(e);
      hoveredIndex = -1;
      for (let i = keys.length - 1; i >= 0; i--) {
        if (keys[i].poly.length && pointInPoly(pos.x, pos.y, keys[i].poly)) {
          hoveredIndex = i;
          break;
        }
      }
    };

    const handlePointerLeave = () => {
      hoveredIndex = -1;
      keys.forEach((k) => {
        if (entranceDone) k.targetPress = 0;
      });
    };

    const handlePointerDown = (e: PointerEvent) => {
      const pos = getCanvasPos(e);
      for (let i = keys.length - 1; i >= 0; i--) {
        if (keys[i].poly.length && pointInPoly(pos.x, pos.y, keys[i].poly)) {
          keys[i].targetPress = 1;
          const id = window.setTimeout(() => {
            keys[i].targetPress = 0;
          }, 220);
          timeouts.push(id);
          break;
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const ch = e.key.toUpperCase();
      if (!LETTERS.includes(ch)) return;
      keys.forEach((k) => {
        if (k.char === ch) {
          k.targetPress = 1;
          const id = window.setTimeout(() => {
            k.targetPress = 0;
          }, 220);
          timeouts.push(id);
        }
      });
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('keydown', handleKeyDown);

    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(renderFrame);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.05 }
    );
    visObserver.observe(canvas);
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      timeouts.forEach((id) => clearTimeout(id));
      visObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="danniel-keyboard"
      tabIndex={0}
      role="application"
      aria-label="Interactive mechanical keyboard spelling DANNIEL. Click, tap, or focus and press D, A, N, I, E, or L keys to animate keycaps."
      className="w-full max-w-[520px] h-auto cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-[12px]"
      width={520}
      height={340}
    />
  );
}
