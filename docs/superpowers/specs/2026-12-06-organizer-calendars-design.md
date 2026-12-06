# Organizer topics + Home/Business calendars

## Decision
Option B: global Home and Business calendars. Each topic page embeds a month view and an Annual button that opens the shared calendars with `?from=<slug>`.

## Data
- `organizerPages` Mongo collection: `slug`, `title`, `pageTitle`, `clientPrompt`, `detail`, `description`, `categorySlug`, `order`
- `appointments` Mongo collection: `id`, `calendar` (`home`|`business`), `title`, `notes`, `startAt`, `endAt`, `relatedPageSlug?`
- Unique indexes: `organizerPages.slug`, `appointments.id`, plus `{ calendar, startAt }`

## Routes
- `/topics/[slug]` — page title, prompt, detail, month calendar, Annual + Home/Business links
- `/calendar/home` and `/calendar/business` — month or annual view

## Slugs
All topic/subcategory slugs are unique kebab-case aligned to the homepage column titles.
