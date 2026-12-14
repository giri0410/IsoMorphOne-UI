import { useEffect, useRef } from 'react';
import styles from './ParticleField.module.css';

/**
 * Interactive canvas background: a quiet, widely spaced field of dots that gathers into a ring
 * around the pointer, grows slightly and warms from navy to gold.
 *
 * - Listens on its parent element, so content placed on top keeps working.
 * - Pointer position is eased (like gsap.quickTo) so the ring trails the cursor smoothly.
 * - Pauses when off-screen or when the tab is hidden. Draws one still frame for reduced motion.
 * - No dependencies: plain requestAnimationFrame + canvas 2D.
 */

interface Props {
  /** Average distance between dots in CSS px. Larger = more spaced out. */
  spacing?: number;
  /** Radius of the ring the dots gather into, in CSS px. */
  ringRadius?: number;
  /** How far from the pointer dots are still pulled, in CSS px. */
  reach?: number;
  className?: string;
}

interface Dot {
  hx: number; hy: number; // home position
  x: number; y: number; // current position
  heat: number; // 0 = resting (navy), 1 = in the ring (gold)
  r: number; // resting radius
  phase: number; // drift offset
  gold: boolean; // a few dots are gold even at rest
}

const NAVY = [131, 153, 191]; // --navy-300
const GOLD = [212, 165, 55]; // --gold-500
const DEEP = [180, 134, 42]; // --gold-600

/** Opacity of resting dots, and how much opacity a dot gains on the ring. */
const REST_NAVY = 0.22;
const REST_GOLD = 0.32;
const RING_BOOST = 0.45;
/** How much a dot's radius grows on the ring. */
const RING_GROW = 1.2;

export function ParticleField({ spacing = 46, ringRadius = 190, reach = 400, className = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];

    // Pointer: target (raw) and eased position. strength fades the ring in and out.
    const pointer = { tx: 0, ty: 0, x: 0, y: 0, active: false, strength: 0 };

    const build = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Jittered grid gives an even but organic scatter.
      dots = [];
      for (let gy = spacing / 2; gy < height; gy += spacing) {
        for (let gx = spacing / 2; gx < width; gx += spacing) {
          const hx = gx + (Math.random() - 0.5) * spacing * 0.9;
          const hy = gy + (Math.random() - 0.5) * spacing * 0.9;
          dots.push({ hx, hy, x: hx, y: hy, heat: 0, r: 1.1 + Math.random() * 0.6, phase: Math.random() * Math.PI * 2, gold: Math.random() < 0.06 });
        }
      }
    };

    const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

    const circle = (d: Dot, t: number, r: number) => {
      // Gentle idle drift so the field never looks frozen.
      const x = d.x + (reduceMotion ? 0 : Math.sin(t * 0.6 + d.phase) * 1.2);
      const y = d.y + (reduceMotion ? 0 : Math.cos(t * 0.5 + d.phase) * 1.2);
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time / 1000;

      // Resting dots share two colours, so each colour is one path and one fill call.
      for (const gold of [false, true]) {
        ctx.beginPath();
        for (const d of dots) if (d.heat < 0.02 && d.gold === gold) circle(d, t, d.r);
        ctx.fillStyle = gold ? `rgba(212,165,55,${REST_GOLD})` : `rgba(131,153,191,${REST_NAVY})`;
        ctx.fill();
      }

      // Only dots near the pointer get individual colour and size.
      for (const d of dots) {
        if (d.heat < 0.02) continue;
        const c = d.gold ? mix(GOLD, DEEP, d.heat) : mix(NAVY, d.heat > 0.5 ? DEEP : GOLD, d.heat);
        ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${(d.gold ? REST_GOLD : REST_NAVY) + d.heat * RING_BOOST})`;
        ctx.beginPath();
        circle(d, t, d.r + d.heat * RING_GROW);
        ctx.fill();
      }
    };

    const step = (time: number) => {
      // Ease the pointer and the ring strength.
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.06;

      for (const d of dots) {
        let tx = d.hx;
        let ty = d.hy;
        let targetHeat = 0;

        if (pointer.strength > 0.01) {
          const vx = d.hx - pointer.x;
          const vy = d.hy - pointer.y;
          const dist = Math.hypot(vx, vy) || 0.0001;
          if (dist < reach) {
            // Pull toward the ring: dots inside are pushed out, dots outside are drawn in.
            const falloff = (1 - dist / reach) ** 2 * pointer.strength;
            const shift = (ringRadius - dist) * falloff;
            tx = d.hx + (vx / dist) * shift;
            ty = d.hy + (vy / dist) * shift;
            // Hottest right on the ring.
            targetHeat = Math.max(0, 1 - Math.abs(dist + shift - ringRadius) / 120) * pointer.strength;
          }
        }

        d.x += (tx - d.x) * 0.1;
        d.y += (ty - d.y) * 0.1;
        d.heat += (targetHeat - d.heat) * 0.1;
      }
      draw(time);
      frame = requestAnimationFrame(step);
    };

    let frame = 0;
    let visible = true;
    const start = () => { if (!frame && visible && !document.hidden && !reduceMotion) frame = requestAnimationFrame(step); };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
      if (!pointer.active) { pointer.x = pointer.tx; pointer.y = pointer.ty; }
      pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; };
    const onVisibility = () => (document.hidden ? stop() : start());

    build();
    draw(0);

    const resize = new ResizeObserver(() => { build(); draw(performance.now()); });
    resize.observe(host);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); else stop(); });
    io.observe(host);

    if (!reduceMotion) {
      host.addEventListener('pointermove', onMove);
      host.addEventListener('pointerleave', onLeave);
      document.addEventListener('visibilitychange', onVisibility);
      start();
    }

    return () => {
      stop();
      resize.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [spacing, ringRadius, reach]);

  return <canvas ref={canvasRef} className={`${styles.canvas} ${className}`} aria-hidden="true" />;
}
