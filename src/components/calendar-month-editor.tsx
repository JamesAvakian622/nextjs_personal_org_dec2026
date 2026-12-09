"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useMemo, useRef, useState, useTransition } from "react";

import {
  deleteAppointmentAction,
  saveAppointmentAction,
  type OrganizerActionState,
} from "@/actions/organizer";
import {
  appointmentsInMonth,
  appointmentsOnDay,
  calendarHref,
  formatMonthLabel,
  formatTime,
  monthMatrix,
  sameDay,
} from "@/lib/calendar";
import type { Appointment, CalendarType } from "@/lib/types";

const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toDateInput(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function isExternalUrl(url: string) {
  return /^https?:\/\//i.test(url);
}

export function CalendarMonthEditor({
  calendar,
  appointments,
  year,
  month,
  from,
}: {
  calendar: CalendarType;
  appointments: Appointment[];
  year: number;
  month: number;
  from?: string;
}) {
  const today = new Date();
  const defaultSelected =
    today.getFullYear() === year && today.getMonth() + 1 === month
      ? today
      : new Date(year, month - 1, 1);

  const [selectedDate, setSelectedDate] = useState(toDateInput(defaultSelected));
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [editingId, setEditingId] = useState<string | undefined>();
  const titleInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();
  const [saveState, saveAction, savePending] = useActionState(
    saveAppointmentAction,
    null as OrganizerActionState,
  );
  const [, startTransition] = useTransition();

  const cells = useMemo(() => monthMatrix(year, month), [year, month]);
  const selected = useMemo(() => new Date(`${selectedDate}T12:00:00`), [selectedDate]);
  const dayAppointments = useMemo(
    () => appointmentsOnDay(appointments, selected),
    [appointments, selected],
  );
  const monthAppointments = useMemo(
    () => appointmentsInMonth(appointments, year, month),
    [appointments, year, month],
  );

  const prevMonth = month === 1 ? 12 : month - 1;
  const prevYear = month === 1 ? year - 1 : year;
  const nextMonth = month === 12 ? 1 : month + 1;
  const nextYear = month === 12 ? year + 1 : year;

  function loadAppointment(item: Appointment) {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description);
    setUrl(item.url ?? "");
    setSelectedDate(item.date);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    window.setTimeout(() => titleInputRef.current?.focus(), 0);
  }

  function resetForm(date = selectedDate) {
    setEditingId(undefined);
    setTitle("");
    setDescription("");
    setUrl("");
    setSelectedDate(date);
  }

  function startNewNote() {
    resetForm(selectedDate);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    window.setTimeout(() => titleInputRef.current?.focus(), 0);
  }

  useEffect(() => {
    if (!saveState?.success) return;
    setEditingId(undefined);
    setTitle("");
    setDescription("");
    setUrl("");
    router.refresh();
  }, [saveState, router]);

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={calendarHref(calendar, {
              view: "month",
              year: prevYear,
              month: prevMonth,
              from,
            })}
            className="text-sm text-muted hover:text-ink"
          >
            Previous
          </Link>
          <p className="font-display text-2xl">{formatMonthLabel(year, month)}</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={startNewNote}
              className="border border-line bg-action px-3 py-1.5 text-xs font-bold tracking-[0.14em] text-on-action uppercase transition hover:border-ink"
            >
              Add Notes
            </button>
            <Link
              href={calendarHref(calendar, {
                view: "month",
                year: nextYear,
                month: nextMonth,
                from,
              })}
              className="text-sm text-muted hover:text-ink"
            >
              Next
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-px border border-line bg-line text-center text-xs">
          {weekdayLabels.map((day) => (
            <div key={day} className="bg-paper-2 px-2 py-3 text-muted">
              {day}
            </div>
          ))}
          {cells.map((cell, index) => {
            if (!cell.date || !cell.day) {
              return <div key={index} className="min-h-24 bg-paper" />;
            }
            const dayItems = appointmentsOnDay(appointments, cell.date);
            const active = sameDay(cell.date, selected);
            return (
              <button
                key={index}
                type="button"
                onClick={() => resetForm(toDateInput(cell.date!))}
                className={`min-h-24 px-2 py-2 text-left transition ${
                  active ? "bg-pine text-on-pine" : "bg-paper hover:bg-paper-2"
                }`}
              >
                <p className={`text-sm ${active ? "text-on-pine" : "text-ink"}`}>
                  {cell.day}
                </p>
                <ul className="mt-1 space-y-1">
                  {dayItems.slice(0, 3).map((item) => (
                    <li
                      key={item.id}
                      className={`truncate text-[11px] ${
                        active ? "text-on-pine/90" : "text-stamp"
                      }`}
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        <form
          ref={formRef}
          action={saveAction}
          className="mt-6 border border-line bg-paper-2 px-4 py-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs tracking-[0.18em] text-stamp uppercase">
                Day notes
              </p>
              <p className="mt-2 text-sm text-muted">
                Store title, notes, date, and an optional URL for the selected day.
                Saved notes appear in the column on the right.
              </p>
            </div>
            <button
              type="button"
              onClick={startNewNote}
              className="border border-line px-3 py-2 text-xs font-bold tracking-[0.14em] uppercase transition hover:border-action hover:bg-action hover:text-on-action"
            >
              Add Notes
            </button>
          </div>
          <input type="hidden" name="calendar" value={calendar} />
          <input type="hidden" name="relatedPageSlug" value={from ?? ""} />
          {editingId ? <input type="hidden" name="id" value={editingId} /> : null}

          <label className="mt-5 block text-xs tracking-[0.14em] uppercase text-muted">
            Title
            <input
              ref={titleInputRef}
              name="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
              maxLength={120}
              placeholder="What is this note called?"
              className="mt-2 w-full border border-line bg-paper px-3 py-2 text-sm text-ink normal-case tracking-normal"
            />
          </label>

          <label className="mt-4 block text-xs tracking-[0.14em] uppercase text-muted">
            Notes
            <textarea
              name="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={4}
              maxLength={2000}
              placeholder="Notes and details for this day"
              className="mt-2 w-full border border-line bg-paper px-3 py-2 text-sm text-ink normal-case tracking-normal"
            />
          </label>

          <label className="mt-4 block text-xs tracking-[0.14em] uppercase text-muted">
            URL
            <input
              name="url"
              type="text"
              inputMode="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              maxLength={2000}
              placeholder="https://example.com or /topics/notes"
              className="mt-2 w-full border border-line bg-paper px-3 py-2 text-sm text-ink normal-case tracking-normal"
            />
          </label>
          {url.trim() ? (
            <p className="mt-2 text-xs">
              <a
                href={url.trim()}
                target={isExternalUrl(url.trim()) ? "_blank" : undefined}
                rel={isExternalUrl(url.trim()) ? "noopener noreferrer" : undefined}
                className="font-bold text-stamp hover:underline"
              >
                Open URL
              </a>
            </p>
          ) : null}

          <label className="mt-4 block text-xs tracking-[0.14em] uppercase text-muted">
            Date
            <input
              type="date"
              name="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value)}
              required
              className="mt-2 w-full border border-line bg-paper px-3 py-2 text-sm text-ink normal-case tracking-normal"
            />
          </label>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={savePending}
              className="bg-action px-4 py-2 text-xs font-bold tracking-[0.14em] text-on-action uppercase disabled:opacity-60"
            >
              {editingId ? "Update note" : "Save note"}
            </button>
            {editingId ? (
              <button
                type="button"
                onClick={() => resetForm()}
                className="border border-line px-4 py-2 text-xs tracking-[0.14em] uppercase"
              >
                New entry
              </button>
            ) : null}
          </div>
          {saveState ? (
            <p
              className={`mt-3 text-sm ${
                saveState.success ? "text-pine" : "text-stamp"
              }`}
            >
              {saveState.message}
            </p>
          ) : null}
        </form>
      </div>

      <aside className="border border-line px-4 py-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl">Notes</h2>
          <button
            type="button"
            onClick={startNewNote}
            className="border border-line px-3 py-1.5 text-xs font-bold tracking-[0.14em] uppercase transition hover:border-action hover:bg-action hover:text-on-action"
          >
            Add Notes
          </button>
        </div>
        <p className="mt-2 text-sm text-muted">
          {dayAppointments.length} on {selected.toLocaleDateString()} ·{" "}
          {monthAppointments.length} this month
        </p>

        <div className="mt-5">
          <p className="text-xs tracking-[0.14em] uppercase text-muted">Selected day</p>
          <ul className="mt-3 space-y-3">
            {dayAppointments.length === 0 ? (
              <li className="text-sm text-muted">No notes for this day yet.</li>
            ) : (
              dayAppointments.map((item) => (
                <AppointmentCard
                  key={item.id}
                  item={item}
                  calendar={calendar}
                  from={from}
                  onEdit={() => loadAppointment(item)}
                  onDelete={() =>
                    startTransition(async () => {
                      const data = new FormData();
                      data.set("id", item.id);
                      data.set("calendar", calendar);
                      if (from) data.set("relatedPageSlug", from);
                      await deleteAppointmentAction(null, data);
                      router.refresh();
                    })
                  }
                />
              ))
            )}
          </ul>
        </div>

        <div className="mt-8 border-t border-line pt-6">
          <p className="text-xs tracking-[0.14em] uppercase text-muted">This month</p>
          <ul className="mt-3 space-y-3">
            {monthAppointments.length === 0 ? (
              <li className="text-sm text-muted">No notes this month.</li>
            ) : (
              monthAppointments.map((item) => (
                <AppointmentCard
                  key={`month-${item.id}`}
                  item={item}
                  calendar={calendar}
                  from={from}
                  onEdit={() => loadAppointment(item)}
                  onDelete={() =>
                    startTransition(async () => {
                      const data = new FormData();
                      data.set("id", item.id);
                      data.set("calendar", calendar);
                      if (from) data.set("relatedPageSlug", from);
                      await deleteAppointmentAction(null, data);
                      router.refresh();
                    })
                  }
                />
              ))
            )}
          </ul>
        </div>
      </aside>
    </div>
  );
}

function AppointmentCard({
  item,
  calendar,
  from,
  onEdit,
  onDelete,
}: {
  item: Appointment;
  calendar: CalendarType;
  from?: string;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <li className="border border-line px-3 py-3">
      <p className="font-medium">{item.title}</p>
      <p className="mt-1 text-xs text-muted">
        {item.date} · {formatTime(item.startAt)}
      </p>
      {item.description ? (
        <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
      ) : null}
      {item.url ? (
        <p className="mt-2 truncate text-sm">
          {isExternalUrl(item.url) ? (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-stamp hover:underline"
            >
              Open URL
            </a>
          ) : (
            <Link href={item.url} className="font-bold text-stamp hover:underline">
              Open URL
            </Link>
          )}
          <span className="ml-2 text-xs text-muted">{item.url}</span>
        </p>
      ) : null}
      <div className="mt-3 flex flex-wrap gap-3 text-xs tracking-[0.12em] uppercase">
        <button type="button" onClick={onEdit} className="font-bold text-stamp">
          Edit
        </button>
        <button type="button" onClick={onDelete} className="text-muted">
          Delete
        </button>
        {item.relatedPageSlug ? (
          <Link href={`/topics/${item.relatedPageSlug}`} className="font-bold text-stamp">
            Topic
          </Link>
        ) : from ? (
          <span className="text-muted">{calendar}</span>
        ) : null}
      </div>
    </li>
  );
}
