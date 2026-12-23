"use client";
import NewBadge from "@/components/home/NewBadge";
import { lessonUrl } from "../lessons.mjs";

const ICONS = {
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9l5.8 3.1-5.8 3.1Z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  web: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </svg>
  ),
};

function track(name, href) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "link_click", { link_name: name, link_url: href, transport_type: "beacon" });
  }
}

function linkProps(name, href) {
  return { href, target: "_blank", rel: "noopener", onClick: () => track(name, href) };
}

export default function LinkButton({ name, href, label, icon }) {
  return (
    <a {...linkProps(name, href)} className="lp-sbtn" aria-label={label}>
      {ICONS[icon]}
    </a>
  );
}

export function LessonCard({ lesson, isNew, tracking }) {
  const name = lesson.slug.replaceAll("-", "_");
  return (
    <article className="lp-feat" style={{ "--c": lesson.c }}>
      <img src={lesson.thumb} alt="" loading={isNew ? "eager" : "lazy"} />
      <div className="lp-details">
        <div className="lp-heading">
          <h2>{lesson.title}</h2>
          {isNew && <NewBadge />}
        </div>
        <p>{lesson.sub}</p>
        <div className="lp-actions">
          <a {...linkProps(`${name}_youtube`, `https://youtu.be/${lesson.video}`)}
            className="lp-watch" aria-label={`YouTube · ${lesson.title}`}>
            {ICONS.youtube} YouTube
          </a>
          <a {...linkProps(`${name}_lesson`, lessonUrl(lesson, tracking))}
            className="lp-lesson" aria-label={`Lesson + quiz · ${lesson.title}`}>
            Lesson + quiz
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}
