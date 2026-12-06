"use server";

import { revalidatePath } from "next/cache";

import {
  buildAppointment,
  deleteAppointment,
  saveAppointment,
  savePageRelatedNote,
} from "@/lib/store";
import type { CalendarType } from "@/lib/types";

export type OrganizerActionState = {
  message: string;
  success: boolean;
} | null;

function asCalendar(value: FormDataEntryValue | null): CalendarType | null {
  return value === "home" || value === "business" ? value : null;
}

function readDate(value: FormDataEntryValue | null) {
  const date = String(value ?? "").trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
}

export async function saveAppointmentAction(
  _previous: OrganizerActionState,
  formData: FormData,
): Promise<OrganizerActionState> {
  const calendar = asCalendar(formData.get("calendar"));
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const date = readDate(formData.get("date"));
  const relatedPageSlug = String(formData.get("relatedPageSlug") ?? "").trim();
  const id = String(formData.get("id") ?? "").trim() || undefined;

  if (!calendar || !date || title.length < 1 || title.length > 120) {
    return {
      message: "Enter a title and date for the appointment.",
      success: false,
    };
  }
  if (description.length > 2000) {
    return { message: "Description is too long.", success: false };
  }

  const appointment = buildAppointment({
    id,
    calendar,
    title,
    description,
    date,
    relatedPageSlug: relatedPageSlug || undefined,
  });
  await saveAppointment(appointment);

  revalidatePath(`/calendar/${calendar}`);
  if (relatedPageSlug) revalidatePath(`/topics/${relatedPageSlug}`);
  revalidatePath("/topics", "layout");

  return { message: "Appointment saved.", success: true };
}

export async function deleteAppointmentAction(
  _previous: OrganizerActionState,
  formData: FormData,
): Promise<OrganizerActionState> {
  const id = String(formData.get("id") ?? "").trim();
  const calendar = asCalendar(formData.get("calendar"));
  const relatedPageSlug = String(formData.get("relatedPageSlug") ?? "").trim();
  if (!id) return { message: "Missing appointment id.", success: false };

  await deleteAppointment(id);
  if (calendar) revalidatePath(`/calendar/${calendar}`);
  if (relatedPageSlug) revalidatePath(`/topics/${relatedPageSlug}`);
  revalidatePath("/topics", "layout");

  return { message: "Appointment removed.", success: true };
}

export async function savePageRelatedNoteAction(
  _previous: OrganizerActionState,
  formData: FormData,
): Promise<OrganizerActionState> {
  const pageSlug = String(formData.get("pageSlug") ?? "").trim();
  const body = String(formData.get("body") ?? "");
  if (!pageSlug) {
    return { message: "Missing page slug.", success: false };
  }
  if (body.length > 20_000) {
    return { message: "Related text is too long.", success: false };
  }

  await savePageRelatedNote(pageSlug, body);
  revalidatePath(`/topics/${pageSlug}`);
  return { message: "Related text saved.", success: true };
}
