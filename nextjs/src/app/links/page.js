// carlosreinoso.co.uk/links — link-in-bio page (Instagram, YouTube, etc.).
// Order: newest video first, then the school. Every click is sent to Google Analytics as a "link_click" event
// (same GA4 property as the rest of the site and the school).
import LinkButton from "./LinkButton";
import NetBackground from "./NetBackground";
import "./links.css";

export const metadata = {
  metadataBase: new URL("https://carlosreinoso.co.uk"),
  title: "Carlos Reinoso · Links",
  description: "The History of AI documentary, free AI lessons and everything else Carlos makes.",
  openGraph: { title: "Carlos Reinoso · Links", images: ["/links/history-of-ai.jpg"] },
};

const UTM = "utm_source=links&utm_medium=bio";

const LINKS = [
  {
    name: "history_of_ai_youtube",
    href: "https://youtu.be/2-F3jzTTqSU",
    label: "The History of AI",
    sub: "Full documentary on YouTube",
    image: "/links/history-of-ai.jpg",
    icon: "youtube",
    featured: true,
  },
  {
    name: "ai_builders_school",
    href: `https://school.carlosreinoso.co.uk/?${UTM}`,
    label: "AI Builders",
    sub: "Free AI lessons + quizzes",
    icon: "school",
  },
];

const SOCIAL = [
  { name: "youtube_channel", href: "https://www.youtube.com/@carlos.reinoso", icon: "youtube", label: "YouTube" },
  { name: "instagram", href: "https://www.instagram.com/carlos.reinoso_/", icon: "instagram", label: "Instagram" },
  { name: "website", href: `https://carlosreinoso.co.uk/?${UTM}`, icon: "web", label: "Website" },
];

export default function LinksPage() {
  return (
    <main className="links-page">
      <NetBackground />
      <div className="lp-wrap">
        <img className="lp-avatar" src="/links/carlos.jpg" alt="Carlos Reinoso" width="96" height="96" />
        <h1 className="lp-name">Carlos Reinoso</h1>
        <p className="lp-tag">Learn AI through the stories behind it</p>

        <div className="lp-list">
          {LINKS.map((l) => (
            <LinkButton key={l.name} {...l} />
          ))}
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
