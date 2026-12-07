"use client";
// Home hero background: the 37 s slow neural flight (public/home/hero-video/). 720p on desktop, 540p on phones,
// WebM (VP9) when the browser plays it, MP4 otherwise. Poster paints first; preload is metadata only.
// No autoplay for prefers-reduced-motion or Save-Data (poster stays), and a pause button (WCAG 2.2.2).
import { useEffect, useRef, useState } from "react";

// Files live on the school's Cloudflare Pages site (no bandwidth limit, cached a year at the edge and in the browser;
// versioned names, so a new cut = new name). Local dev reads the same files from public/home/hero-video/final/.
export const HERO_MEDIA =
  process.env.NODE_ENV === "production"
    ? "https://school.carlosreinoso.co.uk/media/hero/neural-v1"
    : "/home/hero-video/final/neural-v1";
const BASE = HERO_MEDIA;

export default function HeroVideo() {
  const ref = useRef(null);
  const [src, setSrc] = useState(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection && navigator.connection.saveData;
    if (reduce || saveData) { setPaused(true); return; }
    const size = matchMedia("(max-width: 760px)").matches ? "540" : "720";
    const webm = v.canPlayType('video/webm; codecs="vp9"') !== "";
    setSrc(`${BASE}-${size}.${webm ? "webm" : "mp4"}`);
  }, []);

  useEffect(() => {
    if (!src) return;
    ref.current.play().catch(() => setPaused(true));
  }, [src]);

  const toggle = () => {
    const v = ref.current;
    if (!src) {
      const webm = v.canPlayType('video/webm; codecs="vp9"') !== "";
      setSrc(`${BASE}-720.${webm ? "webm" : "mp4"}`); setPaused(false); return;
    }
    if (v.paused) { v.play(); setPaused(false); } else { v.pause(); setPaused(true); }
  };

  return (
    <>
      <div className="hp-hv-media" aria-hidden="true" style={{ backgroundImage: `url(${BASE}-poster.webp)` }}>
        <video ref={ref} src={src || undefined} poster={`${BASE}-poster.webp`} muted loop playsInline preload="metadata"
          tabIndex={-1} disablePictureInPicture />
        <div className="hp-hv-grain" />
      </div>
      <button type="button" className="hp-hv-pause" onClick={toggle} aria-label={paused ? "Play background video" : "Pause background video"}>
        {paused ? (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1" /><rect x="13.5" y="5" width="4" height="14" rx="1" /></svg>
        )}
      </button>
    </>
  );
}
