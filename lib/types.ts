export interface SiteConfig {
  site_name: string;
  wa_number: string;
  email?: string;
  address?: string;
  business_hours?: string;
  isPaid: boolean;
  value_props: string[];
}

export type ProgramCategory =
  | "Pendidikan"
  | "Sosial & Kemanusiaan"
  | "Lingkungan"
  | "Kesehatan";

export type ProgramStatus = "Berjalan" | "Selesai";

export interface Program {
  title: string;
  slug: string;
  category: ProgramCategory;
  status: ProgramStatus;
  startDate: string;
  beneficiaries: number;
  location: string;
  featured: boolean;
  summary: string;
  coverImage: string;
  gallery: string[];
  content: string;
}

export interface ProgramMeta {
  title: string;
  slug: string;
  category: ProgramCategory;
  status: ProgramStatus;
  startDate: string;
  beneficiaries: number;
  location: string;
  featured: boolean;
  summary: string;
  coverImage: string;
  gallery: string[];
}

export interface Pengurus {
  name: string;
  role: string;
  photo: string;
}

export interface YayasanInfo {
  foundedYear: number;
  totalBeneficiaries: number;
  totalPrograms: number;
  pengurus: Pengurus[];
  content: string;
}

export interface Laporan {
  title: string;
  year: number;
  fileUrl: string;
  summary: string;
}

export interface LaporanMeta {
  title: string;
  year: number;
  fileUrl: string;
  summary: string;
}
