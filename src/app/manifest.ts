import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ayushi Diyora | Full Stack Developer",
    short_name: "Ayushi Diyora",
    description:
      "Portfolio of Ayushi Diyora, a Full Stack Developer specializing in React, Next.js, Node.js, and TypeScript.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0f172a",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
