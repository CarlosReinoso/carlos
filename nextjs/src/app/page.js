// carlosreinoso.co.uk home: one job, get people into the AI Builders school or watching the lessons.
// Look = the school lessons (lesson 3 is the reference): hero network + glass plate, dotted glass cards tinted by --c,
// 3px line icons, uppercase eyebrows, fade-up reveals. Styles in ./home.css.
// Every click is sent to GA4 as a "home_click" event (link_name, link_url); playing the video sends play_<name>.
import { Reveal, TrackedLink, VideoPlayer } from "@/components/home/Tracked";
import HeroVideo from "@/components/home/HeroVideo";
import NeuralCursor from "@/components/home/NeuralCursor";
import "./home.css";

const UTM = "utm_source=website&utm_medium=home";
const SCHOOL = "https://school.carlosreinoso.co.uk";
const JOIN = `${SCHOOL}/?${UTM}`;
const CHANNEL = "https://www.youtube.com/@carlos.reinoso?sub_confirmation=1";

// lesson colours (school tokens): accent violet, cool blue, good green, warm amber
const C = { accent: "#b9a0ff", cool: "#7cc7ff", good: "#7ee0b0", warm: "#ffcf7a" };

const FEATURED = {
  id: "a-PdGWmCVgc",
  title: "What Is Machine Learning?",
  sub: "How a computer learns from examples, explained in 12 minutes",
  thumb: "/home/lessons/machine-learning.jpg",
};

const LESSONS = [
  { n: 1, c: C.accent, slug: "what-is-ai", video: "Y9CWlPbNCWI", title: "What Is AI?", sub: "What actually changed, explained simply", thumb: "/home/lessons/what-is-ai.jpg" },
  { n: 2, c: C.cool, slug: "ai-in-everyday-life", video: "fzn11P8YphA", title: "AI in Everyday Life", sub: "Spot the real AI inside the apps you use", thumb: "/home/lessons/ai-in-everyday-life.jpg" },
  { n: 3, c: C.good, slug: "llms-agents-and-agi", video: "ZAVcCuQjYgI", title: "LLMs, Agents and AGI", sub: "How chatbots became agents, and the AGI debate", thumb: "/home/lessons/llms-agents-and-agi.jpg" },
  { n: 4, c: C.warm, slug: "history-of-ai", video: "2-F3jzTTqSU", title: "The History of AI", sub: "The people who didn't quit", thumb: "/home/lessons/history-of-ai.jpg" },
  { n: 5, c: C.accent, slug: "machine-learning", video: "a-PdGWmCVgc", title: "What Is Machine Learning?", sub: "How a computer learns from examples", thumb: "/home/lessons/machine-learning.jpg" },
];

// Icons drawn like the lessons' #li-* set: 72×72 canvas, 3px round line, coloured by --c, soft duotone fill.
const Icon = ({ children }) => (
  <svg className="hp-icon" viewBox="0 0 72 72" aria-hidden="true">
    {children}
  </svg>
);
const ICONS = {
  lesson: (
    <Icon>
      <rect className="fl" x="10" y="14" width="52" height="36" rx="6" />
      <path d="M31 25v14l12-7z" />
      <path d="M24 60h24M36 50v10" />
    </Icon>
  ),
  path: (
    <Icon>
      <circle className="fl" cx="16" cy="56" r="6" />
      <circle className="fl" cx="56" cy="16" r="6" />
      <path d="M22 56h18a10 10 0 0 0 0-20H32a10 10 0 0 1 0-20h18" />
    </Icon>
  ),
  help: (
    <Icon>
      <path className="fl" d="M12 18a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H32l-12 10V48h-2a6 6 0 0 1-6-6z" />
      <path d="M28 26a8 8 0 1 1 10 7.7c-1.3.4-2 1.4-2 2.6V38M36 43v.5" />
    </Icon>
  ),
};

const PERKS = [
  { c: C.accent, icon: "lesson", t: "Visual lessons + quizzes", d: "Every video has an interactive lesson page and a quiz, so it actually sticks." },
  { c: C.cool, icon: "path", t: "A clear path", d: "From “what is AI?” to building your own AI tools, one step at a time." },
  { c: C.good, icon: "help", t: "Help from me", d: "Ask questions, share what you're building and learn with other builders." },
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
      <Reveal />

      {/* Hero (same as the lessons: network behind a glass plate) */}
      <section className="hp-hero hp-hero-video">
        <HeroVideo />
        <NeuralCursor />
        <div className="hp-hero-content">
          <span className="hp-by">
            <img src="/links/carlos.jpg" alt="" width="28" height="28" /> Carlos Reinoso <i /> AI Builders
          </span>
          <h1 className="hp-title hp-title-video">
            Go from using AI
            <br />
            <span className="hp-grad">to building with it</span>
          </h1>
          <p className="hp-lead">
            Short visual lessons that explain how AI really works, with a quiz for each one and a community to build
            alongside.
          </p>
          {/* lesson 3's capsule control: dark gradient pill + sheen, play button with ring, violet "on" button */}
          <div className="hp-capsule">
            <a href="#latest" className="hp-cap-btn hp-cap-watch">
              <span className="hp-cap-play" aria-hidden="true">
                <svg className="hp-cap-ring" viewBox="0 0 60 60"><circle pathLength="1" cx="30" cy="30" r="28" /></svg>
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5Z" /></svg>
              </span>
              Watch the latest lesson
            </a>
            <TrackedLink name="hero_join_school" href={JOIN} className="hp-cap-btn hp-cap-on">
              Join AI Builders, free <ArrowIcon />
            </TrackedLink>
          </div>
        </div>
        <a href="#latest" className="hp-scroll">Scroll to start ↓</a>
      </section>

      {/* Latest video */}
      <section id="latest" className="hp-section">
        <p className="hp-eyebrow hp-reveal">
          Latest lesson <span className="hp-new">NEW</span>
        </p>
        <h2 className="hp-h2 hp-reveal">{FEATURED.title}</h2>
        <p className="hp-sub hp-reveal">{FEATURED.sub}</p>
        <div className="hp-glass hp-video-frame hp-reveal hp-d1" style={{ "--c": C.accent }}>
          <VideoPlayer id={FEATURED.id} title={FEATURED.title} thumb={FEATURED.thumb} name="featured_machine_learning" />
        </div>
        <div className="hp-after-video hp-reveal hp-d2">
          <TrackedLink
            name="featured_lesson_page"
            href={`${SCHOOL}/learn/ai-fundamentals/machine-learning/?${UTM}`}
            className="hp-btn hp-btn-main"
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
        <p className="hp-eyebrow hp-reveal">The free course</p>
        <h2 className="hp-h2 hp-reveal">AI Fundamentals</h2>
        <p className="hp-sub hp-reveal">Watch in order, or jump to what you need.</p>
        <div className="hp-lessons">
          {LESSONS.map((l, i) => (
            <article key={l.slug} className={`hp-glass hp-lesson hp-reveal hp-d${i % 4}`} style={{ "--c": l.c }}>
              <TrackedLink name={`lesson_${l.n}_thumb`} href={`https://youtu.be/${l.video}`} className="hp-lesson-thumb">
                <img src={l.thumb} alt={l.title} loading="lazy" />
              </TrackedLink>
              <div className="hp-lesson-body">
                <span className="hp-chip">Lesson {l.n}</span>
                <h3>{l.title}</h3>
                <p>{l.sub}</p>
                <div className="hp-lesson-links">
                  <TrackedLink name={`lesson_${l.n}_watch`} href={`https://youtu.be/${l.video}`}>
                    <YouTubeIcon /> Watch
                  </TrackedLink>
                  <TrackedLink name={`lesson_${l.n}_quiz`} href={`${SCHOOL}/learn/ai-fundamentals/${l.slug}/?${UTM}`}>
                    Lesson + quiz <ArrowIcon />
                  </TrackedLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why join: the lessons' join card */}
      <section className="hp-section hp-join hp-reveal">
        <span className="hp-free">Free</span>
        <h2 className="hp-h2">Why join AI Builders?</h2>
        <ul className="hp-perks">
          {PERKS.map((p, i) => (
            <li key={p.t} className={`hp-perk hp-reveal hp-d${i + 1}`} style={{ "--c": p.c }}>
              {ICONS[p.icon]}
              <strong>{p.t}</strong>
              <span>{p.d}</span>
            </li>
          ))}
        </ul>
        <TrackedLink name="bottom_join_school" href={JOIN} className="hp-btn hp-btn-main hp-btn-big">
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
