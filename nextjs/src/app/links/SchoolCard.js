"use client";
// A/B test of the "AI Builders" link on /links (experiment "links_school_card", started 2026-12-07):
//   b = course progress dots, c = lesson thumbnails strip. The variant comes from the ab_links_school cookie, set 50/50
//   by src/middleware.js (preview either with /links?ab=b or ?ab=c).
// GA4: "ab_impression" once per page view, and the usual "link_click", both with experiment + variant params.
import { useEffect } from "react";

const EXPERIMENT = "links_school_card";
const HREF = "https://school.carlosreinoso.co.uk/?utm_source=links&utm_medium=bio";
const THUMBS = ["what-is-ai", "ai-in-everyday-life", "llms-agents-and-agi", "history-of-ai"];
const DOTS = ["#b9a0ff", "#7cc7ff", "#7ee0b0", "#ffcf7a"];

// gtag may not have loaded yet (GA loads after the page is interactive): queue on dataLayer, which gtag replays.
function gtag() {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") window.gtag(...arguments);
  else window.dataLayer.push(arguments);
}

const Cap = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 9.5 12 4l10 5.5-10 5.5L2 9.5Z" />
    <path d="M6 12v4.5c0 1.4 2.7 3 6 3s6-1.6 6-3V12" />
    <path d="M22 9.5V15" />
  </svg>
);
const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

let sentFor = null; // one impression per page load (React dev mode runs effects twice)

export default function SchoolCard({ variant }) {
  const v = variant === "c" ? "c" : "b";
  useEffect(() => {
    const key = `${location.pathname}${location.search}:${v}`;
    if (sentFor === key) return;
    sentFor = key;
    gtag("event", "ab_impression", { experiment: EXPERIMENT, variant: v });
  }, [v]);
  const onClick = () =>
    gtag("event", "link_click", {
      link_name: "ai_builders_school",
      link_url: HREF,
      experiment: EXPERIMENT,
      variant: v,
      transport_type: "beacon",
    });

  if (v === "c") {
    return (
      <a className="so-card so-c" href={HREF} target="_blank" rel="noopener" onClick={onClick} data-variant="c">
        <span className="so-row">
          <span className="so-ic"><Cap /></span>
          <span className="so-txt"><b>AI Builders</b><small>Free AI lessons + quizzes</small></span>
          <span className="so-arrow"><Arrow /></span>
        </span>
        <span className="so-thumbs">
          {THUMBS.map((t) => <img key={t} src={`/home/lessons/${t}.jpg`} alt="" loading="lazy" />)}
        </span>
      </a>
    );
  }
  return (
    <a className="so-card so-b" href={HREF} target="_blank" rel="noopener" onClick={onClick} data-variant="b">
      <span className="so-ic"><Cap /></span>
      <span className="so-txt">
        <b>AI Builders</b>
        <small>4 lessons · quizzes · community</small>
        <span className="so-dots">{DOTS.map((c) => <i key={c} style={{ "--c": c }} />)}</span>
      </span>
      <span className="so-arrow"><Arrow /></span>
    </a>
  );
}
