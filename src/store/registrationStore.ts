import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Prestasi {
  id: string;
  nama_prestasi: string;
  tingkat: "sekolah" | "kecamatan" | "kabupaten" | "provinsi" | "nasional" | "internasional";
  tahun: string;
  sertifikat_url: string | null;
}

// Nilai per semester (semester 3, 4, 5)
export interface NilaiSemester {
  mtk: string;
  ipa: string;
  ips: string;
  bind: string;
  bing: string;
}

export interface RegistrationData {
  // Step tracking
  currentStep: number;
  lastSavedAt: string | null;

  // Data Diri Siswa (Standar DAPODIK)
  nisn: string;                    // WAJIB - dari sistem
  nik: string;                     // Opsional - Nomor Induk Kependudukan
  nama_lengkap: string;            // WAJIB
  tempat_lahir: string;            // WAJIB
  tanggal_lahir: string;           // WAJIB
  jenis_kelamin: string;           // WAJIB
  agama: string;                   // Opsional
  
  // Alamat (Opsional - sesuai DAPODIK)
  alamat: string;
  rt: string;
  rw: string;
  dusun: string;
  kelurahan: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  kode_pos: string;
  
  // Kontak
  no_hp: string;                   // WAJIB
  email: string;                   // WAJIB - dari sistem
  
  // Data Sekolah Asal
  asal_sekolah: string;            // WAJIB
  npsn_sekolah_asal: string;       // Opsional - NPSN Sekolah Asal
  
  // Data Tambahan (Opsional)
  anak_ke: string;
  jumlah_saudara: string;
  tinggi_badan: string;            // dalam cm
  berat_badan: string;             // dalam kg
  lingkar_kepala: string;          // dalam cm
  jarak_rumah: string;             // dalam km
  waktu_tempuh: string;            // dalam menit
  transportasi: string;
  
  foto_url: string | null;

  // Data Orang Tua / Wali (Standar DAPODIK)
  // Ayah
  nama_ayah: string;               // WAJIB
  nik_ayah: string;                // Opsional
  tahun_lahir_ayah: string;        // Opsional
  pendidikan_ayah: string;         // Opsional
  pekerjaan_ayah: string;          // Opsional
  penghasilan_ayah: string;        // Opsional
  no_hp_ayah: string;              // Opsional
  
  // Ibu
  nama_ibu: string;                // WAJIB
  nik_ibu: string;                 // Opsional
  tahun_lahir_ibu: string;         // Opsional
  pendidikan_ibu: string;          // Opsional
  pekerjaan_ibu: string;           // Opsional
  penghasilan_ibu: string;         // Opsional
  no_hp_ibu: string;               // Opsional
  
  // Wali (Opsional)
  nama_wali: string;
  nik_wali: string;
  tahun_lahir_wali: string;
  pendidikan_wali: string;
  pekerjaan_wali: string;
  penghasilan_wali: string;
  no_hp_wali: string;
  
  alamat_ortu: string;             // WAJIB

  // Nilai Rapor per Semester (Semester 3, 4, 5)
  nilai_semester_3: NilaiSemester;
  nilai_semester_4: NilaiSemester;
  nilai_semester_5: NilaiSemester;

  // Prestasi
  prestasi: Prestasi[];

  // Upload status
  dokumen_ijazah: boolean;
  dokumen_akta: boolean;
  dokumen_kk: boolean;
  dokumen_rapor: boolean;

  // Status
  status: "draft" | "submitted" | "verified" | "lolos" | "tes" | "ditolak";
}

interface AuthState {
  isLoggedIn: boolean;
  userType: "siswa" | "admin" | null;
  userId: string | null;
  userEmail: string | null;
  userName: string | null;
}

interface RegistrationStore {
  // Auth
  auth: AuthState;
  setAuth: (auth: AuthState) => void;
  logout: () => void;

  // Registration data
  registration: RegistrationData;
  updateRegistration: (data: Partial<RegistrationData>) => void;
  resetRegistration: () => void;
  setCurrentStep: (step: number) => void;
  submitRegistration: () => void;
  
  // Nilai semester management
  updateNilaiSemester: (semester: 3 | 4 | 5, nilai: Partial<NilaiSemester>) => void;

  // Prestasi management
  addPrestasi: (prestasi: Prestasi) => void;
  updatePrestasi: (id: string, prestasi: Partial<Prestasi>) => void;
  removePrestasi: (id: string) => void;
  
  // Helper to calculate average
  getRataRata: () => { perMapel: Record<string, number>; total: number };
}

const emptyNilaiSemester: NilaiSemester = {
  mtk: "",
  ipa: "",
  ips: "",
  bind: "",
  bing: "",
};

const initialRegistration: RegistrationData = {
  currentStep: 1,
  lastSavedAt: null,
  
  // Data Diri
  nisn: "",
  nik: "",
  nama_lengkap: "",
  tempat_lahir: "",
  tanggal_lahir: "",
  jenis_kelamin: "",
  agama: "",
  
  // Alamat
  alamat: "",
  rt: "",
  rw: "",
  dusun: "",
  kelurahan: "",
  kecamatan: "",
  kabupaten: "",
  provinsi: "",
  kode_pos: "",
  
  // Kontak
  no_hp: "",
  email: "",
  
  // Sekolah Asal
  asal_sekolah: "",
  npsn_sekolah_asal: "",
  
  // Data Tambahan
  anak_ke: "",
  jumlah_saudara: "",
  tinggi_badan: "",
  berat_badan: "",
  lingkar_kepala: "",
  jarak_rumah: "",
  waktu_tempuh: "",
  transportasi: "",
  
  foto_url: null,

  // Data Orang Tua
  nama_ayah: "",
  nik_ayah: "",
  tahun_lahir_ayah: "",
  pendidikan_ayah: "",
  pekerjaan_ayah: "",
  penghasilan_ayah: "",
  no_hp_ayah: "",
  
  nama_ibu: "",
  nik_ibu: "",
  tahun_lahir_ibu: "",
  pendidikan_ibu: "",
  pekerjaan_ibu: "",
  penghasilan_ibu: "",
  no_hp_ibu: "",
  
  nama_wali: "",
  nik_wali: "",
  tahun_lahir_wali: "",
  pendidikan_wali: "",
  pekerjaan_wali: "",
  penghasilan_wali: "",
  no_hp_wali: "",
  
  alamat_ortu: "",

  // Nilai Rapor per Semester
  nilai_semester_3: { ...emptyNilaiSemester },
  nilai_semester_4: { ...emptyNilaiSemester },
  nilai_semester_5: { ...emptyNilaiSemester },

  prestasi: [],
  dokumen_ijazah: false,
  dokumen_akta: false,
  dokumen_kk: false,
  dokumen_rapor: false,
  status: "draft",
};

const initialAuth: AuthState = {
  isLoggedIn: false,
  userType: null,
  userId: null,
  userEmail: null,
  userName: null,
};

export const useRegistrationStore = create<RegistrationStore>()(
  persist(
    (set, get) => ({
      auth: initialAuth,
      setAuth: (auth) => set({ auth }),
      logout: () => set({ auth: initialAuth }),

      registration: initialRegistration,
      updateRegistration: (data) =>
        set((state) => ({
          registration: {
            ...state.registration,
            ...data,
            lastSavedAt: new Date().toISOString(),
          },
        })),
      resetRegistration: () => set({ registration: initialRegistration }),
      setCurrentStep: (step) =>
        set((state) => ({
          registration: { ...state.registration, currentStep: step },
        })),
      submitRegistration: () =>
        set((state) => ({
          registration: {
            ...state.registration,
            status: "submitted",
            lastSavedAt: new Date().toISOString(),
          },
        })),

      // Update nilai per semester
      updateNilaiSemester: (semester, nilai) =>
        set((state) => {
          const currentSemester = state.registration[`nilai_semester_${semester}` as keyof RegistrationData] as NilaiSemester | undefined;
          return {
            registration: {
              ...state.registration,
              [`nilai_semester_${semester}`]: {
                ...(currentSemester || emptyNilaiSemester),
                ...nilai,
              },
              lastSavedAt: new Date().toISOString(),
            },
          };
        }),

      // Calculate rata-rata
      getRataRata: () => {
        const reg = get().registration;
        const semesters = [
          reg.nilai_semester_3 || emptyNilaiSemester, 
          reg.nilai_semester_4 || emptyNilaiSemester, 
          reg.nilai_semester_5 || emptyNilaiSemester
        ];
        const mapels = ['mtk', 'ipa', 'ips', 'bind', 'bing'] as const;
        
        const perMapel: Record<string, number> = {};
        let totalSum = 0;
        let totalCount = 0;
        
        mapels.forEach(mapel => {
          let sum = 0;
          let count = 0;
          semesters.forEach(sem => {
            if (sem && sem[mapel]) {
              const val = parseFloat(sem[mapel]);
              if (!isNaN(val) && val > 0) {
                sum += val;
                count++;
              }
            }
          });
          if (count > 0) {
            perMapel[mapel] = sum / count;
            totalSum += sum;
            totalCount += count;
          } else {
            perMapel[mapel] = 0;
          }
        });
        
        return {
          perMapel,
          total: totalCount > 0 ? totalSum / totalCount : 0,
        };
      },

      // Prestasi management
      addPrestasi: (prestasi) =>
        set((state) => ({
          registration: {
            ...state.registration,
            prestasi: [...(state.registration.prestasi || []), prestasi],
            lastSavedAt: new Date().toISOString(),
          },
        })),
      updatePrestasi: (id, updatedPrestasi) =>
        set((state) => ({
          registration: {
            ...state.registration,
            prestasi: (state.registration.prestasi || []).map((p) =>
              p.id === id ? { ...p, ...updatedPrestasi } : p
            ),
            lastSavedAt: new Date().toISOString(),
          },
        })),
      removePrestasi: (id) =>
        set((state) => ({
          registration: {
            ...state.registration,
            prestasi: (state.registration.prestasi || []).filter((p) => p.id !== id),
            lastSavedAt: new Date().toISOString(),
          },
        })),
    }),
    {
      name: "spmb-storage",
      // Merge persisted state with defaults to handle migrations
      merge: (persistedState, currentState) => {
        const persisted = persistedState as { auth?: AuthState; registration?: Partial<RegistrationData> };
        return {
          ...currentState,
          auth: persisted?.auth || currentState.auth,
          registration: {
            ...initialRegistration,
            ...(persisted?.registration || {}),
            // Ensure arrays and objects have defaults
            prestasi: persisted?.registration?.prestasi || [],
            nilai_semester_3: persisted?.registration?.nilai_semester_3 || { ...emptyNilaiSemester },
            nilai_semester_4: persisted?.registration?.nilai_semester_4 || { ...emptyNilaiSemester },
            nilai_semester_5: persisted?.registration?.nilai_semester_5 || { ...emptyNilaiSemester },
          },
        };
      },
    }
  )
);
