interface ImpactStatsProps {
  totalBeneficiaries: number;
  totalPrograms: number;
  foundedYear: number;
  caption?: string;
}

export default function ImpactStats({
  totalBeneficiaries,
  totalPrograms,
  foundedYear,
  caption,
}: ImpactStatsProps) {
  const currentYear = new Date().getFullYear();
  const yearsActive = Math.max(1, currentYear - foundedYear);

  const stats = [
    {
      value: totalBeneficiaries.toLocaleString("id-ID"),
      label: "Penerima Manfaat",
      hint: "terlayani di seluruh program",
    },
    {
      value: totalPrograms.toString(),
      label: "Program Berjalan & Terselesaikan",
      hint: "lintas pendidikan, sosial, lingkungan & kesehatan",
    },
    {
      value: `${yearsActive}+`,
      label: "Tahun Mengelola Amanah",
      hint: `sejak ${foundedYear}`,
    },
  ];

  return (
    <section className="rounded-xl bg-brand-700 px-6 py-10 text-white shadow-sm sm:px-10">
      {caption && (
        <p className="mb-6 text-center text-sm font-medium uppercase tracking-wide text-brand-200">
          {caption}
        </p>
      )}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display text-5xl font-semibold leading-none text-white sm:text-6xl">
              {s.value}
            </p>
            <p className="mt-3 text-base font-semibold text-brand-50">{s.label}</p>
            <p className="mt-1 text-sm text-brand-200">{s.hint}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
