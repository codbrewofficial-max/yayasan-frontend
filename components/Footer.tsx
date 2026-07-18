import Link from "next/link";
import Watermark from "./Watermark";
import { getAllProgramsMeta, getSiteConfig } from "@/lib/data";

interface FooterProps {
  siteName: string;
  address?: string;
  businessHours?: string;
  waNumber?: string;
  email?: string;
  isPaid: boolean;
}

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang Yayasan" },
  { href: "/program", label: "Program" },
  { href: "/transparansi", label: "Transparansi / Laporan" },
  { href: "/kontribusi", label: "Cara Berkontribusi" },
  { href: "/kontak", label: "Kontak" },
];

function SocialIcon({ d, label }: { d: string; label: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-brand-100 transition hover:bg-brand-600 hover:text-white"
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d={d} />
      </svg>
    </a>
  );
}

export default function Footer({
  siteName,
  address,
  businessHours,
  waNumber,
  email,
  isPaid,
}: FooterProps) {
  const programs = getAllProgramsMeta()
    .filter((p) => p.featured)
    .slice(0, 3);
  const config = getSiteConfig();

  return (
    <footer className="mt-20 border-t border-surface-line bg-brand-800 text-brand-50">
      <div className="container-page py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand + social */}
          <div>
            <p className="font-display text-lg font-semibold">{siteName}</p>
            <p className="mt-2 max-w-xs text-sm text-brand-200">
              Yayasan nirlaba yang mengelola kebaikan donatur dengan transparansi
              penuh — menghubungkan kontribusi Anda dengan dampak nyata di
              lapangan.
            </p>
            <div className="mt-4 flex gap-2">
              <SocialIcon
                label="Instagram"
                d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4a3.8 3.8 0 01-1.4-.9 3.8 3.8 0 01-.9-1.4c-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1C2.6 9.9 2.6 10.3 2.6 12s0 2.1.1 3.3c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-3.3s0-2.1-.1-3.3c-.1-1.1-.2-1.7-.4-2.1a3.5 3.5 0 00-.8-1.3 3.5 3.5 0 00-1.3-.8c-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 110 9.8 4.9 4.9 0 010-9.8zm0 1.8a3.1 3.1 0 100 6.2 3.1 3.1 0 000-6.2zm5.1-.3a1.1 1.1 0 110 2.3 1.1 1.1 0 010-2.3z"
              />
              <SocialIcon
                label="Facebook"
                d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.6v8h3.6z"
              />
              <SocialIcon
                label="YouTube"
                d="M23 7.5a3 3 0 00-2.1-2.1C19 4.9 12 4.9 12 4.9s-7 0-8.9.5A3 3 0 001 7.5C.5 9.4.5 12 .5 12s0 2.6.5 4.5a3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1c.5-1.9.5-4.5.5-4.5s0-2.6-.5-4.5zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z"
              />
            </div>
          </div>

          {/* Navigasi */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-200">
              Navigasi
            </p>
            <ul className="mt-3 space-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-brand-100 hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Program quick links */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-200">
              Program Unggulan
            </p>
            <ul className="mt-3 space-y-2">
              {programs.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/program/${p.slug}`}
                    className="text-sm text-brand-100 hover:text-white"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-200">
              Kontak
            </p>
            <ul className="mt-3 space-y-2 text-sm text-brand-100">
              {waNumber && (
                <li>
                  <span className="text-brand-200">WhatsApp:</span>{" "}
                  <a
                    href={`https://wa.me/${waNumber.replace(/[^0-9]/g, "")}`}
                    className="hover:text-white"
                  >
                    {waNumber}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <span className="text-brand-200">Email:</span>{" "}
                  <a href={`mailto:${email}`} className="hover:text-white">
                    {email}
                  </a>
                </li>
              )}
              {address && (
                <li>
                  <span className="text-brand-200">Lokasi:</span> {address}
                </li>
              )}
              {businessHours && (
                <li>
                  <span className="text-brand-200">Jam:</span> {businessHours}
                </li>
              )}
              <li className="pt-1">
                <Link
                  href="/transparansi"
                  className="inline-flex items-center gap-1 font-medium text-white hover:underline"
                >
                  Lihat Transparansi &amp; Laporan →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-10 flex flex-col gap-3 border-t border-brand-700 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-brand-200">
            © {new Date().getFullYear()} {siteName}. Seluruh hak cipta
            dilindungi.
          </p>
          <Watermark variant="footer" isPaid={isPaid} />
        </div>
      </div>
    </footer>
  );
}
