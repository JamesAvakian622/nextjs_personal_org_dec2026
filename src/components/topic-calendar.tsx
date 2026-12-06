import Link from "next/link";

import {
  appointmentsOnDay,
  calendarHref,
  calendarLabels,
  formatMonthLabel,
  formatTime,
  monthMatrix,
} from "@/lib/calendar";
import type { Appointment, CalendarType } from "@/lib/types";

const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function TopicCalendar({
  pageSlug,
  homeAppointments,
  businessAppointments,
  year,
  month,
}: {
  pageSlug: string;
  homeAppointments: Appointment[];
  businessAppointments: Appointment[];
  year: number;
  month: number;
}) {
  const cells = monthMatrix(year, month);
  const related = (items: Appointment[]) =>
    items.filter((item) => item.relatedPageSlug === pageSlug);

  return (
    <section className="border border-line bg-paper-2 px-5 py-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.18em] text-stamp uppercase">Calendar</p>
          <h2 className="mt-2 font-display text-3xl">{formatMonthLabel(year, month)}</h2>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Month view for this page. Open the annual Home or Business calendar to plan
            further out.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <CalendarLink calendar="home" year={year} month={month} from={pageSlug} annual />
          <CalendarLink calendar="business" year={year} month={month} from={pageSlug} annual />
          <CalendarLink calendar="home" year={year} month={month} from={pageSlug} />
          <CalendarLink calendar="business" year={year} month={month} from={pageSlug} />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <MonthBoard
          label={calendarLabels.home}
          appointments={homeAppointments}
          related={related(homeAppointments)}
          cells={cells}
          year={year}
          month={month}
        />
        <MonthBoard
          label={calendarLabels.business}
          appointments={businessAppointments}
          related={related(businessAppointments)}
          cells={cells}
          year={year}
          month={month}
        />
      </div>
    </section>
  );
}

function CalendarLink({
  calendar,
  year,
  month,
  from,
  annual = false,
}: {
  calendar: CalendarType;
  year: number;
  month: number;
  from: string;
  annual?: boolean;
}) {
  return (
    <Link
      href={calendarHref(calendar, {
        view: annual ? "year" : "month",
        year,
        month,
        from,
      })}
      className="border border-line bg-paper px-3 py-2 text-xs tracking-[0.14em] uppercase hover:border-ink"
    >
      {annual ? `Annual ${calendarLabels[calendar]}` : `${calendarLabels[calendar]} month`}
    </Link>
  );
}

function MonthBoard({
  label,
  appointments,
  related,
  cells,
  year,
  month,
}: {
  label: string;
  appointments: Appointment[];
  related: Appointment[];
  cells: ReturnType<typeof monthMatrix>;
  year: number;
  month: number;
}) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-2xl">{label}</h3>
        <span className="text-xs text-muted">
          {appointmentsInMonthCount(appointments, year, month)} this month
        </span>
      </div>
      <div className="grid grid-cols-7 gap-px border border-line bg-line text-center text-[11px]">
        {weekdayLabels.map((day) => (
          <div key={day} className="bg-paper px-1 py-2 text-muted">
            {day}
          </div>
        ))}
        {cells.map((cell, index) => {
          const dayAppointments = cell.date
            ? appointmentsOnDay(appointments, cell.date)
            : [];
          return (
            <div
              key={`${label}-${index}`}
              className="min-h-16 bg-paper px-1 py-1 text-left"
            >
              {cell.day ? (
                <>
                  <p className="text-xs text-ink">{cell.day}</p>
                  {dayAppointments.slice(0, 2).map((item) => (
                    <p key={item.id} className="truncate text-[10px] leading-4 text-stamp">
                      {item.title}
                    </p>
                  ))}
                </>
              ) : null}
            </div>
          );
        })}
      </div>
      {related.length > 0 && (
        <ul className="mt-4 space-y-2">
          {related.map((item) => (
            <li key={item.id} className="border border-line px-3 py-2 text-sm">
              <span className="font-medium">{item.title}</span>
              <span className="mt-1 block text-xs text-muted">
                {item.date} · {formatTime(item.startAt)}
                {item.description ? ` · ${item.description}` : ""}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function appointmentsInMonthCount(
  appointments: Appointment[],
  year: number,
  month: number,
) {
  return appointments.filter((item) => {
    const start = new Date(item.startAt);
    return start.getFullYear() === year && start.getMonth() === month - 1;
  }).length;
}
