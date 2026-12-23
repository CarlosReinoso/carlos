// Append each published lesson once. The home page and bio page share this order.
// lesson colours (school tokens): accent violet, cool blue, good green, warm amber
export const C = { accent: "#b9a0ff", cool: "#7cc7ff", good: "#7ee0b0", warm: "#ffcf7a" };

export const LESSONS = [
  { n: 1, c: C.accent, slug: "what-is-ai", video: "Y9CWlPbNCWI", title: "What Is AI?", sub: "What actually changed, explained simply", thumb: "/home/lessons/what-is-ai.jpg" },
  { n: 2, c: C.cool, slug: "ai-in-everyday-life", video: "fzn11P8YphA", title: "AI in Everyday Life", sub: "Spot the real AI inside the apps you use", thumb: "/home/lessons/ai-in-everyday-life.jpg" },
  { n: 3, c: C.good, slug: "llms-agents-and-agi", video: "ZAVcCuQjYgI", title: "LLMs, Agents and AGI", sub: "How chatbots became agents, and the AGI debate", thumb: "/home/lessons/llms-agents-and-agi.jpg" },
  { n: 4, c: C.warm, slug: "history-of-ai", video: "2-F3jzTTqSU", title: "The History of AI", sub: "The people who didn't quit", thumb: "/home/lessons/history-of-ai.jpg" },
  { n: 5, c: C.accent, slug: "machine-learning", video: "a-PdGWmCVgc", title: "What Is Machine Learning?", sub: "How a computer learns from examples", thumb: "/home/lessons/machine-learning.jpg" },
  { n: 6, c: C.cool, slug: "deep-learning", video: "582VW5_5HqY", title: "What Is Deep Learning?", sub: "How neural networks learn to spot a face, explained in 15 minutes", thumb: "/home/lessons/deep-learning.jpg" },
];

export const FEATURED = LESSONS[LESSONS.length - 1];
export const recentLessons = LESSONS.slice(-3).reverse();

export function lessonUrl(lesson, tracking) {
  return `https://school.carlosreinoso.co.uk/learn/ai-fundamentals/${lesson.slug}/?${tracking}`;
}
