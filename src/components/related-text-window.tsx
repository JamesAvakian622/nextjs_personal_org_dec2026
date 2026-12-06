"use client";

import { useActionState, useEffect, useState } from "react";

import {
  savePageRelatedNoteAction,
  type OrganizerActionState,
} from "@/actions/organizer";

export function RelatedTextWindow({
  pageSlug,
  pageTitle,
  clientPrompt,
  initialBody,
}: {
  pageSlug: string;
  pageTitle: string;
  clientPrompt: string;
  initialBody: string;
}) {
  const [body, setBody] = useState(initialBody);
  const [state, action, pending] = useActionState(
    savePageRelatedNoteAction,
    null as OrganizerActionState,
  );

  useEffect(() => {
    setBody(initialBody);
  }, [initialBody, pageSlug]);

  return (
    <section className="border border-line bg-paper-2 px-5 py-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.18em] text-brass uppercase">
            Related text window
          </p>
          <h2 className="mt-2 font-display text-3xl">Page notes</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Client-addressable storage for {pageTitle}. Prompt: {clientPrompt}
          </p>
        </div>
        <p className="text-xs text-muted">Stored by page slug · {pageSlug}</p>
      </div>

      <form action={action} className="mt-5">
        <input type="hidden" name="pageSlug" value={pageSlug} />
        <label className="block text-xs tracking-[0.14em] uppercase text-muted">
          Related data text
          <textarea
            name="body"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            rows={10}
            maxLength={20_000}
            placeholder="Write related notes, lists, links, and details for this page…"
            className="mt-2 w-full border border-line bg-paper px-4 py-3 text-sm leading-7 text-ink normal-case tracking-normal"
          />
        </label>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={pending}
            className="bg-action px-4 py-2 text-xs tracking-[0.14em] text-on-action uppercase disabled:opacity-60"
          >
            {pending ? "Saving…" : "Save related text"}
          </button>
          <span className="text-xs text-muted">{body.length} / 20000</span>
          {state ? (
            <span
              className={`text-sm ${state.success ? "text-pine" : "text-stamp"}`}
            >
              {state.message}
            </span>
          ) : null}
        </div>
      </form>
    </section>
  );
}
