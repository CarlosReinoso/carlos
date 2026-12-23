// carlosreinoso.co.uk/links — link-in-bio page (Instagram, YouTube, etc.).
// Order: newest video first, then the school (A/B tested card, see SchoolCard.js). Every click is sent to Google Analytics as a "link_click" event
// (same GA4 property as the rest of the site and the school).
import LinkButton from "./LinkButton";
import NetBackground from "./NetBackground";
import SchoolCard from "./SchoolCard";
import { headers } from "next/headers";
import "./links.css";
import { FEATURED, recentLessons } from "../lessons.mjs";

export const metadata = {
  metadataBase: new URL("https://carlosreinoso.co.uk"),
  title: "Carlos Reinoso · Links",
  description: `${FEATURED.title} ${FEATURED.sub}. Free AI lessons by Carlos Reinoso.`,
  openGraph: { title: "Carlos Reinoso · Links", images: [FEATURED.thumb] },
};

const UTM = "utm_source=links&utm_medium=bio";

const LINKS = recentLessons.map((lesson, i) => ({
  name: `${lesson.slug.replaceAll("-", "_")}_youtube`,
  href: `https://youtu.be/${lesson.video}`,
  label: lesson.title,
  sub: lesson.sub,
  image: lesson.thumb,
  icon: "youtube",
  featured: true,
  isNew: i === 0,
  c: lesson.c,
}));

const SOCIAL = [
  { name: "youtube_channel", href: "https://www.youtube.com/@carlos.reinoso", icon: "youtube", label: "YouTube" },
  { name: "instagram", href: "https://www.instagram.com/carlos.reinoso_/", icon: "instagram", label: "Instagram" },
  { name: "website", href: `https://carlosreinoso.co.uk/?${UTM}`, icon: "web", label: "Website" },
];

export default function LinksPage({ searchParams }) {
  // A/B: ?ab=b|c previews a variant; otherwise middleware's 50/50 cookie assignment (x-ab-school header)
  const forced = searchParams?.ab;
  const variant = forced === "b" || forced === "c" ? forced : headers().get("x-ab-school") || "b";
  return (
    <main className="links-page">
      <NetBackground />
      <div className="lp-wrap">
        {/* avatar + name + tagline: one link back to the home page */}
        <a className="lp-home" href={`/?${UTM}`} aria-label="Carlos Reinoso: go to the home page">
          <img className="lp-avatar" src="/links/carlos.jpg" alt="" width="96" height="96" />
          <h1 className="lp-name">Carlos Reinoso</h1>
          <p className="lp-tag">Learn AI through the stories behind it</p>
        </a>

        <div className="lp-list">
          {LINKS.map((l) => (
            <LinkButton key={l.name} {...l} />
          ))}
          <SchoolCard variant={variant} />
        </div>

        <div className="lp-social">
          {SOCIAL.map((s) => (
            <LinkButton key={s.name} {...s} iconOnly />
          ))}
        </div>
      </div>
    </main>
  );
}
