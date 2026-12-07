"use client";
// The lesson pages' hero background (school lessons, #net): drifting nodes joined when close, pulled towards the
// pointer. Same numbers and colours as the lessons. Used fixed behind /links and inside the home hero; still for
// reduced-motion users.
import { useEffect, useRef } from "react";

export default function NetBackground({ className = "lp-net" }) {
  const ref = useRef(null);
  useEffect(() => {
    const svg = ref.current;
    const LINK = 130, R = 180;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, ns = [], me = null, raf = 0, px = null, py = null;
    const size = () => {
      W = svg.clientWidth; H = svg.clientHeight; svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const want = Math.min(120, Math.round((W * H) / 11000));
      while (ns.length < want) ns.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4 });
      ns.length = want;
      for (const n of ns) { n.x = Math.min(n.x, W); n.y = Math.min(n.y, H); }
    };
    const frame = () => {
      me = px === null ? null : { x: px, y: py };
      for (const n of ns) {
        if (!reduce) { n.x += n.vx; n.y += n.vy; if (n.x < 0 || n.x > W) n.vx *= -1; if (n.y < 0 || n.y > H) n.vy *= -1; }
        if (me && !reduce) {
          const dx = me.x - n.x, dy = me.y - n.y, d = Math.hypot(dx, dy);
          if (d < R && d > 1) { const f = (d < 50 ? -1.2 : 0.6) * (1 - d / R); n.x += (dx / d) * f; n.y += (dy / d) * f; }
        }
      }
      let s = "";
      for (let i = 0; i < ns.length; i++) for (let j = i + 1; j < ns.length; j++) {
        const a = ns[i], b = ns[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) s += `<line x1="${a.x | 0}" y1="${a.y | 0}" x2="${b.x | 0}" y2="${b.y | 0}" opacity="${((1 - d / LINK) * 0.35).toFixed(2)}"/>`;
      }
      for (const n of ns) {
        let r = 3.5, o = 0.45;
        if (me) {
          const d = Math.hypot(me.x - n.x, me.y - n.y);
          if (d < R) { s += `<line class="hot" x1="${n.x | 0}" y1="${n.y | 0}" x2="${me.x}" y2="${me.y}" opacity="${(1 - d / R).toFixed(2)}"/>`; r = 3.5 + 3 * (1 - d / R); o = 0.45 + 0.55 * (1 - d / R); }
        }
        s += `<circle cx="${n.x | 0}" cy="${n.y | 0}" r="${r.toFixed(1)}" opacity="${o.toFixed(2)}"/>`;
      }
      if (me) s += `<circle class="me" cx="${me.x}" cy="${me.y}" r="10"/>`;
      svg.innerHTML = s;
      if (!reduce) raf = requestAnimationFrame(frame);
    };
    const onMove = (e) => { const b = svg.getBoundingClientRect(); px = e.clientX - b.left; py = e.clientY - b.top; };
    const onLeave = () => { px = null; };
    const onResize = () => { size(); if (reduce) frame(); };
    size(); frame();
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", onLeave); removeEventListener("resize", onResize); };
  }, []);
  return <svg ref={ref} className={className} aria-hidden="true" />;
}
