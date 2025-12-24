import jsPDF from "jspdf";
import { RegistrationData } from "@/store/registrationStore";

export const generateKartuPeserta = (data: RegistrationData, noPendaftaran: string) => {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: [210, 99], // ID Card size
  });

  // Background - Dark Teal
  doc.setFillColor(30, 70, 60); // Primary color (dark teal)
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
  addInfo("NISN", data.nisn);
  addInfo("Nama Lengkap", data.nama_lengkap);
  addInfo("Tempat, Tgl Lahir", `${data.tempat_lahir}, ${data.tanggal_lahir}`);
  addInfo("Asal Sekolah", data.asal_sekolah);
  addInfo("Jalur", "PRESTASI");

  // QR Code placeholder (right side)
  doc.setFillColor(229, 231, 235);
  doc.rect(165, 45, 30, 30, "F");
  doc.setTextColor(156, 163, 175);
  doc.setFontSize(7);
  doc.setFont("helvetica", "normal");
  doc.text("QR CODE", 180, 62, { align: "center" });

  // Footer
  doc.setFontSize(7);
  doc.setTextColor(107, 114, 128);
  doc.text("Kartu ini wajib dibawa saat verifikasi dan tes kesehatan", 105, 92, { align: "center" });

  return doc;
};

export const generateBuktiPendaftaran = (data: RegistrationData, noPendaftaran: string) => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();

  // Header - Dark Teal
  doc.setFillColor(30, 70, 60);
  doc.rect(0, 0, pageWidth, 40, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("BUKTI PENDAFTARAN", pageWidth / 2, 18, { align: "center" });
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("SPMB JALUR PRESTASI TAHUN 2025", pageWidth / 2, 28, { align: "center" });

  // Registration Number
  doc.setFillColor(245, 247, 250);
  doc.rect(20, 50, pageWidth - 40, 20, "F");
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(10);
  doc.text("Nomor Pendaftaran:", 30, 60);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(noPendaftaran, 30, 66);

  // Data Diri Section
  let y = 85;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 70, 60); // Dark teal
  doc.text("DATA DIRI CALON SISWA", 20, y);
  y += 3;
  doc.setDrawColor(30, 70, 60);
  doc.line(20, y, pageWidth - 20, y);
  y += 10;

  const addField = (label: string, value: string) => {
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(107, 114, 128);
    doc.text(label, 20, y);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30, 41, 59);
    doc.text(value || "-", 70, y);
    y += 7;
  };

  addField("NISN", data.nisn);
  addField("Nama Lengkap", data.nama_lengkap);
  addField("Tempat Lahir", data.tempat_lahir);
  addField("Tanggal Lahir", data.tanggal_lahir);
  addField("Jenis Kelamin", data.jenis_kelamin === "L" ? "Laki-laki" : "Perempuan");
  addField("Agama", data.agama);
  addField("Alamat", data.alamat);
  addField("No. HP", data.no_hp);
  addField("Email", data.email);
  addField("Asal Sekolah", data.asal_sekolah);

  // Data Orang Tua Section
  y += 10;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 70, 60);
  doc.text("DATA ORANG TUA", 20, y);
  y += 3;
  doc.line(20, y, pageWidth - 20, y);
  y += 10;

  addField("Nama Ayah", data.nama_ayah);
  addField("Pekerjaan Ayah", data.pekerjaan_ayah);
  addField("Nama Ibu", data.nama_ibu);
  addField("Pekerjaan Ibu", data.pekerjaan_ibu);

  // Nilai Rapor Section
  y += 10;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 70, 60);
  doc.text("NILAI RAPOR", 20, y);
  y += 3;
  doc.line(20, y, pageWidth - 20, y);
  y += 10;

  // Table header
  doc.setFillColor(245, 247, 250);
  doc.rect(20, y - 5, pageWidth - 40, 8, "F");
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 41, 59);

  const colWidth = (pageWidth - 40) / 5;
  const subjects = ["MTK", "IPA", "IPS", "B.Indo", "B.Ing"];
  const values = [data.nilai_mtk, data.nilai_ipa, data.nilai_ips, data.nilai_bind, data.nilai_bing];

  subjects.forEach((subj, i) => {
    doc.text(subj, 20 + colWidth * i + colWidth / 2, y, { align: "center" });
  });

  y += 8;
  doc.setFont("helvetica", "normal");
  values.forEach((val, i) => {
    doc.text(val || "-", 20 + colWidth * i + colWidth / 2, y, { align: "center" });
  });

  // Average
  y += 10;
  const avg = (
    (Number(data.nilai_mtk || 0) +
      Number(data.nilai_ipa || 0) +
      Number(data.nilai_ips || 0) +
      Number(data.nilai_bind || 0) +
      Number(data.nilai_bing || 0)) / 5
  ).toFixed(2);
  doc.setFont("helvetica", "bold");
  doc.text(`Rata-rata: ${avg}`, pageWidth - 20, y, { align: "right" });

  // Footer
  y = 270;
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(107, 114, 128);
  doc.text("Dokumen ini dicetak secara otomatis dan sah tanpa tanda tangan.", pageWidth / 2, y, { align: "center" });
  doc.text(`Dicetak pada: ${new Date().toLocaleString("id-ID")}`, pageWidth / 2, y + 5, { align: "center" });

  return doc;
};

export const downloadPDF = (doc: jsPDF, filename: string) => {
  doc.save(filename);
};
