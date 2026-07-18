import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";
import type {
  SiteConfig,
  Program,
  ProgramMeta,
  YayasanInfo,
  LaporanMeta,
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const ITEMS_DIR = path.join(DATA_DIR, "items");
const PROGRAMS_DIR = path.join(DATA_DIR, "programs");
const LAPORAN_DIR = path.join(DATA_DIR, "laporan");

function readFileSafe(filePath: string): string {
  return fs.readFileSync(filePath, "utf8");
}

export function getSiteConfig(): SiteConfig {
  const raw = readFileSafe(path.join(DATA_DIR, "site-config.md"));
  const { data } = matter(raw);
  return {
    site_name: data.site_name ?? "Lentera Pasar",
    wa_number: data.wa_number ?? "",
    email: data.email,
    address: data.address,
    business_hours: data.business_hours,
    // Single source of truth for paid status, shared by SEO robots + Watermark.
    isPaid: Boolean(data.isPaid),
    value_props: Array.isArray(data.value_props) ? data.value_props : [],
  };
}

function getFilePaths(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => path.join(dir, f));
}

/* ----------------------------- Programs ----------------------------- */

export function getAllProgramsMeta(): ProgramMeta[] {
  return getFilePaths(PROGRAMS_DIR).map((filePath) => {
    const { data } = matter(readFileSafe(filePath));
    return {
      title: data.title ?? "Tanpa Judul",
      slug: data.slug ?? "",
      category: data.category ?? "Pendidikan",
      status: data.status ?? "Berjalan",
      startDate: data.startDate ?? "",
      beneficiaries: Number(data.beneficiaries ?? 0),
      location: data.location ?? "",
      featured: Boolean(data.featured),
      summary: data.summary ?? "",
      coverImage: data.coverImage ?? "",
      gallery: Array.isArray(data.gallery) ? data.gallery : [],
    };
  });
}

export function getFeaturedPrograms(): ProgramMeta[] {
  return getAllProgramsMeta().filter((p) => p.featured);
}

export function getProgramBySlug(slug: string): Program | null {
  const filePath = path.join(PROGRAMS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const { data, content } = matter(readFileSafe(filePath));
  return {
    title: data.title ?? "Tanpa Judul",
    slug: data.slug ?? slug,
    category: data.category ?? "Pendidikan",
    status: data.status ?? "Berjalan",
    startDate: data.startDate ?? "",
    beneficiaries: Number(data.beneficiaries ?? 0),
    location: data.location ?? "",
    featured: Boolean(data.featured),
    summary: data.summary ?? "",
    coverImage: data.coverImage ?? "",
    gallery: Array.isArray(data.gallery) ? data.gallery : [],
    content,
  };
}

export function getProgramCategories(): string[] {
  const cats = new Set(getAllProgramsMeta().map((p) => p.category));
  return Array.from(cats);
}

/* ----------------------------- Yayasan ------------------------------ */

export function getYayasanInfo(): YayasanInfo {
  const raw = readFileSafe(path.join(DATA_DIR, "yayasan-info.md"));
  const { data, content } = matter(raw);
  const pengurus = Array.isArray(data.pengurus)
    ? data.pengurus.map((p: { name: string; role: string; photo: string }) => ({
        name: p.name ?? "",
        role: p.role ?? "",
        photo: p.photo ?? "",
      }))
    : [];
  return {
    foundedYear: Number(data.foundedYear ?? new Date().getFullYear()),
    totalBeneficiaries: Number(data.totalBeneficiaries ?? 0),
    totalPrograms: Number(data.totalPrograms ?? 0),
    pengurus,
    content,
  };
}

/* ----------------------------- Laporan ------------------------------ */

export function getAllLaporan(): LaporanMeta[] {
  const list = getFilePaths(LAPORAN_DIR).map((filePath) => {
    const { data } = matter(readFileSafe(filePath));
    return {
      title: data.title ?? "Laporan",
      year: Number(data.year ?? 0),
      fileUrl: data.fileUrl ?? "",
      summary: data.summary ?? "",
    } satisfies LaporanMeta;
  });
  return list.sort((a, b) => b.year - a.year);
}

/* --------------------------- Rendering ---------------------------- */

export async function renderMarkdown(markdown: string): Promise<string> {
  const result = await remark().use(remarkHtml).process(markdown);
  return result.toString();
}
