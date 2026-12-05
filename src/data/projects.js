// Source: github.com/lortaxy. Only facts visible on the repositories are used here.
// shape: "circle" | "bars" | "grid" | "arch"   (used when you have no screenshot)
// image: optional path to a screenshot, e.g. "/projects/amazon-project.webp" (put it in /public/projects)
export const projects = [
  {
    id: "desertwonders",
    repo: "lortaxy/desertwonders",
    title: "Desert Wonders",
    year: "",
    description: "Designed and developed a brand-new website for a camp located in Jordan's Wadi Rum Desert.",
    highlights: ["Built with React"],
    tech: ["React"],
    github: "https://github.com/lortaxy/desertwonders",
    demo: "https://wadirumdesertwonders.com/",
    image: "/projects/desertwonders.webp",
    color: "#E7A48F",
    shape: "arch",
  },
  {
    id: "pokemon-app",
    repo: "lortaxy/pokemon-app",
    title: "Pokémon App",
    year: "",
    description: "A simple yet functional Pokémon search application that allows users to search for Pokémon by either their Pokédex ID or name.",
    highlights: ["Built with HTML, CSS and JavaScript"],
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/lortaxy/pokemon-app",
    demo: "",
    image: "/projects/pokemon-app.webp",
    color: "#9FC5B0",
    shape: "circle",
  },
  {
    id: "amazon-project",
    repo: "lortaxy/amazon-project",
    title: "Amazon Storefront",
    year: "",
    description:
      "A multi-page e-commerce storefront in JavaScript, modelled on Amazon. It covers the shop front, checkout, order history and delivery tracking, with its own backend, data and tests folders.",
    highlights: [
      "Separate pages for shopping, checkout, orders and tracking",
      "Backend and data folders alongside the front end",
      "Includes a tests folder",
    ],
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/lortaxy/amazon-project",
    demo: "",
    image: "/projects/amazon-project.webp",
    color: "#F2B632",
    shape: "grid",
  },
];
