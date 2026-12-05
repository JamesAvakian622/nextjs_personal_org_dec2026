import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24">
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">Missing</p>
      <h1 className="mt-3 font-display text-5xl">That part is not in the case.</h1>
      <Link href="/catalog" className="mt-6 inline-block text-sm text-stamp">
        Back to the catalog
      </Link>
    </div>
  );
}
