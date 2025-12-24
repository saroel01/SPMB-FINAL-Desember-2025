// Mock Data untuk SPMB Jalur Prestasi
// Fase 1: Frontend Development

export interface Student {
  id: string;
  nisn: string;
  nama_lengkap: string;
  tempat_lahir: string;
  tanggal_lahir: string;
  jenis_kelamin: "L" | "P";
  agama: string;
  alamat: string;
  no_hp_murid: string;
  email: string;
  asal_sekolah: string;
  foto_url?: string;
  jalur_pendaftaran: "prestasi" | "reguler";
  tanggal_daftar: string;
  status: "draft" | "submitted" | "verified" | "lolos" | "tes" | "ditolak";
  created_at: string;
  updated_at: string;
}

export interface Parent {
  id: string;
  student_id: string;
  nama_ayah: string;
  pekerjaan_ayah: string;
  no_hp_ayah: string;
  nama_ibu: string;
  pekerjaan_ibu: string;
  no_hp_ibu: string;
  alamat_ortu: string;
}

export interface RaporNilai {
  id: string;
  student_id: string;
  semester: number;
  mtk: number;
  ipa: number;
  ips: number;
  bahasa_indonesia: number;
  bahasa_inggris: number;
  rata_rata: number;
}

export interface Achievement {
  id: string;
  student_id: string;
  nama_prestasi: string;
  tingkat: "sekolah" | "kecamatan" | "kabupaten" | "provinsi" | "nasional" | "internasional";
  tahun: number;
  penyelenggara: string;
  peringkat: string;
  dokumen_url?: string;
  status_verifikasi: "pending" | "verified" | "rejected";
}

export interface Document {
  id: string;
  student_id: string;
  jenis: "ijazah" | "akta" | "kk" | "foto" | "rapor" | "sertifikat";
  nama_file: string;
  url: string;
  status: "pending" | "verified" | "rejected";
  catatan?: string;
}

export interface Admin {
  id: string;
  nama: string;
  email: string;
  role: "admin" | "verifikator" | "kepala_sekolah";
  avatar_url?: string;
}

// Mock Students Data
export const mockStudents: Student[] = [
  {
    id: "STD001",
    nisn: "0012345678",
    nama_lengkap: "Ahmad Rizky Pratama",
    tempat_lahir: "Jakarta",
    tanggal_lahir: "2010-05-15",
    jenis_kelamin: "L",
    agama: "Islam",
    alamat: "Jl. Merdeka No. 123, Jakarta Selatan",
    no_hp_murid: "+6281234567890",
    email: "ahmad.rizky@email.com",
    asal_sekolah: "SMP Negeri 1 Jakarta",
    foto_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=200&fit=crop",
    jalur_pendaftaran: "prestasi",
    tanggal_daftar: "2025-01-10",
    status: "verified",
    created_at: "2025-01-10T08:00:00Z",
    updated_at: "2025-01-12T10:30:00Z",
  },
  {
    id: "STD002",
    nisn: "0012345679",
    nama_lengkap: "Siti Nurhaliza",
    tempat_lahir: "Bandung",
    tanggal_lahir: "2010-08-22",
    jenis_kelamin: "P",
    agama: "Islam",
    alamat: "Jl. Asia Afrika No. 45, Bandung",
    no_hp_murid: "+6281234567891",
    email: "siti.nurhaliza@email.com",
    asal_sekolah: "SMP Negeri 3 Bandung",
    foto_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=200&fit=crop",
    jalur_pendaftaran: "prestasi",
    tanggal_daftar: "2025-01-11",
    status: "submitted",
    created_at: "2025-01-11T09:00:00Z",
    updated_at: "2025-01-11T09:00:00Z",
  },
  {
    id: "STD003",
    nisn: "0012345680",
    nama_lengkap: "Budi Santoso",
    tempat_lahir: "Surabaya",
    tanggal_lahir: "2010-03-10",
    jenis_kelamin: "L",
    agama: "Kristen",
    alamat: "Jl. Pemuda No. 78, Surabaya",
    no_hp_murid: "+6281234567892",
    email: "budi.santoso@email.com",
    asal_sekolah: "SMP Negeri 5 Surabaya",
    jalur_pendaftaran: "prestasi",
    tanggal_daftar: "2025-01-08",
    status: "lolos",
    created_at: "2025-01-08T07:00:00Z",
    updated_at: "2025-01-15T14:00:00Z",
  },
  {
    id: "STD004",
    nisn: "0012345681",
    nama_lengkap: "Dewi Lestari",
    tempat_lahir: "Yogyakarta",
    tanggal_lahir: "2010-11-05",
    jenis_kelamin: "P",
    agama: "Hindu",
    alamat: "Jl. Malioboro No. 12, Yogyakarta",
    no_hp_murid: "+6281234567893",
    email: "dewi.lestari@email.com",
    asal_sekolah: "SMP Negeri 2 Yogyakarta",
    jalur_pendaftaran: "reguler",
    tanggal_daftar: "2025-01-09",
    status: "tes",
    created_at: "2025-01-09T10:00:00Z",
    updated_at: "2025-01-14T16:00:00Z",
  },
  {
    id: "STD005",
    nisn: "0012345682",
    nama_lengkap: "Farhan Maulana",
    tempat_lahir: "Semarang",
    tanggal_lahir: "2010-07-18",
    jenis_kelamin: "L",
    agama: "Islam",
    alamat: "Jl. Pandanaran No. 56, Semarang",
    no_hp_murid: "+6281234567894",
    email: "farhan.maulana@email.com",
    asal_sekolah: "SMP Negeri 4 Semarang",
    jalur_pendaftaran: "reguler",
    tanggal_daftar: "2025-01-12",
    status: "draft",
    created_at: "2025-01-12T11:00:00Z",
    updated_at: "2025-01-12T11:00:00Z",
  },
];

// Mock Rapor Data
export const mockRapor: RaporNilai[] = [
  { id: "RAP001", student_id: "STD001", semester: 1, mtk: 90, ipa: 88, ips: 85, bahasa_indonesia: 92, bahasa_inggris: 87, rata_rata: 88.4 },
  { id: "RAP002", student_id: "STD001", semester: 2, mtk: 92, ipa: 90, ips: 87, bahasa_indonesia: 94, bahasa_inggris: 89, rata_rata: 90.4 },
  { id: "RAP003", student_id: "STD001", semester: 3, mtk: 91, ipa: 89, ips: 88, bahasa_indonesia: 93, bahasa_inggris: 90, rata_rata: 90.2 },
  { id: "RAP004", student_id: "STD001", semester: 4, mtk: 93, ipa: 91, ips: 89, bahasa_indonesia: 95, bahasa_inggris: 91, rata_rata: 91.8 },
  { id: "RAP005", student_id: "STD001", semester: 5, mtk: 94, ipa: 92, ips: 90, bahasa_indonesia: 96, bahasa_inggris: 92, rata_rata: 92.8 },
];

// Mock Achievements
export const mockAchievements: Achievement[] = [
  {
    id: "ACH001",
    student_id: "STD001",
    nama_prestasi: "Juara 1 Olimpiade Matematika",
    tingkat: "provinsi",
    tahun: 2024,
    penyelenggara: "Dinas Pendidikan Provinsi DKI Jakarta",
    peringkat: "Juara 1",
    status_verifikasi: "verified",
  },
  {
    id: "ACH002",
    student_id: "STD001",
    nama_prestasi: "Juara 2 Lomba Karya Ilmiah Remaja",
    tingkat: "nasional",
    tahun: 2024,
    penyelenggara: "Kementerian Pendidikan dan Kebudayaan",
    peringkat: "Juara 2",
    status_verifikasi: "verified",
  },
  {
    id: "ACH003",
    student_id: "STD002",
    nama_prestasi: "Juara 3 Olimpiade Sains Nasional",
    tingkat: "kabupaten",
    tahun: 2024,
    penyelenggara: "Dinas Pendidikan Kota Bandung",
    peringkat: "Juara 3",
    status_verifikasi: "pending",
  },
];

// Mock Documents
export const mockDocuments: Document[] = [
  { id: "DOC001", student_id: "STD001", jenis: "ijazah", nama_file: "ijazah_ahmad.pdf", url: "/docs/ijazah_ahmad.pdf", status: "verified" },
  { id: "DOC002", student_id: "STD001", jenis: "akta", nama_file: "akta_ahmad.pdf", url: "/docs/akta_ahmad.pdf", status: "verified" },
  { id: "DOC003", student_id: "STD001", jenis: "kk", nama_file: "kk_ahmad.pdf", url: "/docs/kk_ahmad.pdf", status: "verified" },
  { id: "DOC004", student_id: "STD002", jenis: "ijazah", nama_file: "ijazah_siti.pdf", url: "/docs/ijazah_siti.pdf", status: "pending" },
  { id: "DOC005", student_id: "STD002", jenis: "akta", nama_file: "akta_siti.pdf", url: "/docs/akta_siti.pdf", status: "pending" },
];

// Mock Admin
export const mockAdmin: Admin = {
  id: "ADM001",
  nama: "Dr. Hendra Wijaya, M.Pd",
  email: "admin@spmb.sch.id",
  role: "admin",
  avatar_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
};

// Dashboard Statistics
export const mockDashboardStats = {
  total_pendaftar: 1250,
  terverifikasi: 890,
  menunggu_verifikasi: 245,
  lolos_prestasi: 320,
  jalur_tes: 485,
  ditolak: 85,
  trend_harian: [
    { tanggal: "2025-01-10", jumlah: 45 },
    { tanggal: "2025-01-11", jumlah: 62 },
    { tanggal: "2025-01-12", jumlah: 78 },
    { tanggal: "2025-01-13", jumlah: 55 },
    { tanggal: "2025-01-14", jumlah: 92 },
    { tanggal: "2025-01-15", jumlah: 85 },
    { tanggal: "2025-01-16", jumlah: 110 },
  ],
  distribusi_asal_sekolah: [
    { sekolah: "SMP Negeri 1", jumlah: 120 },
    { sekolah: "SMP Negeri 2", jumlah: 95 },
    { sekolah: "SMP Negeri 3", jumlah: 88 },
    { sekolah: "SMP Swasta A", jumlah: 72 },
    { sekolah: "Lainnya", jumlah: 875 },
  ],
};

// Timeline SPMB
export const mockTimeline = [
  { id: 1, judul: "Pendaftaran Online", tanggal_mulai: "2025-01-01", tanggal_selesai: "2025-01-31", status: "active" },
  { id: 2, judul: "Verifikasi Berkas", tanggal_mulai: "2025-02-01", tanggal_selesai: "2025-02-15", status: "upcoming" },
  { id: 3, judul: "Pengumuman Jalur Prestasi", tanggal_mulai: "2025-02-20", tanggal_selesai: "2025-02-20", status: "upcoming" },
  { id: 4, judul: "Tes Tulis (Jalur Tes)", tanggal_mulai: "2025-02-25", tanggal_selesai: "2025-02-25", status: "upcoming" },
  { id: 5, judul: "Pengumuman Final", tanggal_mulai: "2025-03-01", tanggal_selesai: "2025-03-01", status: "upcoming" },
  { id: 6, judul: "Daftar Ulang", tanggal_mulai: "2025-03-05", tanggal_selesai: "2025-03-15", status: "upcoming" },
];
