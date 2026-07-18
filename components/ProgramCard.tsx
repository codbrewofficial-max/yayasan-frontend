import Link from "next/link";
import type { ProgramMeta } from "@/lib/types";

export default function ProgramCard({ program }: { program: ProgramMeta }) {
  const href = `/program/${program.slug}`;
  const statusColor =
    program.status === "Berjalan"
      ? "bg-brand-50 text-brand-700"
      : "bg-surface-muted text-ink-muted";
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-xl border border-surface-line bg-surface transition hover:shadow-md"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={program.coverImage}
          alt={program.title}
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
        <span
          className={
            "absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-medium " +
            statusColor
          }
        >
          {program.status}
        </span>
      </div>
      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-accent-500">
          {program.category}
        </p>
        <h3 className="mt-1 text-base font-semibold text-ink group-hover:text-brand-700">
          {program.title}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-ink-muted">
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21s-7-5.5-7-11a7 7 0 1114 0c0 5.5-7 11-7 11z"
            />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {program.location}
        </p>
        <p className="mt-3 text-sm font-medium text-brand-700">
          {program.beneficiaries.toLocaleString("id-ID")} penerima manfaat
        </p>
      </div>
    </Link>
  );
}
