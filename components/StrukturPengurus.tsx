import type { Pengurus } from "@/lib/types";

export default function StrukturPengurus({
  pengurus,
}: {
  pengurus: Pengurus[];
}) {
  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
      {pengurus.map((p) => (
        <div
          key={p.name}
          className="overflow-hidden rounded-xl border border-surface-line bg-surface text-center"
        >
          <div className="aspect-[3/4] w-full overflow-hidden bg-surface-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.photo}
              alt={`Foto ${p.name}`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-3">
            <p className="text-sm font-semibold text-ink">{p.name}</p>
            <p className="mt-0.5 text-xs font-medium text-brand-600">{p.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
