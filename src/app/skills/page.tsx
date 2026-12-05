import Link from "next/link";

import { getSkills } from "@/lib/skills";

export const metadata = {
  title: "Skills",
  description: "Technologies and skills represented in the My Personal Organizer storefront project.",
  alternates: { canonical: "/skills" },
};

export default async function SkillsPage() {
  const skills = await getSkills();
  const categories = [...new Set(skills.map((skill) => skill.category))];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">Skills in practice</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="font-display text-5xl">Information Technology Comnpnoents</h1>
          <p className="mt-4 max-w-2xl leading-7 text-muted">
            A snapshot of the skills used over the past month to build this
            storefront. The list is editable by an administrator.
          </p>
        </div>
        <Link href="/skills/admin" className="border border-line px-4 py-2 text-sm hover:border-ink">
          Manage skills
        </Link>
      </div>

      <div className="mt-10 space-y-10">
        {categories.map((category) => (
          <section key={category} aria-labelledby={`skills-${category}`}>
            <h2 id={`skills-${category}`} className="border-b border-line pb-3 font-display text-2xl">
              {category}
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skills.filter((skill) => skill.category === category).map((skill) => (
                <li key={skill.slug} className="border border-line bg-paper-2 p-5">
                  <h3 className="font-display text-xl">{skill.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{skill.description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
