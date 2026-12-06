import { notFound } from "next/navigation";

import { CalendarBoard } from "@/components/calendar-board";
import { clampMonth } from "@/lib/calendar";
import { getAppointments } from "@/lib/store";
import type { CalendarType } from "@/lib/types";

function asCalendarType(value: string): CalendarType | null {
  if (value === "home" || value === "business") return value;
  return null;
}

export function generateStaticParams() {
  return [{ type: "home" }, { type: "business" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/calendar/[type]">) {
  const { type } = await params;
  const calendar = asCalendarType(type);
  if (!calendar) return { title: "Calendar" };
  return {
    title: `${calendar === "home" ? "Home" : "Business"} calendar`,
    description: `Annual and month appointments for the ${calendar} calendar.`,
  };
}

export default async function CalendarPage({
  params,
  searchParams,
}: PageProps<"/calendar/[type]">) {
  const { type } = await params;
  const calendar = asCalendarType(type);
  if (!calendar) notFound();

  const query = await searchParams;
  const now = new Date();
  const yearValue = Array.isArray(query.year) ? query.year[0] : query.year;
  const monthValue = Array.isArray(query.month) ? query.month[0] : query.month;
  const viewValue = Array.isArray(query.view) ? query.view[0] : query.view;
  const fromValue = Array.isArray(query.from) ? query.from[0] : query.from;

  const year = Number(yearValue) || now.getFullYear();
  const month = clampMonth(Number(monthValue) || now.getMonth() + 1);
  const view = viewValue === "year" ? "year" : "month";
  const from = typeof fromValue === "string" && fromValue.length > 0 ? fromValue : undefined;

  const appointments = await getAppointments(calendar);

  return (
    <CalendarBoard
      calendar={calendar}
      appointments={appointments}
      view={view}
      year={year}
      month={month}
      from={from}
    />
  );
}
