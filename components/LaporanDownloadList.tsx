import type { LaporanMeta } from "@/lib/types";

export default function LaporanDownloadList({
  laporan,
}: {
  laporan: LaporanMeta[];
}) {
  if (laporan.length === 0) {
    return (
      <p className="text-sm text-ink-muted">
        Belum ada laporan yang tersedia.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {laporan.map((l) => (
        <div
          key={l.year}
          className="flex flex-col gap-4 rounded-xl border border-surface-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-brand-600">
              Tahun {l.year}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-ink">{l.title}</h3>
            <p className="mt-1 max-w-2xl text-sm text-ink-muted">{l.summary}</p>
          </div>
          <a
            href={l.fileUrl}
            download
            className="btn-primary shrink-0 self-start sm:self-auto"
          >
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
                d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"
              />
            </svg>
            Unduh PDF
          </a>
        </div>
      ))}
    </div>
  );
}
