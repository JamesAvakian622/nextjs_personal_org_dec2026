import type { Appointment, CalendarType } from "@/lib/types";

export const calendarLabels: Record<CalendarType, string> = {
  home: "Home",
  business: "Business",
};

export function calendarHref(
  calendar: CalendarType,
  options: {
    view?: "month" | "year";
    year?: number;
    month?: number;
    from?: string;
  } = {},
) {
  const params = new URLSearchParams();
  if (options.view === "year") params.set("view", "year");
  if (options.year) params.set("year", String(options.year));
  if (options.month) params.set("month", String(options.month));
  if (options.from) params.set("from", options.from);
  const query = params.toString();
  return query ? `/calendar/${calendar}?${query}` : `/calendar/${calendar}`;
}

export function monthMatrix(year: number, month: number) {
  const first = new Date(year, month - 1, 1);
  const startOffset = first.getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const cells: Array<{ day: number | null; date: Date | null }> = [];

  for (let i = 0; i < startOffset; i += 1) {
    cells.push({ day: null, date: null });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({ day, date: new Date(year, month - 1, day) });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ day: null, date: null });
  }
  return cells;
}

export function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function appointmentsOnDay(appointments: Appointment[], date: Date) {
  return appointments.filter((item) => sameDay(new Date(item.startAt), date));
}

export function appointmentsInMonth(
  appointments: Appointment[],
  year: number,
  month: number,
) {
  return appointments.filter((item) => {
    const start = new Date(item.startAt);
    return start.getFullYear() === year && start.getMonth() === month - 1;
  });
}

export function formatMonthLabel(year: number, month: number) {
  return new Date(year, month - 1, 1).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });
}

export function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export function clampMonth(month: number) {
  if (month < 1) return 1;
  if (month > 12) return 12;
  return month;
}
