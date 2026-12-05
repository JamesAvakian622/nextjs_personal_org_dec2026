This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# 2026_basic_nextjs_tail_clerk_web

## Storefront configuration

- Set `NEXT_PUBLIC_SITE_URL` to the canonical origin for your deployment (for example, `https://store.example.com`). The XML sitemap, robots file, metadata, and structured data use this URL. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used when `NEXT_PUBLIC_SITE_URL` is unset; local development falls back to `http://localhost:3000`.
- Clerk authentication is used for sign-in, user profiles, and order history. To grant skills-management access, set `privateMetadata.role` to `admin` for the user in the Clerk Dashboard. The `/skills/admin` page and its server actions independently verify this role.
- Skills are displayed at `/skills` and stored in MongoDB when `MONGODB_URI` is configured. Without MongoDB, the public page displays the bundled sample skills, but edits are unavailable.
- The light/dark theme toggle is in the header and remembers the selection in browser local storage.
- The privacy, terms, shipping, returns, and cookies pages are drafts for this demonstration storefront. Have them reviewed and replace the sample language with your business-specific policies before accepting real customer orders.
