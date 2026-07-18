import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getProgramBySlug,
  getSiteConfig,
  getAllProgramsMeta,
} from "@/lib/data";
import { renderMarkdown } from "@/lib/data";
import Gallery from "@/components/Gallery";
import WhatsAppButton from "@/components/WhatsAppButton";
import Watermark from "@/components/Watermark";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllProgramsMeta().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const program = getProgramBySlug(params.slug);
  if (!program) return {};
  return {
    title: program.title,
    description: `Program ${program.category} — ${program.beneficiaries} penerima manfaat di ${program.location}.`,
    openGraph: {
      title: program.title,
      description: program.summary,
      images: program.coverImage ? [program.coverImage] : undefined,
    },
  };
}

export default async function ProgramDetailPage({ params }: PageProps) {
  const program = getProgramBySlug(params.slug);
  const config = getSiteConfig();

  if (!program) {
    notFound();
  }

  const html = await renderMarkdown(program.content);

  return (
    <div className="container-page py-10">
      <nav className="text-sm text-ink-muted">
        <a href="/program" className="hover:text-brand-700">
          Program
        </a>{" "}
        / <span className="text-ink">{program.title}</span>
      </nav>

      <header className="mt-4 max-w-3xl">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-500">
            {program.category}
          </span>
          <span
            className={
              "rounded-full px-3 py-1 text-xs font-medium " +
              (program.status === "Berjalan"
                ? "bg-brand-50 text-brand-700"
                : "bg-surface-muted text-ink-muted")
            }
          >
            {program.status}
          </span>
        </div>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
          {program.title}
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Mulai {program.startDate} · {program.location}
        </p>
      </header>

      {/* Cover */}
      <div className="relative mt-6 overflow-hidden rounded-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={program.coverImage}
          alt={program.title}
          className="h-72 w-full object-cover sm:h-96"
        />
        {!config.isPaid && <Watermark variant="image" isPaid={config.isPaid} />}
      </div>

      {/* Impact bar */}
      <section className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-surface-line bg-surface-muted p-6 sm:grid-cols-3">
        <div className="text-center">
          <p className="font-display text-4xl font-semibold text-brand-700">
            {program.beneficiaries.toLocaleString("id-ID")}
          </p>
          <p className="mt-1 text-sm text-ink-muted">Penerima manfaat</p>
        </div>
        <div className="text-center">
          <p className="font-display text-4xl font-semibold text-brand-700">
            {program.category}
          </p>
          <p className="mt-1 text-sm text-ink-muted">Bidang program</p>
        </div>
        <div className="text-center">
          <p className="font-display text-4xl font-semibold text-brand-700">
            {program.status}
          </p>
          <p className="mt-1 text-sm text-ink-muted">Status</p>
        </div>
      </section>

      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <article
          className="prose-yayasan max-w-none text-lg leading-relaxed text-ink-muted lg:col-span-2"
          dangerouslySetInnerHTML={{ __html: html }}
        />

        <aside className="lg:col-span-1">
          <div className="sticky top-20 rounded-xl border border-surface-line bg-surface p-5">
            <h3 className="text-base font-semibold text-ink">
              Tertarik dengan program ini?
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Kami senang berbagi detail lebih lanjut dan cara Anda bisa
              terlibat.
            </p>
            <div className="mt-4">
              <WhatsAppButton
                waNumber={config.wa_number}
                context="detail-program"
                message={`Saya tertarik dengan program "${program.title}". Boleh minta informasi lebih lanjut?`}
                label="Tanya via WhatsApp"
                className="w-full bg-green-600"
              />
            </div>
          </div>
        </aside>
      </div>

      {/* Gallery */}
      {program.gallery.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Galeri Kegiatan
          </h2>
          <div className="relative mt-5">
            <Gallery images={program.gallery} />
            {!config.isPaid && (
              <Watermark variant="image" isPaid={config.isPaid} />
            )}
          </div>
        </section>
      )}

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
    </div>
  );
}
