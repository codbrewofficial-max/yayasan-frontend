import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GtmScript from "@/components/tracking/GtmScript";
import GtmNoScript from "@/components/tracking/GtmNoScript";
import Ga4Script from "@/components/tracking/Ga4Script";
import { getSiteConfig } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const { isPaid, site_name } = getSiteConfig();
  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com"
    ),
    title: {
      default: site_name,
      template: `%s · ${site_name}`,
    },
    description:
      "Yayasan Lentera Harapan Bersama — mengelola kebaikan Anda dengan transparansi penuh melalui program pendidikan, sosial, lingkungan, dan kesehatan.",
    robots: {
      index: isPaid,
      follow: isPaid,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const config = getSiteConfig();
  const meta = await generateMetadata();

  return (
    <html lang="id">
      <head>
        <title>{config.site_name}</title>
        <meta name="description" content={meta.description as string} />
        <meta
          name="robots"
          content={config.isPaid ? "index, follow" : "noindex, nofollow"}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <GtmScript />
        <Ga4Script />
      </head>
      <body>
        <GtmNoScript />
        <div className="flex min-h-screen flex-col">
          <Header siteName={config.site_name} isPaid={config.isPaid} />
          <main className="flex-1">{children}</main>
          <Footer
            siteName={config.site_name}
            address={config.address}
            businessHours={config.business_hours}
            waNumber={config.wa_number}
            email={config.email}
            isPaid={config.isPaid}
          />
        </div>
      </body>
    </html>
  );
}
