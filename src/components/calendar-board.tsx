import Link from "next/link";

import { CalendarMonthEditor } from "@/components/calendar-month-editor";
import {
  appointmentsInMonth,
  appointmentsOnDay,
  calendarHref,
  calendarLabels,
  formatMonthLabel,
  monthMatrix,
} from "@/lib/calendar";
import type { Appointment, CalendarType } from "@/lib/types";

export function CalendarBoard({
  calendar,
  appointments,
  view,
  year,
  month,
  from,
}: {
  calendar: CalendarType;
  appointments: Appointment[];
  view: "month" | "year";
  year: number;
  month: number;
  from?: string;
}) {
  const other: CalendarType = calendar === "home" ? "business" : "home";

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">
        {calendarLabels[calendar]} calendar
      </p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-5xl">
            {view === "year" ? `${year} annual` : formatMonthLabel(year, month)}
          </h1>
          <p className="mt-3 max-w-2xl text-muted">
            Global {calendarLabels[calendar].toLowerCase()} appointments with database
            title, description, and date
            {from ? `, opened from ${from}` : ""}.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={calendarHref(calendar, { view: "month", year, month, from })}
            className={`border px-3 py-2 text-xs tracking-[0.14em] uppercase ${
              view === "month" ? "border-ink bg-action text-on-action" : "border-line"
            }`}
          >
            Month
          </Link>
          <Link
            href={calendarHref(calendar, { view: "year", year, month, from })}
            className={`border px-3 py-2 text-xs tracking-[0.14em] uppercase ${
              view === "year" ? "border-ink bg-action text-on-action" : "border-line"
            }`}
          >
            Annual
          </Link>
          <Link
            href={calendarHref(other, { view, year, month, from })}
            className="border border-line px-3 py-2 text-xs tracking-[0.14em] uppercase"
          >
            {calendarLabels[other]} calendar
          </Link>
          {from ? (
            <Link
              href={`/topics/${from}`}
              className="border border-line px-3 py-2 text-xs tracking-[0.14em] uppercase"
            >
              Back to topic
            </Link>
          ) : null}
        </div>
      </div>

      {view === "year" ? (
        <YearGrid calendar={calendar} appointments={appointments} year={year} from={from} />
      ) : (
        <CalendarMonthEditor
          calendar={calendar}
          appointments={appointments}
          year={year}
          month={month}
          from={from}
        />
      )}
    </div>
  );
}

function YearGrid({
  calendar,
  appointments,
  year,
  from,
}: {
  calendar: CalendarType;
  appointments: Appointment[];
  year: number;
  from?: string;
}) {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 12 }, (_, index) => {
        const month = index + 1;
        const count = appointmentsInMonth(appointments, year, month).length;
        return (
          <Link
            key={month}
            href={calendarHref(calendar, { view: "month", year, month, from })}
            className="border border-line px-4 py-5 hover:border-ink"
          >
            <p className="font-display text-2xl">{formatMonthLabel(year, month)}</p>
            <p className="mt-2 text-sm text-muted">
              {count} {count === 1 ? "appointment" : "appointments"}
            </p>
            <MiniMonth year={year} month={month} appointments={appointments} />
          </Link>
        );
      })}
    </div>
  );
}

function MiniMonth({
  year,
  month,
  appointments,
}: {
  year: number;
  month: number;
  appointments: Appointment[];
}) {
  const cells = monthMatrix(year, month);
  return (
    <div className="mt-4 grid grid-cols-7 gap-px bg-line text-[9px]">
      {cells.map((cell, index) => {
        const hasItems =
          cell.date != null && appointmentsOnDay(appointments, cell.date).length > 0;
        return (
          <div
            key={index}
            className={`aspect-square bg-paper ${hasItems ? "text-stamp" : "text-muted"}`}
          >
            {cell.day ?? ""}
          </div>
        );
      })}
    </div>
  );
}
