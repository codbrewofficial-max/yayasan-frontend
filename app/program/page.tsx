import { getSiteConfig, getAllProgramsMeta, getProgramCategories } from "@/lib/data";
import ProgramFilter from "@/components/ProgramFilter";
import Watermark from "@/components/Watermark";

export default function ProgramPage() {
  const config = getSiteConfig();
  const programs = getAllProgramsMeta();
  const categories = getProgramCategories();

  return (
    <div className="container-page py-10">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          Program
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
          Program yang kami jalankan
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          Dari pendidikan hingga kesehatan, setiap program dirancang bersama
          masyarakat dan dilaporkan secara terbuka.
        </p>
      </header>

      <div className="mt-10">
        <ProgramFilter programs={programs} categories={categories} />
      </div>

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
    </div>
  );
}
