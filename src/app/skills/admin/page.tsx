import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { SkillAdminPanel } from "@/components/skill-admin-panel";
import { getSkillsForAdmin } from "@/lib/skills";

export const metadata = {
  title: "Manage skills",
  description: "Administrator tools for the My Personal Organizer skills page.",
  robots: { index: false, follow: false },
};

export default async function SkillsAdminPage() {
  const user = await currentUser();
  if (!user) redirect("/sign-in?redirect_url=/skills/admin");
  if (user.privateMetadata?.role !== "admin") {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="font-display text-4xl">Admin access required</h1>
        <p className="mt-4 text-muted">
          This page is restricted to users with the Clerk private metadata role
          set to <code>admin</code>.
        </p>
      </div>
    );
  }

  const skills = await getSkillsForAdmin();

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">Admin</p>
      <h1 className="mt-2 font-display text-5xl">Manage skills</h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
        Changes are stored in MongoDB and immediately update the public skills page.
      </p>
      <SkillAdminPanel skills={skills} />
    </div>
  );
}
