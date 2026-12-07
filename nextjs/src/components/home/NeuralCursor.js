"use client";
// Hero-only cursor: a small glowing node with a ring, leaving a short-lived "neural residue" behind it. Every
// ~30 px of movement drops a node; nodes link to the previous one and to the cursor, then fade out over ~1.4 s.
// Over links and buttons the system pointer comes back and the node hides. Off for touch screens and
// prefers-reduced-motion (normal cursor). Drawn on one canvas, and the loop sleeps once the trail has faded.
import { useEffect, useRef } from "react";

const VIOLET = [185, 160, 255];
const BLUE = [124, 199, 255];
const LIFE = 1400; // ms
const STEP = 30; // px between dropped nodes
const MAX = 42;

export default function NeuralCursor() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas.parentElement;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    hero.classList.add("hp-nc-on");
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, dpr = 1, raf = 0, running = false;
    let me = null, last = null, overLink = false, ring = 1;
    const nodes = [];

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = hero.clientWidth; H = hero.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
    const mix = (t) => VIOLET.map((v, i) => Math.round(v + (BLUE[i] - v) * t));

    const frame = (now) => {
      ctx.clearRect(0, 0, W, H);
      for (let i = nodes.length - 1; i >= 0; i--) if (now - nodes[i].t > LIFE) nodes.splice(i, 1);
      // links: each node to the next one, and to the cursor when close
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i], a = 1 - (now - n.t) / LIFE;
        n.x += n.vx; n.y += n.vy;
        const nb = nodes[i + 1] || (me && !overLink ? me : null);
        if (nb) {
          ctx.strokeStyle = rgba(mix(i / MAX), 0.38 * a);
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(nb.x, nb.y); ctx.stroke();
        }
        const j = nodes[i + 3];
        if (j) {
          ctx.strokeStyle = rgba(BLUE, 0.12 * a);
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(j.x, j.y); ctx.stroke();
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i], a = 1 - (now - n.t) / LIFE, c = mix(i / MAX);
        ctx.fillStyle = rgba(c, 0.85 * a);
        ctx.shadowColor = rgba(c, 0.9 * a); ctx.shadowBlur = 8;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * (0.6 + 0.4 * a), 0, Math.PI * 2); ctx.fill();
      }
      ctx.shadowBlur = 0;
      // the cursor node + ring
      ring += ((overLink ? 0 : 1) - ring) * 0.2;
      if (me && ring > 0.02) {
        ctx.fillStyle = rgba([238, 242, 250], 0.95 * ring);
        ctx.shadowColor = rgba(VIOLET, 0.9); ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.arc(me.x, me.y, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = rgba(VIOLET, 0.55 * ring); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(me.x, me.y, 13, 0, Math.PI * 2); ctx.stroke();
      }
      if (nodes.length || (me && ring > 0.02)) raf = requestAnimationFrame(frame);
      else running = false;
    };
    const wake = () => { if (!running) { running = true; raf = requestAnimationFrame(frame); } };

    const onMove = (e) => {
      const b = hero.getBoundingClientRect();
      me = { x: e.clientX - b.left, y: e.clientY - b.top };
      overLink = !!e.target.closest("a, button");
      if (!last || Math.hypot(me.x - last.x, me.y - last.y) > STEP) {
        nodes.push({ x: me.x, y: me.y, t: performance.now(), r: 1.6 + Math.random() * 1.6,
          vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25 });
        if (nodes.length > MAX) nodes.shift();
        last = { ...me };
      }
      wake();
    };
    const onLeave = () => { me = null; last = null; wake(); };

    size();
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      hero.classList.remove("hp-nc-on");
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", size);
    };
  }, []);
  return <canvas ref={ref} className="hp-nc" aria-hidden="true" />;
}
