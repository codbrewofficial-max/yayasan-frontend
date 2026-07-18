import { getSiteConfig } from "@/lib/data";
import ContributionForm from "@/components/ContributionForm";
import Watermark from "@/components/Watermark";

const KATEGORI_INFO = [
  {
    title: "Donatur Individu",
    desc: "Kontribusi rutin maupun sesekali dari perorangan. Setiap nominal berarti bagi kami.",
  },
  {
    title: "Korporat / CSR",
    desc: "Kemitraan program CSR yang terukur dan dilaporkan untuk tim keberlanjutan perusahaan Anda.",
  },
  {
    title: "Volunteer",
    desc: "Berdampingan langsung di lapangan — dari dokumentasi, pengajaran, hingga logistik.",
  },
];

export default function KontribusiPage() {
  const config = getSiteConfig();

  return (
    <div className="container-page py-10">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          Cara Berkontribusi
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
          Mari berdampak bersama
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          Setiap kontribusi Anda kami kelola dengan transparan — lihat laporan
          kami dan mari berdampak bersama. Pilih cara yang paling pas untuk Anda.
        </p>
      </header>

      <section className="mt-10 grid gap-5 sm:grid-cols-3">
        {KATEGORI_INFO.map((k) => (
          <div
            key={k.title}
            className="rounded-xl border border-surface-line bg-surface p-5"
          >
            <h3 className="text-base font-semibold text-brand-700">{k.title}</h3>
            <p className="mt-2 text-sm text-ink-muted">{k.desc}</p>
          </div>
        ))}
      </section>

      <section className="mt-12 rounded-2xl border border-surface-line bg-surface-muted p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Formulir Kontribusi
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Isi singkat di bawah ini dan kami akan menghubungi Anda via WhatsApp
          untuk langkah selanjutnya.
        </p>
        <div className="mt-6">
          <ContributionForm waNumber={config.wa_number} />
        </div>
      </section>

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
    </div>
  );
}
