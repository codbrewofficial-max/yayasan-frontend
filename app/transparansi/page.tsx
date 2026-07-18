import { getSiteConfig, getYayasanInfo, getAllLaporan } from "@/lib/data";
import ImpactStats from "@/components/ImpactStats";
import LaporanDownloadList from "@/components/LaporanDownloadList";
import Watermark from "@/components/Watermark";

export default function TransparansiPage() {
  const config = getSiteConfig();
  const info = getYayasanInfo();
  const laporan = getAllLaporan();

  return (
    <div className="container-page py-10">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          Transparansi
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
          Kepercayaan Anda, kami pertanggungjawabkan
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          Transparansi bukan fitur tambahan — itu alasan utama yayasan ini
          berdiri. Berikut ringkasan dampak dan laporan terbuka kami.
        </p>
      </header>

      <section className="mt-10">
        <ImpactStats
          totalBeneficiaries={info.totalBeneficiaries}
          totalPrograms={info.totalPrograms}
          foundedYear={info.foundedYear}
          caption="Dampak terakumulasi"
        />
      </section>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Laporan Tahunan
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Setiap tahun kami menerbitkan laporan yang memuat narasi program dan
          ringkasan pengelolaan dana. Unduh dokumen lengkapnya di bawah ini.
        </p>
        <div className="mt-6">
          <LaporanDownloadList laporan={laporan} />
        </div>
      </section>

      <section className="mt-14 rounded-xl border border-surface-line bg-surface p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Bagaimana kami mengelola dana
        </h2>
        <div className="mt-5 grid gap-6 sm:grid-cols-3">
          <div>
            <p className="text-sm font-semibold text-brand-700">
              1. Pencatatan penuh
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Setiap rupiah yang masuk tercatat per donor dan per program. Tidak
              ada dana yang tidak terlacak.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-700">
              2. Verifikasi pihak ketiga
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Laporan keuangan kami diaudit secara independen, sehingga angka
              yang Anda baca dapat dipertanggungjawabkan.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-700">
              3. Pelaporan terbuka
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Hasil dan kendala setiap program kami bagikan secara rutin —
              termasuk kepada donor individu sekalipun.
            </p>
          </div>
        </div>
      </section>

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
    </div>
  );
}
