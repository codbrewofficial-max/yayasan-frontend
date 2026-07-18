"use client";

import { useState } from "react";
import ProgramCard from "@/components/ProgramCard";
import type { ProgramMeta } from "@/lib/types";

export default function ProgramFilter({
  programs,
  categories,
}: {
  programs: ProgramMeta[];
  categories: string[];
}) {
  const [active, setActive] = useState<string>("Semua");

  const filtered =
    active === "Semua"
      ? programs
      : programs.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActive("Semua")}
          className={
            "min-h-[44px] rounded-full border px-4 text-sm font-medium transition " +
            (active === "Semua"
              ? "border-brand-600 bg-brand-600 text-white"
              : "border-surface-line bg-white text-ink hover:bg-surface-muted")
          }
        >
          Semua
        </button>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={
              "min-h-[44px] rounded-full border px-4 text-sm font-medium transition " +
              (active === c
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-surface-line bg-white text-ink hover:bg-surface-muted")
            }
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 text-sm text-ink-muted">
          Belum ada program pada kategori ini.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
      )}
    </div>
  );
}
