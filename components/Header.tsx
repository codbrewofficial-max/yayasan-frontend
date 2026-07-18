"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  href: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang Yayasan" },
  { href: "/program", label: "Program" },
  { href: "/transparansi", label: "Transparansi" },
  { href: "/kontak", label: "Kontak" },
];

const CTA = { href: "/kontribusi", label: "Cara Berkontribusi" };

export default function Header({
  siteName,
  isPaid,
}: {
  siteName: string;
  isPaid: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  // Lock body scroll + close on Escape while drawer is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const drawer = (
    <>
      {/* Overlay: gelap + blur, di bawah drawer */}
      {open && (
        <div
          className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
      {/* Drawer: container utama solid, paling atas */}
      <div
        className={
          "fixed right-0 top-0 z-[80] flex h-screen w-[80%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 md:hidden " +
          (open ? "translate-x-0" : "translate-x-full")
        }
        role="dialog"
        aria-modal="true"
        aria-label="Menu navigasi"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-surface-line px-4 py-3">
          <span className="font-display text-base font-semibold text-brand-700">
            {siteName}
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Tutup menu"
            className="inline-flex items-center justify-center rounded-md p-2 text-ink min-h-[44px] min-w-[44px]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav className="flex flex-1 flex-col overflow-y-auto px-2 py-3">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={
                "flex min-h-[44px] items-center rounded-md px-3 py-3 text-base font-medium transition " +
                (isActive(item.href)
                  ? "bg-brand-50 text-brand-700"
                  : "text-ink hover:bg-surface-muted")
              }
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          {!isPaid && (
            <Link
              key="/kenapa-pakai-website-ini"
              href="/kenapa-pakai-website-ini"
              onClick={() => setOpen(false)}
              className={
                "flex min-h-[44px] items-center rounded-md px-3 py-3 text-base font-medium transition " +
                (isActive("/kenapa-pakai-website-ini")
                  ? "bg-accent-50 text-accent-500"
                  : "text-accent-500 hover:bg-accent-50")
              }
              aria-current={
                isActive("/kenapa-pakai-website-ini") ? "page" : undefined
              }
            >
              Kenapa Web Ini?
            </Link>
          )}
        </nav>
        <div className="shrink-0 border-t border-surface-line p-4">
          <Link
            href={CTA.href}
            onClick={() => setOpen(false)}
            className="btn-accent w-full min-h-[44px]"
          >
            {CTA.label}
          </Link>
        </div>
      </div>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-surface-line bg-white/95 backdrop-blur">
      <div className="container-page flex items-center justify-between py-3">
        <Link
          href="/"
          className="font-display text-lg font-semibold text-brand-700"
        >
          {siteName}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                "rounded-md px-3 py-2 text-sm font-medium transition min-h-[44px] inline-flex items-center " +
                (isActive(item.href)
                  ? "text-brand-700 bg-brand-50"
                  : "text-ink-muted hover:text-brand-700 hover:bg-surface-muted")
              }
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          {!isPaid && (
            <Link
              key="/kenapa-pakai-website-ini"
              href="/kenapa-pakai-website-ini"
              className={
                "rounded-md px-3 py-2 text-sm font-medium transition min-h-[44px] inline-flex items-center " +
                (isActive("/kenapa-pakai-website-ini")
                  ? "text-accent-500 bg-accent-50"
                  : "text-accent-500 hover:bg-accent-50")
              }
              aria-current={
                isActive("/kenapa-pakai-website-ini") ? "page" : undefined
              }
            >
              Kenapa Web Ini?
            </Link>
          )}
          <Link href={CTA.href} className="btn-accent ml-2 min-h-[44px]">
            {CTA.label}
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Buka menu"
          aria-expanded={open}
          className="inline-flex items-center justify-center rounded-md p-2 text-ink md:hidden min-h-[44px] min-w-[44px]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {/* Drawer diportal ke body agar lepas dari stacking context header */}
      {mounted && createPortal(drawer, document.body)}
    </header>
  );
}
