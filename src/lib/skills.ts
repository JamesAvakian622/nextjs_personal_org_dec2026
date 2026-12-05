import { getDb } from "@/lib/mongodb";
import { seedSkills } from "@/lib/skills-data";
import type { Skill } from "@/lib/types";

type StoredSkill = Skill & { deleted?: boolean; updatedAt?: Date };

function mergeSkills(documents: StoredSkill[]): Skill[] {
  const skills = new Map(seedSkills.map((skill) => [skill.slug, skill]));

  for (const document of documents) {
    if (document.deleted) {
      skills.delete(document.slug);
    } else {
      skills.set(document.slug, {
        slug: document.slug,
        name: document.name,
        category: document.category,
        description: document.description,
      });
    }
  }

  return [...skills.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getSkills(): Promise<Skill[]> {
  try {
    const db = await getDb();
    if (!db) return seedSkills;

    const documents = await db
      .collection<StoredSkill>("skills")
      .find({})
      .sort({ name: 1 })
      .limit(100)
      .toArray();

    return mergeSkills(documents);
  } catch (error) {
    console.error("Could not load stored skills. Showing the bundled skills.", error);
    return seedSkills;
  }
}

export async function getSkillsForAdmin(): Promise<Skill[]> {
  const db = await getDb();
  if (!db) {
    throw new Error("Configure MONGODB_URI to manage skills.");
  }

  const documents = await db
    .collection<StoredSkill>("skills")
    .find({})
    .sort({ name: 1 })
    .limit(100)
    .toArray();

  return mergeSkills(documents);
}
