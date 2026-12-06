export const siteTitle = "Carlos Reinoso | AI Builders: free AI lessons";

export const siteDescription =
  "Go from using AI to building with it. Free visual AI lessons with quizzes, the History of AI documentary and the AI Builders community.";

export const metadataHome = {
  metadataBase: new URL("https://carlosreinoso.co.uk"),
  title: siteTitle,
  description: siteDescription,
  keywords:
    "AI Builders, learn AI, AI for beginners, AI fundamentals, what is AI, history of AI, AI course, free AI lessons",
  robots: "index, follow",
  icons: {
    icon: "/favicons/home.ico",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://carlosreinoso.co.uk",
    site_name: "Carlos Reinoso",
    images: [
      {
        url: "/home/lessons/history-of-ai.jpg",
        width: 1280,
        height: 720,
        alt: "The History of AI",
      },
    ],
    type: "website",
  },
};
