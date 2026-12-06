import type { Appointment, OrganizerPage } from "@/lib/types";

function page(
  partial: Omit<OrganizerPage, "pageTitle" | "clientPrompt" | "detail"> & {
    pageTitle?: string;
    clientPrompt?: string;
    detail?: string;
  },
): OrganizerPage {
  return {
    pageTitle: partial.pageTitle ?? `${partial.title} · My Personal Organizer`,
    clientPrompt:
      partial.clientPrompt ??
      `What should I capture for ${partial.title.toLowerCase()} today?`,
    detail:
      partial.detail ??
      `${partial.description} Use this page to keep notes, links, and follow-ups in one place. Attach Home or Business calendar appointments when a date matters.`,
    ...partial,
  };
}

/** Topic pages aligned to homepage column titles (unique kebab-case slugs). */
export const organizerPages: OrganizerPage[] = [
  page({
    slug: "expenses-and-incomes",
    title: "Expenses and Incomes",
    description: "Expenses and incomes for the month.",
    categorySlug: "braking",
    order: 1,
    clientPrompt: "List this month’s expenses and incomes, with amounts and due dates.",
    detail:
      "Track money in and money out for the current month. Record each line with a label, amount, and whether it is income or an expense. Link bill due dates to the Home or Business calendar.",
  }),
  page({
    slug: "to-do-list",
    title: "To-Do List",
    description: "Things I need to do.",
    categorySlug: "braking",
    order: 2,
    clientPrompt: "What tasks need to get done, and which calendar do they belong on?",
    detail:
      "Capture open tasks, priorities, and completion notes. Schedule hard deadlines on Home or Business calendars so month and annual views stay accurate.",
  }),
  page({
    slug: "notes",
    title: "Notes",
    description: "Notes and reminders.",
    categorySlug: "braking",
    order: 3,
    clientPrompt: "Jot the reminder or note you do not want to lose.",
    detail:
      "Free-form notes and reminders tied to this organizer section. Promote anything date-sensitive into a Home or Business appointment.",
  }),
  page({
    slug: "shopping-list",
    title: "Shopping List",
    description: "Items I need to buy.",
    categorySlug: "braking",
    order: 4,
    clientPrompt: "What do you need to buy, and when will you shop?",
    detail:
      "Keep a running list of items to purchase. Add store trips or delivery windows to the Home calendar when timing matters.",
  }),
  page({
    slug: "contacts",
    title: "Contacts",
    description: "Contacts and addresses.",
    categorySlug: "braking",
    order: 5,
    clientPrompt: "Who should be saved, and what is the best way to reach them?",
    detail:
      "Names, addresses, and preferred contact methods. Schedule calls or visits on Home or Business calendars from this page.",
  }),
  page({
    slug: "recipes",
    title: "Recipes",
    description: "Recipes and cooking instructions.",
    categorySlug: "braking",
    order: 6,
    clientPrompt: "Which recipe are you saving, and when might you cook it?",
    detail:
      "Recipes, ingredients, and cooking steps. Put meal plans or dinner parties on the Home calendar.",
  }),
  page({
    slug: "movies",
    title: "Movies",
    description: "Movies and TV shows I like to watch.",
    categorySlug: "braking",
    order: 7,
    clientPrompt: "What title are you tracking, and is there a watch date?",
    detail:
      "Movies and shows to watch or revisit. Use the Home calendar for premieres, watch nights, or theater plans.",
  }),
  page({
    slug: "cars-and-motorcycles",
    title: "Cars and Motorcycles",
    description: "Cars and motorcycles I like to drive and ride.",
    categorySlug: "braking",
    order: 8,
    clientPrompt: "Which vehicle details or service notes should be recorded?",
    detail:
      "Vehicles you drive or ride, with notes on service, insurance, and preferences. Book service appointments on Home or Business calendars.",
  }),
  page({
    slug: "plans",
    title: "Plans",
    description: "Plans and instructions for building and repairing vehicles.",
    categorySlug: "braking",
    order: 9,
    clientPrompt: "Describe the build or repair plan and any milestone dates.",
    detail:
      "Project plans and repair instructions for vehicles. Anchor milestones and shop visits on the calendars.",
  }),
  page({
    slug: "youtube-videos",
    title: "YouTube Videos",
    description: "Videos I like to watch on YouTube.",
    categorySlug: "wheels",
    order: 10,
    clientPrompt: "Paste the video idea or link you want to keep.",
    detail:
      "YouTube videos worth revisiting. Schedule publishing or watch blocks on Home or Business calendars when needed.",
  }),
  page({
    slug: "instagram-posts",
    title: "Instagram Posts",
    description: "Posts I like to see on Instagram.",
    categorySlug: "wheels",
    order: 11,
    clientPrompt: "What Instagram post or idea should be saved?",
    detail:
      "Instagram posts and content ideas. Plan posting windows on the Business calendar when they are work-related.",
  }),
  page({
    slug: "tiktok-videos",
    title: "TikTok Videos",
    description: "Videos I like to watch on TikTok.",
    categorySlug: "wheels",
    order: 12,
    clientPrompt: "Capture the TikTok topic or draft you want next.",
    detail:
      "TikTok videos and drafts. Use Business calendar slots for posting cadences.",
  }),
  page({
    slug: "facebook-posts",
    title: "Facebook Posts",
    description: "Posts I like to see on Facebook.",
    categorySlug: "wheels",
    order: 13,
    clientPrompt: "What Facebook post or update belongs here?",
    detail:
      "Facebook posts and community updates. Schedule shares on Home or Business calendars.",
  }),
  page({
    slug: "twitter-posts",
    title: "Twitter Posts",
    description: "Posts I like to see on Twitter.",
    categorySlug: "wheels",
    order: 14,
    clientPrompt: "Draft or save the X/Twitter post you care about.",
    detail:
      "Posts and threads to keep. Align announcement times with the Business calendar.",
  }),
  page({
    slug: "linkedin-posts",
    title: "LinkedIn Posts",
    description: "Posts I like to see on LinkedIn.",
    categorySlug: "wheels",
    order: 15,
    clientPrompt: "What professional update should go on LinkedIn?",
    detail:
      "Professional LinkedIn content. Prefer the Business calendar for publish and follow-up dates.",
  }),
  page({
    slug: "pinterest-posts",
    title: "Pinterest Posts",
    description: "Posts I like to see on Pinterest.",
    categorySlug: "wheels",
    order: 16,
    clientPrompt: "Which board idea or pin should be recorded?",
    detail:
      "Pinterest inspiration and pins. Add project dates to Home when a pin becomes a real plan.",
  }),
  page({
    slug: "reddit-posts",
    title: "Reddit Posts",
    description: "Posts I like to see on Reddit.",
    categorySlug: "wheels",
    order: 17,
    clientPrompt: "Save the Reddit thread or draft reply here.",
    detail:
      "Reddit threads and notes. Schedule research or reply time on either calendar.",
  }),
  page({
    slug: "snapchat-posts",
    title: "Snapchat Posts",
    description: "Posts I like to see on Snapchat.",
    categorySlug: "wheels",
    order: 18,
    clientPrompt: "What Snapchat story or idea should be kept?",
    detail:
      "Snapchat stories and ideas. Use Home for personal snaps and Business for branded ones.",
  }),
  page({
    slug: "lawyers",
    title: "Lawyers",
    description: "Lawyers and their clients.",
    categorySlug: "professional",
    order: 19,
    clientPrompt: "Which lawyer matter, contact, or deadline needs tracking?",
    detail:
      "Legal contacts and matter notes. Put filings, hearings, and calls on the Business calendar by default.",
  }),
  page({
    slug: "doctors",
    title: "Doctors",
    description: "Doctors and their clients.",
    categorySlug: "professional",
    order: 20,
    clientPrompt: "Record the clinician, visit reason, or follow-up question.",
    detail:
      "Doctors and visit notes. Schedule appointments on the Home calendar unless they are work-related physicals.",
  }),
  page({
    slug: "accountants",
    title: "Accountants",
    description: "Accountants and their clients.",
    categorySlug: "professional",
    order: 21,
    clientPrompt: "What tax or accounting note should be saved?",
    detail:
      "Accountant contacts and filing notes. Tax deadlines belong on the Business calendar.",
  }),
  page({
    slug: "dentists",
    title: "Dentists",
    description: "Dentists and their clients.",
    categorySlug: "professional",
    order: 22,
    clientPrompt: "Capture dental visit notes or the next cleaning date.",
    detail:
      "Dental contacts and care notes. Book cleanings and procedures on the Home calendar.",
  }),
  page({
    slug: "home-health-care-providers",
    title: "Home Health Care Providers",
    description: "Home health care providers and their clients.",
    categorySlug: "professional",
    order: 23,
    clientPrompt: "Who is providing care, and what schedule should be remembered?",
    detail:
      "Home health contacts and care instructions. Visit windows go on the Home calendar.",
  }),
  page({
    slug: "nurses",
    title: "Nurses",
    description: "Nurses and their patients.",
    categorySlug: "professional",
    order: 24,
    clientPrompt: "Note the nurse contact or care instruction here.",
    detail:
      "Nursing contacts and patient-care notes. Align shifts or visits with the Home calendar.",
  }),
  page({
    slug: "home-repairs",
    title: "Home Repairs",
    description: "Home repairers and their projects.",
    categorySlug: "professional",
    order: 25,
    clientPrompt: "What repair is needed, and when should the contractor arrive?",
    detail:
      "Home repair projects and vendor notes. Contractor appointments belong on the Home calendar.",
  }),
  page({
    slug: "plumbers",
    title: "Plumbers",
    description: "Plumbers and their projects.",
    categorySlug: "professional",
    order: 26,
    clientPrompt: "Describe the plumbing issue and preferred service window.",
    detail:
      "Plumber contacts and project notes. Service visits go on the Home calendar.",
  }),
  page({
    slug: "vacation-plans",
    title: "Vacation Plans",
    description: "Plans and instructions for vacations.",
    categorySlug: "lighting",
    order: 27,
    clientPrompt: "Where are you going, and what dates are locked in?",
    detail:
      "Trip plans, packing notes, and itineraries. Block travel dates on the Home calendar.",
  }),
  page({
    slug: "home-improvement-plans",
    title: "Home Improvement Plans",
    description: "Plans and instructions for home improvement projects.",
    categorySlug: "lighting",
    order: 28,
    clientPrompt: "What improvement are you planning, and what is the target week?",
    detail:
      "Home improvement scopes, materials, and steps. Put workdays and inspections on the Home calendar.",
  }),
  page({
    slug: "gardening-plans",
    title: "Gardening Plans",
    description: "Plans and instructions for gardening projects.",
    categorySlug: "lighting",
    order: 29,
    clientPrompt: "Which planting or garden task should be recorded?",
    detail:
      "Garden plans and seasonal tasks. Schedule planting and maintenance on the Home calendar.",
  }),
  page({
    slug: "real-estate-plans",
    title: "Real Estate Plans",
    description: "Plans and instructions for real estate projects.",
    categorySlug: "lighting",
    order: 30,
    clientPrompt: "What property action or showing needs to be tracked?",
    detail:
      "Real estate plans, showings, and documents. Prefer Business for deals and Home for personal housing moves.",
  }),
  page({
    slug: "clothes",
    title: "Clothes",
    description: "Clothes and accessories I like to wear.",
    categorySlug: "lighting",
    order: 31,
    clientPrompt: "What clothing item or outfit note should be saved?",
    detail:
      "Clothing and accessories you care about. Add fittings or shopping trips to the Home calendar.",
  }),
  page({
    slug: "children",
    title: "Children",
    description: "Children and their activities.",
    categorySlug: "lighting",
    order: 32,
    clientPrompt: "Which child activity, school note, or reminder belongs here?",
    detail:
      "Children’s activities and notes. School events and practices go on the Home calendar.",
  }),
  page({
    slug: "pets",
    title: "Pets",
    description: "Pets and their owners.",
    categorySlug: "lighting",
    order: 33,
    clientPrompt: "What pet care detail or appointment should be stored?",
    detail:
      "Pet care notes and contacts. Vet visits and grooming belong on the Home calendar.",
  }),
  page({
    slug: "markets",
    title: "Markets",
    description: "Markets and their products.",
    categorySlug: "lighting",
    order: 34,
    clientPrompt: "Which market, stall, or product note should be kept?",
    detail:
      "Markets and product finds. Schedule market days on the Home calendar.",
  }),
  page({
    slug: "music",
    title: "Music",
    description: "Music I like to listen to.",
    categorySlug: "cabin",
    order: 35,
    clientPrompt: "What album, playlist, or practice session should be noted?",
    detail:
      "Music you listen to or practice. Concerts and rehearsals can sit on Home or Business calendars.",
  }),
  page({
    slug: "images",
    title: "Images",
    description: "Images I like to look at.",
    categorySlug: "cabin",
    order: 36,
    clientPrompt: "Describe the image set or shoot you want to remember.",
    detail:
      "Image collections and photo notes. Book shoots or gallery visits on either calendar.",
  }),
  page({
    slug: "anniversaries",
    title: "Anniversaries",
    description: "Anniversaries and other holidays.",
    categorySlug: "exhaust",
    order: 37,
    clientPrompt: "Whose anniversary or holiday reminder should be saved?",
    detail:
      "Anniversaries and recurring holidays. Keep them visible on the Home annual calendar.",
  }),
  page({
    slug: "christmas-parties",
    title: "Christmas Parties",
    description: "Christmas parties and other holidays.",
    categorySlug: "exhaust",
    order: 38,
    clientPrompt: "Which Christmas gathering details should be recorded?",
    detail:
      "Christmas parties and related holiday plans. Block dates on Home; use Business for work parties.",
  }),
  page({
    slug: "halloween-parties",
    title: "Halloween Parties",
    description: "Halloween parties and other holidays.",
    categorySlug: "exhaust",
    order: 39,
    clientPrompt: "What Halloween event or costume plan belongs here?",
    detail:
      "Halloween parties and prep. Put event nights on the Home calendar.",
  }),
  page({
    slug: "new-years-parties",
    title: "New Year's Parties",
    description: "New Year's parties and other holidays.",
    categorySlug: "exhaust",
    order: 40,
    clientPrompt: "Capture the New Year plan, guest list, or travel note.",
    detail:
      "New Year’s celebrations and plans. Mark the night on Home or Business as appropriate.",
  }),
  page({
    slug: "valentines-day-parties",
    title: "Valentine's Day Parties",
    description: "Valentine's Day parties and other holidays.",
    categorySlug: "exhaust",
    order: 41,
    clientPrompt: "What Valentine’s plan or reservation should be saved?",
    detail:
      "Valentine’s Day plans and parties. Reservations belong on the Home calendar.",
  }),
  page({
    slug: "thanksgiving-parties",
    title: "Thanksgiving Parties",
    description: "Thanksgiving parties and other holidays.",
    categorySlug: "exhaust",
    order: 42,
    clientPrompt: "Who is hosting, and what Thanksgiving details matter?",
    detail:
      "Thanksgiving gatherings and travel. Keep the day blocked on the Home calendar.",
  }),
];

function iso(year: number, month: number, day: number, hour: number, minute = 0) {
  return new Date(year, month - 1, day, hour, minute).toISOString();
}

const year = new Date().getFullYear();

/** Seed appointments for the two global calendars. */
function appointment(
  partial: Omit<Appointment, "date" | "description"> & {
    description?: string;
    date?: string;
  },
): Appointment {
  const start = new Date(partial.startAt);
  const date =
    partial.date ??
    `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, "0")}-${String(start.getDate()).padStart(2, "0")}`;
  return {
    ...partial,
    date,
    description: partial.description ?? "",
  };
}

export const seedAppointments: Appointment[] = [
  appointment({
    id: "home-grocery",
    calendar: "home",
    title: "Grocery run",
    description: "Shopping list restock",
    startAt: iso(year, 3, 8, 10),
    endAt: iso(year, 3, 8, 11),
    relatedPageSlug: "shopping-list",
  }),
  appointment({
    id: "home-dentist",
    calendar: "home",
    title: "Dental cleaning",
    description: "Six-month checkup",
    startAt: iso(year, 3, 12, 14),
    endAt: iso(year, 3, 12, 15),
    relatedPageSlug: "dentists",
  }),
  appointment({
    id: "home-anniversary",
    calendar: "home",
    title: "Anniversary dinner",
    description: "Reservation and gift reminder",
    startAt: iso(year, 6, 14, 18),
    endAt: iso(year, 6, 14, 21),
    relatedPageSlug: "anniversaries",
  }),
  appointment({
    id: "home-vacation",
    calendar: "home",
    title: "Vacation block",
    description: "Family travel window",
    startAt: iso(year, 7, 1, 9),
    endAt: iso(year, 7, 8, 18),
    relatedPageSlug: "vacation-plans",
  }),
  appointment({
    id: "biz-client-call",
    calendar: "business",
    title: "Client strategy call",
    description: "Quarter goals and next deliverables",
    startAt: iso(year, 3, 9, 9),
    endAt: iso(year, 3, 9, 10),
    relatedPageSlug: "linkedin-posts",
  }),
  appointment({
    id: "biz-accountant",
    calendar: "business",
    title: "Quarterly books review",
    description: "Bring bank exports and receipts",
    startAt: iso(year, 3, 20, 11),
    endAt: iso(year, 3, 20, 12),
    relatedPageSlug: "accountants",
  }),
  appointment({
    id: "biz-lawyer",
    calendar: "business",
    title: "Contract review",
    description: "Vendor agreement markup",
    startAt: iso(year, 4, 2, 15),
    endAt: iso(year, 4, 2, 16),
    relatedPageSlug: "lawyers",
  }),
  appointment({
    id: "biz-content",
    calendar: "business",
    title: "Content batching",
    description: "YouTube + Instagram drafts",
    startAt: iso(year, 3, 11, 13),
    endAt: iso(year, 3, 11, 16),
    relatedPageSlug: "youtube-videos",
  }),
];

export function organizerPageBySlug(slug: string | undefined) {
  if (!slug) return undefined;
  return organizerPages.find((item) => item.slug === slug);
}

export function organizerPagesByCategory(categorySlug: string) {
  return organizerPages
    .filter((item) => item.categorySlug === categorySlug)
    .sort((a, b) => a.order - b.order);
}
