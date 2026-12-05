"use server";

import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

import { getDb } from "@/lib/mongodb";
import { seedSkills } from "@/lib/skills-data";

export type SkillActionState = {
  message: string;
  success: boolean;
} | null;

async function isAdmin() {
  const user = await currentUser();
  return user?.privateMetadata?.role === "admin";
}

function readSkill(formData: FormData) {
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const name = String(formData.get("name") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
    name.length < 2 ||
    name.length > 80 ||
    category.length < 2 ||
    category.length > 40 ||
    description.length < 5 ||
    description.length > 240
  ) {
    return null;
  }

  return { slug, name, category, description };
}

export async function saveSkillAction(
  _previousState: SkillActionState,
  formData: FormData,
): Promise<SkillActionState> {
  if (!(await isAdmin())) {
    return { message: "Only a Clerk admin can manage skills.", success: false };
  }

  const skill = readSkill(formData);
  if (!skill) {
    return {
      message: "Enter a valid slug, name, category, and description.",
      success: false,
    };
  }

  const db = await getDb();
  if (!db) {
    return { message: "Configure MONGODB_URI before saving skills.", success: false };
  }

  await db.collection("skills").updateOne(
    { slug: skill.slug },
    {
      $set: { ...skill, deleted: false, updatedAt: new Date() },
    },
    { upsert: true },
  );
  revalidatePath("/skills");
  revalidatePath("/skills/admin");
  return { message: "Skill saved.", success: true };
}

export async function createSkillAction(
  _previousState: SkillActionState,
  formData: FormData,
): Promise<SkillActionState> {
  if (!(await isAdmin())) {
    return { message: "Only a Clerk admin can manage skills.", success: false };
  }

  const skill = readSkill(formData);
  if (!skill) {
    return {
      message: "Enter a valid slug, name, category, and description.",
      success: false,
    };
  }

  const db = await getDb();
  if (!db) {
    return { message: "Configure MONGODB_URI before creating skills.", success: false };
  }

  if (
    seedSkills.some((seed) => seed.slug === skill.slug) ||
    (await db.collection("skills").findOne({ slug: skill.slug }))
  ) {
    return { message: "That slug is already in use.", success: false };
  }

  await db.collection("skills").insertOne({
    ...skill,
    deleted: false,
    updatedAt: new Date(),
  });
  revalidatePath("/skills");
  revalidatePath("/skills/admin");
  return { message: "Skill added.", success: true };
}

export async function deleteSkillAction(
  _previousState: SkillActionState,
  formData: FormData,
): Promise<SkillActionState> {
  if (!(await isAdmin())) {
    return { message: "Only a Clerk admin can manage skills.", success: false };
  }

  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return { message: "Choose a valid skill to delete.", success: false };
  }

  const db = await getDb();
  if (!db) {
    return { message: "Configure MONGODB_URI before deleting skills.", success: false };
  }

  const seed = seedSkills.find((skill) => skill.slug === slug);
  if (seed) {
    await db.collection("skills").updateOne(
      { slug },
      { $set: { ...seed, deleted: true, updatedAt: new Date() } },
      { upsert: true },
    );
  } else {
    await db.collection("skills").deleteOne({ slug });
  }

  revalidatePath("/skills");
  revalidatePath("/skills/admin");
  return { message: "Skill deleted.", success: true };
}
