import Link from "next/link";
import {
  getSiteConfig,
  getFeaturedPrograms,
  getYayasanInfo,
} from "@/lib/data";
import ProgramCard from "@/components/ProgramCard";
import ImpactStats from "@/components/ImpactStats";
import WhatsAppPopup from "@/components/WhatsAppPopup";
import WhatsAppButton from "@/components/WhatsAppButton";
import Watermark from "@/components/Watermark";

export default function HomePage() {
  const config = getSiteConfig();
  const featured = getFeaturedPrograms();
  const info = getYayasanInfo();

  return (
    <div className="container-page py-10">
      {/* Hero */}
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            Yayasan sosial nirlaba
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Kami mengelola kebaikan Anda dengan transparansi penuh.
          </h1>
          <p className="mt-5 max-w-xl text-base text-ink-muted">
            Setiap kontribusi Anda kami kelola dengan transparan — lihat laporan
            kami dan mari berdampak bersama. Kami menghubungkan donor dengan
            dampak nyata di lapangan, dan mendokumentasikannya secara terbuka.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/kontribusi" className="btn-accent min-h-[44px]">
              Cara Berkontribusi
            </Link>
            <Link href="/transparansi" className="btn-ghost min-h-[44px]">
              Lihat Transparansi
            </Link>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/programs/sosial.jpg"
            alt="Kegiatan sosial kemanusiaan yayasan"
            className="h-72 w-full object-cover sm:h-96"
          />
          {!config.isPaid && <Watermark variant="image" isPaid={config.isPaid} />}
        </div>
      </section>

      {/* Impact */}
      <section className="mt-14">
        <ImpactStats
          totalBeneficiaries={info.totalBeneficiaries}
          totalPrograms={info.totalPrograms}
          foundedYear={info.foundedYear}
          caption="Dampak yang sudah kami pertanggungjawabkan"
        />
      </section>

      {/* Featured programs */}
      <section className="mt-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              Program Unggulan
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Beberapa program yang sedang kami jalankan bersama masyarakat.
            </p>
          </div>
          <Link
            href="/program"
            className="hidden text-sm font-medium text-brand-700 hover:underline sm:block"
          >
            Lihat semua →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
      </section>

      {/* Contribution CTA */}
      <section className="mt-16 overflow-hidden rounded-2xl bg-brand-50 px-6 py-10 sm:px-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-brand-800">
              Siap berdampak bersama kami?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-ink-muted">
              Baik sebagai individu, perusahaan, maupun relawan — ada cara
              berkontribusi yang tepat untuk Anda. Kami siap menjelaskan langkah
              pertamanya.
            </p>
          </div>
          <WhatsAppButton
            waNumber={config.wa_number}
            context="kontribusi"
            message="Saya ingin mengetahui cara berkontribusi untuk yayasan."
            label="Mulai Percakapan"
            className="bg-green-600 px-5 py-2.5"
          />
        </div>
      </section>

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}

      <WhatsAppPopup
        waNumber={config.wa_number}
        text="Halo! Butuh bantuan atau ingin bertanya soal cara berkontribusi?"
        trigger="load"
        delayMs={5000}
      />
    </div>
  );
}
