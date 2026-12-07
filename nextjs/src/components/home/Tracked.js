"use client";
// Home page pieces that need the browser: links that report clicks to GA4, and a click-to-play YouTube player
// (thumbnail first, the iframe loads only on click so the page stays fast).
import { useEffect, useState } from "react";

// The lessons' fade-up reveal: .hp-reveal elements get .in as they scroll into view. Only armed once JS runs
// (html.hp-anim), so the page is fully visible without JS or with reduced motion.
export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("hp-anim");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".hp-reveal").forEach((el) => io.observe(el));
    return () => { io.disconnect(); root.classList.remove("hp-anim"); };
  }, []);
  return null;
}

export function track(name, href) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "home_click", { link_name: name, link_url: href, transport_type: "beacon" });
  }
}

export function TrackedLink({ name, href, className, children, newTab = true }) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => track(name, href)}
      {...(newTab ? { target: "_blank", rel: "noopener" } : {})}
    >
      {children}
    </a>
  );
}

export function VideoPlayer({ id, title, thumb, name }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <div className="hp-video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button
      type="button"
      className="hp-video hp-video-btn"
      aria-label={`Play: ${title}`}
      onClick={() => {
        track(`play_${name}`, `https://youtu.be/${id}`);
        setPlaying(true);
      }}
    >
      <img src={thumb} alt={title} loading="eager" />
      <span className="hp-play" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z" /></svg>
      </span>
    </button>
  );
}
