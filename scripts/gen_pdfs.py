import os, zlib, sys

def pdf(title, year, summary):
    lines = [
        "YAYASAN LENTERA HARAPAN BERSAMA",
        "",
        title,
        "Tahun %d" % year,
        "",
        "Dokumen ini adalah laporan tahunan (versi demo/placeholder).",
        "",
        "Ringkasan:",
        summary,
        "",
        "Laporan lengkap memuat pembukuan keuangan, narasi program,",
        "dan profil penerima manfaat. Semua angka di situs ini adalah",
        "data fiktif untuk keperluan demonstrasi desain.",
    ]
    objects = []
    # 1: catalog
    objects.append("<< /Type /Catalog /Pages 2 0 R >>")
    # 2: pages
    objects.append("<< /Type /Pages /Kids [3 0 R] /Count 1 >>")
    # 3: page
    objects.append("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>")

    # build content stream
    stream_parts = ["BT", "/F1 18 Tf", "50 780 Td", "22 TL"]
    def esc(s):
        return s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
    first = True
    for ln in lines:
        if first:
            stream_parts.append("(%s) Tj" % esc(ln))
            first = False
        else:
            stream_parts.append("T* (%s) Tj" % esc(ln))
    stream_parts.append("ET")
    content = "\n".join(stream_parts).encode("latin-1", "replace")
    compressed = zlib.compress(content)
    objects.append("<< /Length %d /Filter /FlateDecode >>\nstream\n" % len(compressed) + compressed.decode("latin-1", "replace") + "\nendstream")

    # 5,6 fonts
    objects.append("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>")
    objects.append("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")

    # assemble
    out = b"%PDF-1.4\n"
    offsets = []
    for i, obj in enumerate(objects, start=1):
        offsets.append(len(out))
        out += ("%d 0 obj\n" % i).encode("latin-1") + obj.encode("latin-1", "replace") + b"\nendobj\n"
    xref_pos = len(out)
    n = len(objects) + 1
    out += ("xref\n0 %d\n" % n).encode("latin-1")
    out += b"0000000000 65535 f \n"
    for off in offsets:
        out += ("%010d 00000 n \n" % off).encode("latin-1")
    out += ("trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF" % (n, xref_pos)).encode("latin-1")
    return out

data = [
    ("laporan-tahunan-2024.pdf", "Laporan Tahunan 2024", 2024,
     "Capaian 2024: 4 program aktif, perluasan ke 3 kabupaten baru, dan audit dana pihak ketiga dengan opini wajar tanpa pengecualian."),
    ("laporan-tahunan-2025.pdf", "Laporan Tahunan 2025", 2025,
     "Capaian 2025: 599 total penerima manfaat terakumulasi, kemitraan CSR dengan 6 perusahaan, dan peluncuran sistem pelaporan daring donor."),
    ("laporan-semester-1-2026.pdf", "Laporan Semester 1 2026", 2026,
     "Laporan berjalan 2026: progres Pos Kesehatan Jalan Kaki dan Dapur Darurat Bersama, serta rencana ekspansi program beasiswa."),
]

out_dir = r"D:\Work\DOCUMENT\LAB.KERKOM.IT\FILE_FILE\WEBSITE\PROJECT\yayasan-frontend\public\laporan"
for fname, title, year, summary in data:
    with open(os.path.join(out_dir, fname), "wb") as f:
        f.write(pdf(title, year, summary))
    print("wrote", fname)
