import Link from "next/link";
import { redirect } from "next/navigation";
import { getSiteConfig } from "@/lib/data";
import WhatsAppButton from "@/components/WhatsAppButton";
import Watermark from "@/components/Watermark";

const BENEFITS = [
  {
    title: "Ditemukan Calon Pelanggan Baru",
    desc: "Website di-optimasi SEO supaya muncul di pencarian Google, bukan cuma mengandalkan relasi atau mulut ke mulut.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.3-4.3M11 19a8 8 0 110-16 8 8 0 010 16z"
      />
    ),
  },
  {
    title: "Kesan Profesional & Terpercaya",
    desc: "Desain dibuat khusus menyesuaikan karakter bisnis Anda, bukan template generik yang terlihat sama dengan milik orang lain.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    ),
  },
  {
    title: "Leads Otomatis Lewat WhatsApp",
    desc: "Pengunjung bisa langsung menghubungi Anda via WA dari mana saja di halaman, sehingga lebih mudah menuju proses closing.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.4-3.6 8-8 8a9 9 0 01-4-1L3 20l1-4a8 8 0 1117-4z"
      />
    ),
  },
  {
    title: "Nyaman Diakses dari HP",
    desc: "Tampilan otomatis menyesuaikan di semua perangkat, dari layar HP sampai monitor desktop, tanpa perlu zoom-zoom.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 18h.01M8 21h8a1 1 0 001-1V4a1 1 0 00-1-1H8a1 1 0 00-1 1v16a1 1 0 001 1z"
      />
    ),
  },
  {
    title: "Data Pengunjung Terukur",
    desc: "Terintegrasi Google Analytics, jadi Anda tahu siapa saja yang berkunjung, dari mana, dan apa yang mereka cari.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 3v18h18M7 14l3-3 3 3 5-5"
      />
    ),
  },
  {
    title: "Bisa Berkembang ke Depannya",
    desc: "Tersedia opsi upgrade supaya kelak Anda bisa mengelola sendiri isinya, tanpa harus terus-menerus minta bantuan teknis.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13 7h8m0 0v8m0-8l-8 8-4-4-4 4V7a1 1 0 011-1h12z"
      />
    ),
  },
];

export default function KenapaPakaiWebsiteIniPage() {
  const config = getSiteConfig();

  // Route-level protection: halaman ini hanya untuk mode demo (isPaid === false).
  if (config.isPaid) {
    redirect("/");
  }

  return (
    <div className="container-page py-10">
      {/* Hero */}
      <section className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          Untuk Calon Klien
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          Bisnis Anda bagus. Sayangnya, orang asing belum tahu.
        </h1>
        <p className="mt-5 text-lg text-ink-muted">
          Banyak usaha baik cuma dikenal lewat mulut ke mulut — pelanggan lama
          yang menyebar kabar ke temannya. Website ini adalah caranya agar
          orang yang belum kenal sama sekali bisa menemukan Anda di Google,
          percaya, dan langsung menghubungi.
        </p>
      </section>

      {/* Benefits grid */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Kenapa pakai website ini?
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Enam alasan sederhana mengapa website ini membantu bisnis Anda
          ditemukan dan dipercaya.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b) => (
            <div
              key={b.title}
              className="rounded-xl border border-surface-line bg-surface p-5"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  {b.icon}
                </svg>
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink">
                {b.title}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mt-14 overflow-hidden rounded-2xl bg-brand-700 px-6 py-10 text-center sm:px-10">
        <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
          Tertarik punya website seperti ini untuk bisnis Anda?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-brand-100">
          Hubungi kami dan ceritakan usaha Anda. Kami bantu buatkan website yang
          sama nyamannya — dan sama bergunanya — seperti yang Anda lihat ini.
        </p>
        <div className="mt-6 flex justify-center">
          <WhatsAppButton
            waNumber={config.wa_number}
            message="Halo, saya tertarik punya website seperti ini untuk bisnis saya. Boleh info lebih lanjut?"
            label="Hubungi Kami"
            className="bg-green-600 px-5 py-2.5"
          />
        </div>
      </section>

      {/* Demo notice */}
      <div className="mt-10 rounded-md border border-dashed border-surface-line bg-surface-muted p-4 text-center text-sm text-ink-muted">
        Ini adalah situs demo. Halaman ini otomatis disembunyikan begitu website
        resmi diserahkan kepada klien.
      </div>

      <div className="mt-6">
        <Watermark variant="inline" isPaid={config.isPaid} />
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/"
          className="text-sm font-medium text-brand-700 hover:underline"
        >
          ← Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
