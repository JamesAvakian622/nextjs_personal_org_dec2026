import type { Skill } from "@/lib/types";

export const seedSkills: Skill[] = [
  {
    slug: "nextjs",
    name: "Next.js App Router",
    category: "Frontend",
    description: "Server-rendered storefront pages, layouts, and metadata.",
  },
  {
    slug: "react",
    name: "React",
    category: "Frontend",
    description: "Interactive product browsing and reusable UI components.",
  },
  {
    slug: "typescript",
    name: "TypeScript",
    category: "Frontend",
    description: "Typed data models and safer application logic.",
  },
  {
    slug: "tailwind-css",
    name: "Tailwind CSS",
    category: "Styling",
    description: "Responsive layouts and a persistent light/dark theme.",
  },
  {
    slug: "clerk",
    name: "Clerk",
    category: "Authentication",
    description: "Sign-in, user profiles, and server-checked admin access.",
  },
  {
    slug: "mongodb",
    name: "MongoDB",
    category: "Data",
    description: "Product catalog, customer orders, and editable skills.",
  },
  {
    slug: "seo",
    name: "SEO & structured data",
    category: "SEO",
    description: "Route metadata, JSON-LD, and XML/HTML sitemaps.",
  },
];
