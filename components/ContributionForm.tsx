"use client";

import { useState } from "react";
import { buildWaLink } from "@/lib/utils";

type Kategori = "Donatur Individu" | "Korporat/CSR" | "Volunteer";

interface ContributionFormProps {
  waNumber: string;
}

export default function ContributionForm({ waNumber }: ContributionFormProps) {
  const [kategori, setKategori] = useState<Kategori>("Donatur Individu");
  const [nama, setNama] = useState("");
  const [kontak, setKontak] = useState("");
  // Fields khusus per kategori
  const [perusahaan, setPerusahaan] = useState("");
  const [keahlian, setKeahlian] = useState("");
  const [ketersediaan, setKetersediaan] = useState("");

  const tabs: Kategori[] = ["Donatur Individu", "Korporat/CSR", "Volunteer"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let pesan =
      `Halo Yayasan Lentera Harapan Bersama, saya tertarik berkontribusi.\n\n` +
      `Kategori: ${kategori}\n` +
      `Nama: ${nama}\n` +
      `Kontak: ${kontak}\n`;

    if (kategori === "Korporat/CSR") {
      pesan += `Perusahaan: ${perusahaan}\n`;
    }
    if (kategori === "Volunteer") {
      pesan += `Keahlian: ${keahlian}\nKetersediaan Waktu: ${ketersediaan}\n`;
    }

    pesan += `\nMohon informasi lebih lanjut mengenai cara berkontribusi. Terima kasih.`;

    window.open(buildWaLink(waNumber, pesan), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <span className="block text-sm font-medium text-ink">Kategori Kontribusi</span>
        <div
          role="tablist"
          aria-label="Kategori kontribusi"
          className="mt-2 flex flex-wrap gap-2"
        >
          {tabs.map((t) => {
            const active = t === kategori;
            return (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setKategori(t)}
                className={
                  "min-h-[44px] rounded-md border px-4 text-sm font-medium transition " +
                  (active
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-surface-line bg-white text-ink hover:bg-surface-muted")
                }
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-ink" htmlFor="cf-nama">
            Nama
          </label>
          <input
            id="cf-nama"
            type="text"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="mt-1 w-full rounded-md border border-surface-line px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-ink" htmlFor="cf-kontak">
            Kontak (telepon/email)
          </label>
          <input
            id="cf-kontak"
            type="text"
            required
            value={kontak}
            onChange={(e) => setKontak(e.target.value)}
            className="mt-1 w-full rounded-md border border-surface-line px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>
      </div>

      {kategori === "Korporat/CSR" && (
        <div>
          <label className="block text-sm font-medium text-ink" htmlFor="cf-perusahaan">
            Nama Perusahaan / Institusi
          </label>
          <input
            id="cf-perusahaan"
            type="text"
            required
            value={perusahaan}
            onChange={(e) => setPerusahaan(e.target.value)}
            className="mt-1 w-full rounded-md border border-surface-line px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
        </div>
      )}

      {kategori === "Volunteer" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink" htmlFor="cf-keahlian">
              Keahlian / Minat
            </label>
            <input
              id="cf-keahlian"
              type="text"
              required
              placeholder="mis. dokumentasi, pengajaran, logistik"
              value={keahlian}
              onChange={(e) => setKeahlian(e.target.value)}
              className="mt-1 w-full rounded-md border border-surface-line px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-ink"
              htmlFor="cf-ketersediaan"
            >
              Ketersediaan Waktu
            </label>
            <input
              id="cf-ketersediaan"
              type="text"
              required
              placeholder="mis. akhir pekan, 5 jam/minggu"
              value={ketersediaan}
              onChange={(e) => setKetersediaan(e.target.value)}
              className="mt-1 w-full rounded-md border border-surface-line px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
            />
          </div>
        </div>
      )}

      <button type="submit" className="btn-accent min-h-[44px]">
        Kirim Via WhatsApp
      </button>
    </form>
  );
}
