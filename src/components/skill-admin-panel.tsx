"use client";

import { useActionState } from "react";

import {
  createSkillAction,
  deleteSkillAction,
  saveSkillAction,
  type SkillActionState,
} from "@/actions/skills";
import type { Skill } from "@/lib/types";

function ActionMessage({ state }: { state: SkillActionState }) {
  if (!state) return null;

  return (
    <p
      role={state.success ? "status" : "alert"}
      className={`mt-3 text-sm ${state.success ? "text-pine" : "text-stamp"}`}
    >
      {state.message}
    </p>
  );
}

function SkillEditor({ skill }: { skill: Skill }) {
  const [saveState, saveAction, saving] = useActionState(saveSkillAction, null);
  const [deleteState, deleteAction, deleting] = useActionState(deleteSkillAction, null);

  return (
    <li className="border border-line bg-paper-2 p-5">
      <form action={saveAction} className="grid gap-4 sm:grid-cols-2">
        <input type="hidden" name="slug" value={skill.slug} />
        <label className="text-sm">
          Name
          <input
            name="name"
            defaultValue={skill.name}
            required
            maxLength={80}
            className="mt-1 block w-full border border-line bg-paper px-3 py-2"
          />
        </label>
        <label className="text-sm">
          Category
          <input
            name="category"
            defaultValue={skill.category}
            required
            maxLength={40}
            className="mt-1 block w-full border border-line bg-paper px-3 py-2"
          />
        </label>
        <label className="text-sm sm:col-span-2">
          Description
          <textarea
            name="description"
            defaultValue={skill.description}
            required
            maxLength={240}
            rows={2}
            className="mt-1 block w-full border border-line bg-paper px-3 py-2"
          />
        </label>
        <div className="flex items-center gap-4 sm:col-span-2">
          <button
            type="submit"
            disabled={saving}
            className="bg-action px-4 py-2 text-sm text-on-action disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
          <span className="font-mono text-xs text-muted">{skill.slug}</span>
        </div>
      </form>
      <ActionMessage state={saveState} />
      <form action={deleteAction} className="mt-4 border-t border-line pt-4">
        <input type="hidden" name="slug" value={skill.slug} />
        <button
          type="submit"
          disabled={deleting}
          className="text-sm text-stamp underline underline-offset-4 disabled:opacity-60"
        >
          {deleting ? "Deleting…" : "Delete skill"}
        </button>
      </form>
      <ActionMessage state={deleteState} />
    </li>
  );
}

export function SkillAdminPanel({ skills }: { skills: Skill[] }) {
  const [createState, createAction, creating] = useActionState(createSkillAction, null);

  return (
    <div className="mt-10 space-y-12">
      <section>
        <h2 className="font-display text-3xl">Add a skill</h2>
        <form action={createAction} className="mt-5 grid gap-4 border border-line bg-paper-2 p-5 sm:grid-cols-2">
          <label className="text-sm">
            Slug
            <input
              name="slug"
              required
              pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
              maxLength={80}
              placeholder="for-example-typescript"
              className="mt-1 block w-full border border-line bg-paper px-3 py-2"
            />
          </label>
          <label className="text-sm">
            Name
            <input
              name="name"
              required
              minLength={2}
              maxLength={80}
              className="mt-1 block w-full border border-line bg-paper px-3 py-2"
            />
          </label>
          <label className="text-sm">
            Category
            <input
              name="category"
              required
              minLength={2}
              maxLength={40}
              className="mt-1 block w-full border border-line bg-paper px-3 py-2"
            />
          </label>
          <label className="text-sm sm:col-span-2">
            Description
            <textarea
              name="description"
              required
              minLength={5}
              maxLength={240}
              rows={2}
              className="mt-1 block w-full border border-line bg-paper px-3 py-2"
            />
          </label>
          <button
            type="submit"
            disabled={creating}
            className="w-fit bg-action px-4 py-2 text-sm text-on-action disabled:opacity-60"
          >
            {creating ? "Adding…" : "Add skill"}
          </button>
        </form>
        <ActionMessage state={createState} />
      </section>

      <section>
        <h2 className="font-display text-3xl">Edit skills</h2>
        {skills.length === 0 ? (
          <p className="mt-4 text-sm text-muted">No skills yet. Add one above.</p>
        ) : (
          <ul className="mt-5 space-y-4">
            {skills.map((skill) => <SkillEditor key={skill.slug} skill={skill} />)}
          </ul>
        )}
      </section>
    </div>
  );
}
