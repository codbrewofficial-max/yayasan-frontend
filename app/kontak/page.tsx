import { getSiteConfig } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import Watermark from "@/components/Watermark";

export default function KontakPage() {
  const config = getSiteConfig();

  return (
    <div className="container-page py-10">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
          Kontak
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-ink">
          Hubungi kami
        </h1>
        <p className="mt-3 text-base text-ink-muted">
          Punya pertanyaan, ingin berkunjung, atau sekadar menyapa? Kami senang
          mendengar dari Anda.
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold text-ink">Informasi Kontak</h2>
          <dl className="mt-4 space-y-4 text-sm">
            {config.address && (
              <div>
                <dt className="font-medium text-ink">Alamat</dt>
                <dd className="mt-1 text-ink-muted">{config.address}</dd>
              </div>
            )}
            {config.business_hours && (
              <div>
                <dt className="font-medium text-ink">Jam Operasional</dt>
                <dd className="mt-1 text-ink-muted">{config.business_hours}</dd>
              </div>
            )}
            <div>
              <dt className="font-medium text-ink">WhatsApp</dt>
              <dd className="mt-2">
                <WhatsAppButton
                  waNumber={config.wa_number}
                  message="Halo, saya ingin bertanya lebih lanjut tentang yayasan."
                  label="Chat via WhatsApp"
                  className="bg-green-600"
                />
              </dd>
            </div>
          </dl>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-ink">Kirim Pesan</h2>
          <div className="mt-4">
            <ContactForm
              waNumber={config.wa_number}
              siteName={config.site_name}
            />
          </div>
        </div>
      </div>

      {!config.isPaid && <Watermark variant="inline" isPaid={config.isPaid} />}
    </div>
  );
}
