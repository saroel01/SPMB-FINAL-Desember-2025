import jsPDF from "jspdf";
import { RegistrationData } from "@/store/registrationStore";

const emptyNilaiSemester = { mtk: "", ipa: "", ips: "", bind: "", bing: "" };

// Simple QR-like verification code display
const addVerificationCode = (
  doc: jsPDF,
  code: string,
  x: number,
  y: number,
  size: number = 25
) => {
  // Draw a bordered box with verification code
  doc.setDrawColor(30, 70, 60);
  doc.setLineWidth(0.5);
  doc.rect(x, y, size, size, "D");
  
  // Add diagonal pattern for visual distinction
  doc.setDrawColor(30, 70, 60);
  doc.setLineWidth(0.2);
  for (let i = 0; i < size; i += 4) {
    doc.line(x + i, y, x, y + i);
    doc.line(x + size, y + i, x + size - i, y + size);
  }
  
  // Center code text
  doc.setFillColor(255, 255, 255);
  doc.rect(x + 2, y + size / 2 - 4, size - 4, 8, "F");
  doc.setFontSize(6);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 70, 60);
  doc.text(code, x + size / 2, y + size / 2 + 1, { align: "center" });
  
  // Label
  doc.setFontSize(5);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(107, 114, 128);
  doc.text("KODE VERIFIKASI", x + size / 2, y + size + 3, { align: "center" });
};

export const generateKartuPeserta = (
  data: RegistrationData,
  noPendaftaran: string,
  verificationCode: string = "XXXXXXXX"
) => {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: [210, 99],
  });

  // Background - Dark Teal
  doc.setFillColor(30, 70, 60);
  doc.rect(0, 0, 210, 35, "F");

  // Header
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("KARTU PESERTA SPMB", 105, 15, { align: "center" });
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("JALUR PRESTASI TAHUN 2025", 105, 22, { align: "center" });

  // Photo placeholder
  doc.setFillColor(229, 231, 235);
  doc.rect(15, 45, 30, 40, "F");
  if (data.foto_url) {
    try {
      doc.addImage(data.foto_url, "JPEG", 15, 45, 30, 40);
    } catch {
      doc.setTextColor(156, 163, 175);
      doc.setFontSize(8);
      doc.text("FOTO", 30, 67, { align: "center" });
    }
  } else {
    doc.setTextColor(156, 163, 175);
    doc.setFontSize(8);
    doc.text("FOTO 3x4", 30, 67, { align: "center" });
  }

  // Student Info
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(9);

  const infoX = 55;
  let infoY = 45;
  const lineHeight = 7;

  const addInfo = (label: string, value: string) => {
    doc.setFont("helvetica", "normal");
    doc.text(`${label}`, infoX, infoY);
    doc.text(":", infoX + 35, infoY);
    doc.setFont("helvetica", "bold");
    doc.text(value || "-", infoX + 40, infoY);
    infoY += lineHeight;
  };

  addInfo("No. Pendaftaran", noPendaftaran);
  addInfo("NISN", data.nisn || "-");
  addInfo("Nama Lengkap", data.nama_lengkap || "-");
  addInfo("Tempat, Tgl Lahir", `${data.tempat_lahir || "-"}, ${data.tanggal_lahir || "-"}`);
  addInfo("Asal Sekolah", data.asal_sekolah || "-");
  addInfo("Jalur", "PRESTASI");

  // Verification Code (instead of QR placeholder)
  addVerificationCode(doc, verificationCode, 165, 45, 30);

  // Footer
  doc.setFontSize(7);
  doc.setTextColor(107, 114, 128);
  doc.text("Kartu ini wajib dibawa saat verifikasi dan tes kesehatan", 105, 92, { align: "center" });

  return doc;
};

export const generateKartuTes = (
  data: RegistrationData,
  noPendaftaran: string,
  verificationCode: string = "XXXXXXXX"
) => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();

  // Header
  doc.setFillColor(30, 70, 60);
  doc.rect(0, 0, pageWidth, 35, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("KARTU TES JALUR REGULER", pageWidth / 2, 15, { align: "center" });
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("SPMB TAHUN 2025", pageWidth / 2, 24, { align: "center" });

  // Registration Number Box
  doc.setFillColor(245, 247, 250);
  doc.rect(20, 45, pageWidth - 40, 20, "F");
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(10);
  doc.text("Nomor Peserta:", 30, 55);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(noPendaftaran, 30, 62);

  // Photo and Data section
  let y = 75;

  // Photo box
  doc.setFillColor(229, 231, 235);
  doc.rect(20, y, 35, 45, "F");
  if (data.foto_url) {
    try {
      doc.addImage(data.foto_url, "JPEG", 20, y, 35, 45);
    } catch {
      doc.setTextColor(156, 163, 175);
      doc.setFontSize(8);
      doc.text("FOTO 3x4", 37.5, y + 25, { align: "center" });
    }
  } else {
    doc.setTextColor(156, 163, 175);
    doc.setFontSize(8);
    doc.text("FOTO 3x4", 37.5, y + 25, { align: "center" });
  }

  // Data peserta
  const dataX = 65;
  let dataY = y + 5;
  const addData = (label: string, value: string) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(107, 114, 128);
    doc.text(label, dataX, dataY);
    doc.text(":", dataX + 40, dataY);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 41, 59);
    doc.text(value || "-", dataX + 45, dataY);
    dataY += 7;
  };

  addData("Nama Lengkap", data.nama_lengkap || "-");
  addData("NISN", data.nisn || "-");
  addData("Tempat, Tgl Lahir", `${data.tempat_lahir || "-"}, ${data.tanggal_lahir || "-"}`);
  addData("Jenis Kelamin", data.jenis_kelamin === "L" ? "Laki-laki" : data.jenis_kelamin === "P" ? "Perempuan" : "-");
  addData("Asal Sekolah", data.asal_sekolah || "-");
  addData("Jalur Asal", "Prestasi → Reguler");

  // Test Sessions
  y = 135;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 70, 60);
  doc.text("LEMBAR KEHADIRAN TES", 20, y);
  y += 3;
  doc.setDrawColor(30, 70, 60);
  doc.line(20, y, pageWidth - 20, y);
  y += 10;

  // Session boxes
  const boxWidth = (pageWidth - 50) / 2;
  
  // Sesi 1
  doc.setDrawColor(200, 200, 200);
  doc.setFillColor(250, 250, 250);
  doc.rect(20, y, boxWidth, 70, "FD");
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 41, 59);
  doc.text("SESI 1", 20 + boxWidth / 2, y + 10, { align: "center" });
  
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(107, 114, 128);
  doc.text("Tanggal: ........................", 25, y + 25);
  doc.text("Waktu: ...........................", 25, y + 32);
  doc.text("Ruang: ...........................", 25, y + 39);
  
  // TTD Pengawas Sesi 1
  doc.text("Tanda Tangan Pengawas", 25, y + 50);
  doc.setFillColor(255, 255, 255);
  doc.rect(25, y + 52, boxWidth - 15, 15, "FD");
  
  // Sesi 2
  doc.rect(25 + boxWidth + 5, y, boxWidth, 70, "FD");
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 41, 59);
  doc.text("SESI 2", 25 + boxWidth + 5 + boxWidth / 2, y + 10, { align: "center" });
  
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(107, 114, 128);
  doc.text("Tanggal: ........................", 30 + boxWidth + 5, y + 25);
  doc.text("Waktu: ...........................", 30 + boxWidth + 5, y + 32);
  doc.text("Ruang: ...........................", 30 + boxWidth + 5, y + 39);
  
  // TTD Pengawas Sesi 2
  doc.text("Tanda Tangan Pengawas", 30 + boxWidth + 5, y + 50);
  doc.setFillColor(255, 255, 255);
  doc.rect(30 + boxWidth + 5, y + 52, boxWidth - 15, 15, "FD");

  // Catatan
  y += 85;
  doc.setFontSize(8);
  doc.setFont("helvetica", "italic");
  doc.setTextColor(107, 114, 128);
  doc.text("Catatan:", 20, y);
  doc.text("- Kartu tes wajib dibawa saat mengikuti tes", 20, y + 5);
  doc.text("- Peserta wajib hadir 30 menit sebelum tes dimulai", 20, y + 10);
  doc.text("- Membawa alat tulis (pensil 2B, penghapus, dan bolpoin)", 20, y + 15);

  // Add verification code
  addVerificationCode(doc, verificationCode, pageWidth - 45, 75, 25);

  // Footer
  y = 270;
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text("Dokumen ini dicetak otomatis dari sistem SPMB", pageWidth / 2, y, { align: "center" });
  doc.text(`Kode Verifikasi: ${verificationCode}`, pageWidth / 2, y + 5, { align: "center" });
  doc.text(`Dicetak pada: ${new Date().toLocaleString("id-ID")}`, pageWidth / 2, y + 10, { align: "center" });

  return doc;
};

export const generateBuktiPendaftaran = (
  data: RegistrationData,
  noPendaftaran: string,
  verificationCode: string = "XXXXXXXX"
) => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();

  // Header
  doc.setFillColor(30, 70, 60);
  doc.rect(0, 0, pageWidth, 35, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("BUKTI PENDAFTARAN SPMB", pageWidth / 2, 15, { align: "center" });
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("JALUR PRESTASI TAHUN 2025", pageWidth / 2, 24, { align: "center" });

  // Registration Number
  doc.setFillColor(245, 247, 250);
  doc.rect(20, 42, pageWidth - 40, 15, "F");
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(9);
  doc.text("Nomor Pendaftaran:", 25, 50);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text(noPendaftaran, 25, 54);

  let y = 65;
  const leftCol = 20;
  const rightCol = 110;
  const labelWidth = 40;

  const addField = (label: string, value: string, x: number) => {
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(107, 114, 128);
    doc.text(label, x, y);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 41, 59);
    doc.text(value || "-", x + labelWidth, y);
  };

  const addSectionTitle = (title: string) => {
    y += 5;
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 70, 60);
    doc.text(title, leftCol, y);
    y += 2;
    doc.setDrawColor(30, 70, 60);
    doc.line(leftCol, y, pageWidth - leftCol, y);
    y += 6;
  };

  // A. DATA DIRI
  addSectionTitle("A. DATA DIRI PESERTA");

  addField("NISN", data.nisn || "-", leftCol);
  addField("NIK", data.nik || "-", rightCol);
  y += 5;
  addField("Nama Lengkap", data.nama_lengkap || "-", leftCol);
  y += 5;
  addField("Tempat Lahir", data.tempat_lahir || "-", leftCol);
  addField("Tanggal Lahir", data.tanggal_lahir || "-", rightCol);
  y += 5;
  addField("Jenis Kelamin", data.jenis_kelamin === "L" ? "Laki-laki" : data.jenis_kelamin === "P" ? "Perempuan" : "-", leftCol);
  addField("Agama", data.agama || "-", rightCol);
  y += 5;
  addField("Alamat", data.alamat || "-", leftCol);
  y += 5;
  addField("RT/RW", `${data.rt || "-"}/${data.rw || "-"}`, leftCol);
  addField("Dusun", data.dusun || "-", rightCol);
  y += 5;
  addField("Kelurahan", data.kelurahan || "-", leftCol);
  addField("Kecamatan", data.kecamatan || "-", rightCol);
  y += 5;
  addField("Kabupaten", data.kabupaten || "-", leftCol);
  addField("Provinsi", data.provinsi || "-", rightCol);
  y += 5;
  addField("Kode Pos", data.kode_pos || "-", leftCol);
  addField("No. HP", data.no_hp || "-", rightCol);
  y += 5;
  addField("Email", data.email || "-", leftCol);
  y += 5;
  addField("Asal Sekolah", data.asal_sekolah || "-", leftCol);
  addField("NPSN Asal", data.npsn_sekolah_asal || "-", rightCol);
  y += 5;
  addField("Anak Ke", data.anak_ke || "-", leftCol);
  addField("Jml Saudara", data.jumlah_saudara || "-", rightCol);
  y += 5;
  addField("Tinggi Badan", data.tinggi_badan ? `${data.tinggi_badan} cm` : "-", leftCol);
  addField("Berat Badan", data.berat_badan ? `${data.berat_badan} kg` : "-", rightCol);

  // B. DATA ORANG TUA
  addSectionTitle("B. DATA ORANG TUA");

  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 41, 59);
  doc.text("AYAH", leftCol, y);
  doc.text("IBU", rightCol, y);
  y += 5;

  addField("Nama", data.nama_ayah || "-", leftCol);
  addField("Nama", data.nama_ibu || "-", rightCol);
  y += 5;
  addField("NIK", data.nik_ayah || "-", leftCol);
  addField("NIK", data.nik_ibu || "-", rightCol);
  y += 5;
  addField("Tahun Lahir", data.tahun_lahir_ayah || "-", leftCol);
  addField("Tahun Lahir", data.tahun_lahir_ibu || "-", rightCol);
  y += 5;
  addField("Pendidikan", data.pendidikan_ayah || "-", leftCol);
  addField("Pendidikan", data.pendidikan_ibu || "-", rightCol);
  y += 5;
  addField("Pekerjaan", data.pekerjaan_ayah || "-", leftCol);
  addField("Pekerjaan", data.pekerjaan_ibu || "-", rightCol);
  y += 5;
  addField("Penghasilan", data.penghasilan_ayah || "-", leftCol);
  addField("Penghasilan", data.penghasilan_ibu || "-", rightCol);
  y += 5;
  addField("No. HP", data.no_hp_ayah || "-", leftCol);
  addField("No. HP", data.no_hp_ibu || "-", rightCol);
  y += 5;
  addField("Alamat Ortu", data.alamat_ortu || "-", leftCol);

  // C. NILAI RAPOR (page 2)
  doc.addPage();
  y = 20;

  addSectionTitle("C. NILAI RAPOR (Semester 3-5)");

  // Table header
  const tableX = 20;
  const mapels = ["Matematika", "IPA", "IPS", "B. Indonesia", "B. Inggris"];
  const colW = 30;

  doc.setFillColor(30, 70, 60);
  doc.rect(tableX, y, 35, 8, "F");
  doc.rect(tableX + 35, y, colW, 8, "F");
  doc.rect(tableX + 35 + colW, y, colW, 8, "F");
  doc.rect(tableX + 35 + colW * 2, y, colW, 8, "F");
  doc.rect(tableX + 35 + colW * 3, y, colW, 8, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.text("Mata Pelajaran", tableX + 2, y + 5);
  doc.text("Smt 3", tableX + 35 + colW / 2, y + 5, { align: "center" });
  doc.text("Smt 4", tableX + 35 + colW + colW / 2, y + 5, { align: "center" });
  doc.text("Smt 5", tableX + 35 + colW * 2 + colW / 2, y + 5, { align: "center" });
  doc.text("Rata-rata", tableX + 35 + colW * 3 + colW / 2, y + 5, { align: "center" });

  y += 8;

  const sem3 = data.nilai_semester_3 || emptyNilaiSemester;
  const sem4 = data.nilai_semester_4 || emptyNilaiSemester;
  const sem5 = data.nilai_semester_5 || emptyNilaiSemester;
  const mapelKeys = ["mtk", "ipa", "ips", "bind", "bing"] as const;

  mapelKeys.forEach((key, idx) => {
    const v3 = parseFloat(sem3[key]) || 0;
    const v4 = parseFloat(sem4[key]) || 0;
    const v5 = parseFloat(sem5[key]) || 0;
    const count = (v3 > 0 ? 1 : 0) + (v4 > 0 ? 1 : 0) + (v5 > 0 ? 1 : 0);
    const avg = count > 0 ? ((v3 + v4 + v5) / count).toFixed(1) : "-";

    doc.setFillColor(idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 250 : 255);
    doc.rect(tableX, y, 35 + colW * 4, 7, "F");

    doc.setTextColor(30, 41, 59);
    doc.setFont("helvetica", "normal");
    doc.text(mapels[idx], tableX + 2, y + 5);
    doc.text(v3 > 0 ? v3.toString() : "-", tableX + 35 + colW / 2, y + 5, { align: "center" });
    doc.text(v4 > 0 ? v4.toString() : "-", tableX + 35 + colW + colW / 2, y + 5, { align: "center" });
    doc.text(v5 > 0 ? v5.toString() : "-", tableX + 35 + colW * 2 + colW / 2, y + 5, { align: "center" });
    doc.setFont("helvetica", "bold");
    doc.text(avg.toString(), tableX + 35 + colW * 3 + colW / 2, y + 5, { align: "center" });

    y += 7;
  });

  // Total average
  y += 3;
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 70, 60);
  let totalSum = 0;
  let totalCount = 0;
  mapelKeys.forEach(key => {
    [sem3, sem4, sem5].forEach(sem => {
      const v = parseFloat(sem[key]) || 0;
      if (v > 0) { totalSum += v; totalCount++; }
    });
  });
  doc.text(`Rata-rata Keseluruhan: ${totalCount > 0 ? (totalSum / totalCount).toFixed(2) : "-"}`, tableX + 35 + colW * 3 + colW / 2, y, { align: "center" });

  // D. DATA PRESTASI
  y += 10;
  addSectionTitle("D. DATA PRESTASI");

  const prestasi = data.prestasi || [];
  if (prestasi.length === 0) {
    doc.setFontSize(8);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(107, 114, 128);
    doc.text("Tidak ada data prestasi", leftCol, y);
    y += 5;
  } else {
    prestasi.forEach((p, idx) => {
      doc.setFontSize(8);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(30, 41, 59);
      doc.text(`${idx + 1}. ${p.nama_prestasi || "-"}`, leftCol, y);
      y += 4;
      doc.setFont("helvetica", "normal");
      doc.setTextColor(107, 114, 128);
      const tingkatLabel: Record<string, string> = {
        sekolah: "Sekolah", kecamatan: "Kecamatan", kabupaten: "Kabupaten/Kota",
        provinsi: "Provinsi", nasional: "Nasional", internasional: "Internasional"
      };
      doc.text(`   Tingkat: ${tingkatLabel[p.tingkat] || p.tingkat} | Tahun: ${p.tahun || "-"} | Sertifikat: ${p.sertifikat_url ? "Ada" : "Tidak ada"}`, leftCol, y);
      y += 6;
    });
  }

  // E. STATUS DOKUMEN
  y += 5;
  addSectionTitle("E. STATUS DOKUMEN");

  const docs = [
    { label: "Ijazah / SKL", status: data.dokumen_ijazah },
    { label: "Akta Kelahiran", status: data.dokumen_akta },
    { label: "Kartu Keluarga", status: data.dokumen_kk },
  ];

  docs.forEach(d => {
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(30, 41, 59);
    doc.text(`• ${d.label}: ${d.status ? "Sudah diupload" : "Belum diupload"}`, leftCol, y);
    y += 5;
  });

  // F. TANDA TANGAN VERIFIKASI
  y += 10;
  addSectionTitle("F. LEMBAR VERIFIKASI");

  const sigWidth = (pageWidth - 60) / 3;

  // Box 1 - Verifikator
  doc.setDrawColor(200, 200, 200);
  doc.rect(20, y, sigWidth, 45, "D");
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 41, 59);
  doc.text("Verifikator Berkas", 20 + sigWidth / 2, y + 8, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setTextColor(107, 114, 128);
  doc.text("Tanda Tangan:", 25, y + 16);
  doc.rect(25, y + 18, sigWidth - 10, 15, "D");
  doc.text("Nama: ..............................", 25, y + 38);
  doc.text("Tanggal: ............................", 25, y + 43);

  // Box 2 - Pemeriksa Kesehatan
  doc.rect(25 + sigWidth, y, sigWidth, 45, "D");
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 41, 59);
  doc.text("Pemeriksa Kesehatan", 25 + sigWidth + sigWidth / 2, y + 8, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setTextColor(107, 114, 128);
  doc.text("Tanda Tangan:", 30 + sigWidth, y + 16);
  doc.rect(30 + sigWidth, y + 18, sigWidth - 10, 15, "D");
  doc.text("Nama: ..............................", 30 + sigWidth, y + 38);
  doc.text("Tanggal: ............................", 30 + sigWidth, y + 43);

  // Box 3 - Panitia
  doc.rect(30 + sigWidth * 2, y, sigWidth, 45, "D");
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 41, 59);
  doc.text("Ketua Panitia SPMB", 30 + sigWidth * 2 + sigWidth / 2, y + 8, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setTextColor(107, 114, 128);
  doc.text("Tanda Tangan:", 35 + sigWidth * 2, y + 16);
  doc.rect(35 + sigWidth * 2, y + 18, sigWidth - 10, 15, "D");
  doc.text("Nama: ..............................", 35 + sigWidth * 2, y + 38);
  doc.text("Tanggal: ............................", 35 + sigWidth * 2, y + 43);

  // Add verification code to page 2
  addVerificationCode(doc, verificationCode, pageWidth - 35, 20, 20);

  // Footer
  y = 270;
  doc.setFontSize(7);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(107, 114, 128);
  doc.text("Dokumen ini dicetak secara otomatis dari sistem SPMB.", pageWidth / 2, y, { align: "center" });
  doc.text(`Kode Verifikasi: ${verificationCode} | Cek keaslian di spmb.sch.id/verifikasi`, pageWidth / 2, y + 4, { align: "center" });
  doc.text(`Dicetak pada: ${new Date().toLocaleString("id-ID")}`, pageWidth / 2, y + 8, { align: "center" });

  return doc;
};

export const downloadPDF = (doc: jsPDF, filename: string) => {
  doc.save(filename);
};
