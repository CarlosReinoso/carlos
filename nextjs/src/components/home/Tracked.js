"use client";
// Home page pieces that need the browser: links that report clicks to GA4, and a click-to-play YouTube player
// (thumbnail first, the iframe loads only on click so the page stays fast).
import { useState } from "react";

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
