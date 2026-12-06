// carlosreinoso.co.uk home: one job, get people into the AI Builders school or watching the lessons.
// Every click is sent to GA4 as a "home_click" event (link_name, link_url); playing the video sends play_<name>.
import { TrackedLink, VideoPlayer } from "@/components/home/Tracked";
import "./home.css";

const UTM = "utm_source=website&utm_medium=home";
const SCHOOL = "https://school.carlosreinoso.co.uk";
const JOIN = `${SCHOOL}/?${UTM}`;
const CHANNEL = "https://www.youtube.com/@carlos.reinoso?sub_confirmation=1";

const FEATURED = {
  id: "2-F3jzTTqSU",
  title: "The History of AI",
  sub: "The hype, the two AI winters and the long road to deep learning",
  thumb: "/home/lessons/history-of-ai.jpg",
};

const LESSONS = [
  {
    n: 1,
    slug: "what-is-ai",
    video: "Y9CWlPbNCWI",
    title: "What Is AI?",
    sub: "What actually changed, explained simply",
    thumb: "/home/lessons/what-is-ai.jpg",
  },
  {
    n: 2,
    slug: "ai-in-everyday-life",
    video: "fzn11P8YphA",
    title: "AI in Everyday Life",
    sub: "Spot the real AI inside the apps you use",
    thumb: "/home/lessons/ai-in-everyday-life.jpg",
  },
  {
    n: 3,
    slug: "llms-agents-and-agi",
    video: "ZAVcCuQjYgI",
    title: "LLMs, Agents and AGI",
    sub: "How chatbots became agents, and the AGI debate",
    thumb: "/home/lessons/llms-agents-and-agi.jpg",
  },
  {
    n: 4,
    slug: "history-of-ai",
    video: "2-F3jzTTqSU",
    title: "The History of AI",
    sub: "The people who didn't quit",
    thumb: "/home/lessons/history-of-ai.jpg",
  },
];

const PERKS = [
  ["Visual lessons + quizzes", "Every video has an interactive lesson page and a quiz, so it actually sticks."],
  ["A clear path", "From “what is AI?” to building your own AI tools, one step at a time."],
  ["Help from me", "Ask questions, share what you're building and learn with other builders."],
];

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.1V8.9l5.8 3.1-5.8 3.1Z" />
  </svg>
);

export default function HomePage() {
  return (
    <main className="hp">
      {/* Hero */}
      <section className="hp-hero">
        <img className="hp-avatar" src="/links/carlos.jpg" alt="Carlos Reinoso" width="88" height="88" />
        <p className="hp-kicker">AI Builders · free AI school</p>
        <h1 className="hp-title">
          Go from <em>using</em> AI to <em>building</em> with it
        </h1>
        <p className="hp-lead">
          Short visual lessons that explain how AI really works, with a quiz for each one and a community to build
          alongside. Start free today.
        </p>
        <div className="hp-ctas">
          <TrackedLink name="hero_join_school" href={JOIN} className="hp-btn hp-btn-gold">
            Join AI Builders, free <ArrowIcon />
          </TrackedLink>
          <a href="#latest" className="hp-btn hp-btn-ghost">
            Watch the latest lesson
          </a>
        </div>
      </section>

      {/* Latest video */}
      <section id="latest" className="hp-section">
        <h2 className="hp-h2">
          <span className="hp-new">NEW</span> {FEATURED.title}
        </h2>
        <p className="hp-sub">{FEATURED.sub}</p>
        <VideoPlayer id={FEATURED.id} title={FEATURED.title} thumb={FEATURED.thumb} name="featured_history_of_ai" />
        <div className="hp-after-video">
          <TrackedLink
            name="featured_lesson_page"
            href={`${SCHOOL}/learn/ai-fundamentals/history-of-ai/?${UTM}`}
            className="hp-btn hp-btn-gold"
          >
            Take the lesson + quiz <ArrowIcon />
          </TrackedLink>
          <TrackedLink name="featured_subscribe" href={CHANNEL} className="hp-btn hp-btn-ghost">
            <YouTubeIcon /> Subscribe on YouTube
          </TrackedLink>
        </div>
      </section>

      {/* Course */}
      <section className="hp-section">
        <h2 className="hp-h2">AI Fundamentals</h2>
        <p className="hp-sub">The free course. Watch in order, or jump to what you need.</p>
        <div className="hp-lessons">
          {LESSONS.map((l) => (
            <article key={l.slug} className="hp-lesson">
              <TrackedLink name={`lesson_${l.n}_thumb`} href={`https://youtu.be/${l.video}`} className="hp-lesson-thumb">
                <img src={l.thumb} alt={l.title} loading="lazy" />
                <span className="hp-lesson-n">Lesson {l.n}</span>
              </TrackedLink>
              <div className="hp-lesson-body">
                <h3>{l.title}</h3>
                <p>{l.sub}</p>
                <div className="hp-lesson-links">
                  <TrackedLink name={`lesson_${l.n}_watch`} href={`https://youtu.be/${l.video}`}>
                    <YouTubeIcon /> Watch
                  </TrackedLink>
                  <TrackedLink
                    name={`lesson_${l.n}_quiz`}
                    href={`${SCHOOL}/learn/ai-fundamentals/${l.slug}/?${UTM}`}
                  >
                    Lesson + quiz <ArrowIcon />
                  </TrackedLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why join */}
      <section className="hp-section hp-join">
        <h2 className="hp-h2">Why join AI Builders?</h2>
        <ul className="hp-perks">
          {PERKS.map(([t, d]) => (
            <li key={t}>
              <strong>{t}</strong>
              <span>{d}</span>
            </li>
          ))}
        </ul>
        <TrackedLink name="bottom_join_school" href={JOIN} className="hp-btn hp-btn-gold hp-btn-big">
          Join AI Builders, it&apos;s free <ArrowIcon />
        </TrackedLink>
        <p className="hp-fine">Want more? AI Builders Pro adds weekly Q&amp;A and reviews of what you&apos;re building.</p>
      </section>

      <footer className="hp-foot">
        <TrackedLink name="footer_youtube" href={CHANNEL}>YouTube</TrackedLink>
        <TrackedLink name="footer_instagram" href="https://www.instagram.com/carlos.reinoso_/">Instagram</TrackedLink>
        <TrackedLink name="footer_linkedin" href="https://www.linkedin.com/in/carlos-reinoso-bless/">LinkedIn</TrackedLink>
        <TrackedLink name="footer_email" href="mailto:hello@carlosreinoso.co.uk" newTab={false}>Email</TrackedLink>
      </footer>
    </main>
  );
}
