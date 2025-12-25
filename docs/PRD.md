# Product Requirements Document (PRD)
# Sistem Penerimaan Murid Baru (SPMB) - Jalur Prestasi

**Versi:** 1.0  
**Tanggal:** 25 Desember 2024  
**Status:** Production

---

## 1. Ringkasan Eksekutif

SPMB (Sistem Penerimaan Murid Baru) adalah aplikasi web untuk pendaftaran siswa baru jalur prestasi. Sistem ini memfasilitasi proses pendaftaran online mulai dari registrasi akun, pengisian data, upload dokumen, hingga verifikasi oleh admin dan pengumuman hasil seleksi.

### 1.1 Tujuan Produk
- Menyediakan platform pendaftaran online yang mudah dan transparan
- Mengelola data pendaftar secara terpusat dan terstruktur
- Mempercepat proses verifikasi dan seleksi siswa baru
- Memberikan transparansi status pendaftaran kepada calon siswa

### 1.2 Target Pengguna
1. **Calon Siswa (Siswa SMP/MTs)** - Pengguna yang mendaftar ke sekolah
2. **Admin/Panitia PPDB** - Pengelola yang memverifikasi dan menyeleksi pendaftar

---

## 2. Arsitektur Sistem

### 2.1 Tech Stack
- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS + shadcn/ui components
- **State Management:** Zustand dengan persist middleware (localStorage)
- **Animasi:** Framer Motion
- **PDF Generation:** jsPDF
- **File Bundling:** JSZip
- **Charts:** Recharts
- **Routing:** React Router DOM v6

### 2.2 Struktur Data

#### Store Utama

```typescript
// registrationStore.ts - State lokal siswa
RegistrationData {
  nisn: string
  nama_lengkap: string
  tempat_lahir: string
  tanggal_lahir: string
  jenis_kelamin: "L" | "P"
  agama: string
  alamat: string
  no_hp: string
  email: string
  asal_sekolah: string
  foto_url: string | null
  
  // Data Orang Tua
  nama_ayah: string
  pekerjaan_ayah: string
  no_hp_ayah: string
  nama_ibu: string
  pekerjaan_ibu: string
  no_hp_ibu: string
  nama_wali?: string
  hubungan_wali?: string
  no_hp_wali?: string
  
  // Nilai Rapor (Semester 3, 4, 5)
  nilai_semester_3: NilaiSemester
  nilai_semester_4: NilaiSemester
  nilai_semester_5: NilaiSemester
  
  // Prestasi
  prestasi: Prestasi[]
  
  // Dokumen Pendukung
  dokumen_ijazah: string | null
  dokumen_akta: string | null
  dokumen_kk: string | null
  
  // Status
  status: "draft" | "submitted" | "verified" | "lolos" | "tes" | "ditolak"
  currentStep: number (1-5)
  lastSavedAt: string
}

// allRegistrationsStore.ts - Database terpusat (simulasi backend)
RegistrationEntry {
  id: string                    // REG-{timestamp}
  noPendaftaran: string         // SPMB-YYYY-XXXXX
  verificationCode: string      // 8 karakter alfanumerik
  jalur_pendaftaran: "prestasi" | "reguler"
  tanggal_daftar: string
  catatan_admin: string
  data: RegistrationData
}
```

---

## 3. Alur Pengguna (User Flows)

### 3.1 Alur Pendaftaran Siswa

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         ALUR PENDAFTARAN SISWA                          │
└─────────────────────────────────────────────────────────────────────────┘

[Landing Page]
      │
      ├──→ [Daftar Akun] ──→ Input: NISN, Nama, Email, Tanggal Lahir, Password
      │         │
      │         ↓
      │    [Simpan ke Store] ──→ Status: "draft", Step: 1
      │         │
      │         ↓
      └──→ [Form Pendaftaran Multi-Step]
                │
                ├── Step 1: Data Diri
                │   • NISN (readonly)
                │   • Nama Lengkap
                │   • Tempat & Tanggal Lahir
                │   • Jenis Kelamin, Agama
                │   • No HP, Email (readonly)
                │   • Asal Sekolah
                │   • Alamat Lengkap
                │   • Upload Pas Foto 3x4
                │
                ├── Step 2: Data Orang Tua/Wali
                │   • Data Ayah (Nama, Pekerjaan, No HP)
                │   • Data Ibu (Nama, Pekerjaan, No HP)
                │   • Data Wali (opsional)
                │
                ├── Step 3: Nilai Rapor
                │   • Semester 3, 4, 5
                │   • Mata Pelajaran: MTK, IPA, IPS, B.Indo, B.Inggris
                │   • Auto-calculate rata-rata
                │
                ├── Step 4: Prestasi & Dokumen
                │   • Input Prestasi (nama, tingkat, tahun, sertifikat)
                │   • Upload Dokumen: Ijazah, Akta Kelahiran, KK
                │
                └── Step 5: Review & Submit
                    • Preview semua data
                    • Tombol Kirim Pendaftaran
                          │
                          ↓
                    [Submit to AllRegistrationsStore]
                    • Generate No Pendaftaran (SPMB-2025-XXXXX)
                    • Generate Verification Code (8 char)
                    • Status berubah: "submitted"
                          │
                          ↓
                    [Dashboard Siswa]
```

### 3.2 Status Pendaftaran

```
┌──────────────────────────────────────────────────────────────────┐
│                      STATE MACHINE STATUS                         │
└──────────────────────────────────────────────────────────────────┘

    [draft] ──submit──→ [submitted] ──verify──→ [verified]
                              │                      │
                              │                      ├──pass──→ [lolos]
                              │                      │
                              └──reject──→ [ditolak] ←──fail──┤
                                                              │
                                                    └──test──→ [tes]

Keterangan:
- draft     : Pendaftaran belum lengkap/belum dikirim
- submitted : Pendaftaran dikirim, menunggu verifikasi dokumen
- verified  : Dokumen terverifikasi, menunggu hasil seleksi
- lolos     : Lolos Jalur Prestasi (diterima langsung)
- tes       : Dialihkan ke Jalur Tes Tulis (reguler)
- ditolak   : Pendaftaran ditolak
```

### 3.3 Alur Admin Verifikasi

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         ALUR VERIFIKASI ADMIN                            │
└─────────────────────────────────────────────────────────────────────────┘

[Admin Login] ──→ [Dashboard Admin]
      │
      ├── Overview statistik pendaftar
      ├── Grafik tren pendaftaran
      └── Tabel pendaftar terbaru
            │
            ↓
      [Halaman Verifikasi] (/admin/verifikasi)
            │
            ├── List semua pendaftar dengan filter status
            │
            └── [Detail Pendaftar]
                  │
                  ├── Tab Data Pribadi
                  │   • Info siswa lengkap
                  │   • Pas foto
                  │
                  ├── Tab Nilai Rapor
                  │   • Tabel nilai semester 3,4,5
                  │   • Rata-rata per mapel dan total
                  │
                  ├── Tab Prestasi
                  │   • List prestasi dengan sertifikat
                  │   • Preview sertifikat (gambar/PDF)
                  │
                  ├── Tab Dokumen
                  │   • Ijazah, Akta, KK
                  │   • Preview dokumen
                  │   • Download semua dokumen (ZIP)
                  │
                  └── [Aksi Admin]
                        │
                        ├── Verifikasi ──→ Status: "verified"
                        ├── Loloskan   ──→ Status: "lolos"
                        ├── Tes Tulis  ──→ Status: "tes", jalur: "reguler"
                        └── Tolak      ──→ Status: "ditolak"
```

---

## 4. Fitur Detail

### 4.1 Halaman Publik

#### 4.1.1 Landing Page (`/`)
- Hero section dengan informasi pendaftaran
- Statistik pendaftar (animated counter)
- Alur pendaftaran dalam 4 langkah
- CTA untuk daftar dan login
- Footer dengan kontak info

#### 4.1.2 Cek Status (`/cek-status`)
- Form input NISN + Tanggal Lahir
- Calendar picker dengan dropdown tahun (1990-sekarang)
- Menampilkan:
  - Info siswa (foto, nama, NISN, asal sekolah)
  - Status pendaftaran dengan warna dan ikon berbeda
  - Deskripsi status
  - Aksi lanjutan (cetak kartu jika lolos/tes)

#### 4.1.3 Login Siswa (`/login`)
- Input NISN + Password
- Validasi terhadap mock data atau data terdaftar
- Redirect berdasarkan status:
  - `draft` → `/siswa/pendaftaran`
  - Lainnya → `/siswa/dashboard`

#### 4.1.4 Registrasi (`/daftar`)
- Form: NISN, Nama, Email, Tanggal Lahir, Password
- Validasi: NISN 10 digit, password min 6 karakter
- Auto-login setelah berhasil
- Redirect ke form pendaftaran

### 4.2 Portal Siswa

#### 4.2.1 Form Pendaftaran (`/siswa/pendaftaran`)
- Multi-step form (5 tahap)
- Progress indicator
- Auto-save draft ke localStorage
- Mode read-only setelah submit
- Validasi file upload:
  - Max 2MB per file
  - Format: JPG, PNG, WebP, PDF
  - Kompresi otomatis untuk gambar

#### 4.2.2 Dashboard Siswa (`/siswa/dashboard`)
- Welcome card dengan info pendaftar
- Verification code untuk validasi PDF
- Progress tracker pendaftaran
- Ringkasan data (jika sudah submit)
- Quick actions:
  - Cetak Kartu Peserta
  - Cetak Bukti Pendaftaran
  - Cetak Kartu Tes (jika status = "tes")
- Timeline pengumuman

### 4.3 Portal Admin

#### 4.3.1 Dashboard Admin (`/admin/dashboard`)
- Stat cards: Total pendaftar, Terverifikasi, Menunggu, Lolos
- Area chart: Tren pendaftaran harian
- Pie chart: Distribusi status
- Tabel pendaftar dengan filter dan search

#### 4.3.2 Verifikasi (`/admin/verifikasi`)
- List pendaftar dalam cards
- Filter berdasarkan status
- Detail view dengan tabs:
  - Data Pribadi
  - Nilai Rapor
  - Prestasi (dengan preview sertifikat)
  - Dokumen (dengan download ZIP)
- Action buttons untuk update status

#### 4.3.3 Data Pendaftar (`/admin/pendaftar`)
- Tabel lengkap semua pendaftar
- Export dan filter lanjutan

#### 4.3.4 Laporan (`/admin/laporan`)
- Statistik dan laporan pendaftaran

#### 4.3.5 Pengaturan (`/admin/pengaturan`)
- Konfigurasi sistem

### 4.4 PDF Generation

#### 4.4.1 Kartu Peserta
- Format: Landscape
- Konten: Data siswa, foto, QR/verification code
- Filename: `Kartu_Peserta_{NISN}.pdf`

#### 4.4.2 Bukti Pendaftaran
- Format: Portrait, multi-page
- Konten: Data lengkap, nilai, prestasi
- Filename: `Bukti_Pendaftaran_{NISN}.pdf`

#### 4.4.3 Kartu Tes
- Format: Portrait
- Konten: Data peserta, jadwal tes, ketentuan
- Hanya untuk status "tes"
- Filename: `Kartu_Tes_{NISN}.pdf`

---

## 5. Validasi & Security

### 5.1 File Validation
```typescript
MAX_FILE_SIZE_MB = 2        // Per file
MAX_TOTAL_SIZE_MB = 10      // Total localStorage
ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]
ALLOWED_DOC_TYPES = ["application/pdf", ...ALLOWED_IMAGE_TYPES]
```

### 5.2 Image Compression
- Max width: 800px (dokumen), 600px (foto)
- Quality: 70-80%
- Output format: JPEG

### 5.3 Verification Code
- 8 karakter alfanumerik
- Excludes similar characters: I, O, 0, 1
- Unique per pendaftar
- Digunakan untuk validasi keaslian dokumen PDF

---

## 6. Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           DATA FLOW DIAGRAM                              │
└─────────────────────────────────────────────────────────────────────────┘

┌──────────────┐     Register      ┌──────────────────────┐
│              │ ───────────────→  │                      │
│  Calon Siswa │                   │  registrationStore   │
│              │ ←───────────────  │  (localStorage)      │
└──────────────┘   Session Data    └──────────────────────┘
       │                                     │
       │ Submit                              │ Sync on Submit
       ↓                                     ↓
┌──────────────────────────────────────────────────────────┐
│                                                          │
│              allRegistrationsStore                       │
│              (Centralized "Backend")                     │
│                                                          │
│  - All registration entries                              │
│  - No Pendaftaran generation                            │
│  - Verification code generation                         │
│  - Status management                                    │
│                                                          │
└──────────────────────────────────────────────────────────┘
       │                                     ↑
       │ Read                                │ Update Status
       ↓                                     │
┌──────────────┐                    ┌──────────────┐
│              │                    │              │
│  Public      │                    │    Admin     │
│  Cek Status  │                    │   Portal     │
│              │                    │              │
└──────────────┘                    └──────────────┘
```

---

## 7. Komponen UI Kunci

### 7.1 Design System
- **Primary Color:** Teal/Dark Blue (#0f172a area)
- **Accent Color:** Lime Green (#a3e635 area)
- **Semantic Colors:** Success, Warning, Destructive, Info

### 7.2 Komponen Custom
- `ImageCropper` - Crop foto sebelum upload
- `Skeleton` - Loading placeholder
- `AdminSidebar` - Navigasi admin
- `NavLink` - Link dengan active state

### 7.3 shadcn/ui Components Used
- Dialog, Sheet, Popover
- Select, Input, Textarea
- Button (multiple variants)
- Table, Tabs
- Toast (via Sonner)
- Calendar, Badge, Avatar
- Card, Accordion

---

## 8. Batasan & Catatan Teknis

### 8.1 Batasan Saat Ini
1. **No Real Backend:** Data tersimpan di localStorage, hilang saat clear browser
2. **No Authentication:** Password tidak terenkripsi, hanya validasi panjang
3. **File Storage:** Base64 di localStorage (batas ~5MB total)
4. **Single Device:** Data tidak sync antar device

### 8.2 Mock Data
- `mockStudents` - Sample siswa untuk demo
- `mockAdmin` - Data admin untuk login
- `mockDashboardStats` - Statistik dashboard
- `mockTimeline` - Timeline pengumuman

### 8.3 Rekomendasi Production
1. Implementasi Supabase/backend untuk:
   - User authentication
   - Database PostgreSQL
   - File storage (bucket)
2. Email notification untuk status update
3. Export laporan ke Excel/PDF
4. Rate limiting dan security headers

---

## 9. Glosarium

| Term | Definisi |
|------|----------|
| NISN | Nomor Induk Siswa Nasional (10 digit unik) |
| SPMB | Sistem Penerimaan Murid Baru |
| Jalur Prestasi | Jalur masuk berdasarkan prestasi akademik/non-akademik |
| Jalur Tes | Jalur masuk melalui tes tulis |
| Verification Code | Kode 8 digit untuk validasi dokumen |
| No Pendaftaran | Nomor unik pendaftaran (SPMB-YYYY-XXXXX) |

---

## 10. Changelog

### v1.0.0 (25 Desember 2024)
- Initial release
- Multi-step registration form
- Admin verification portal
- PDF generation (kartu peserta, bukti, kartu tes)
- Status tracking system
- Document ZIP download
- Calendar dengan dropdown tahun untuk date picker
