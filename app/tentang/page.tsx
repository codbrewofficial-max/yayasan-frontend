import { getSiteConfig, getYayasanInfo } from "@/lib/data";
import { renderMarkdown } from "@/lib/data";
import StrukturPengurus from "@/components/StrukturPengurus";
import ImpactStats from "@/components/ImpactStats";
import Watermark from "@/components/Watermark";

export default async function TentangPage() {
  const config = getSiteConfig();
  const info = getYayasanInfo();
  const html = await renderMarkdown(info.content);

  return (
    <div className="container-page py-10">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          Tentang Yayasan
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
          Cerita di balik Lentera Harapan Bersama
        </h1>
      </header>

      <article
        className="prose-yayasan mt-6 max-w-3xl text-lg leading-relaxed text-ink-muted"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      <section className="mt-12">
        <ImpactStats
          totalBeneficiaries={info.totalBeneficiaries}
          totalPrograms={info.totalPrograms}
          foundedYear={info.foundedYear}
          caption="Dampak terakumulasi sejak berdiri"
        />
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Struktur Pengurus
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Kami percaya kredibilitas dimulai dari wajah yang jelas bertanggung
          jawab. Berikut orang-orang yang mengemban amanah kepengurusan.
        </p>
        <div className="mt-6">
          <StrukturPengurus pengurus={info.pengurus} />
        </div>
      </section>

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
    </div>
  );
}
