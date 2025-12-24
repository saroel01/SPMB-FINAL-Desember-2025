import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface RegistrationData {
  // Step tracking
  currentStep: number;
  lastSavedAt: string | null;

  // Data Diri
  nisn: string;
  nama_lengkap: string;
  tempat_lahir: string;
  tanggal_lahir: string;
  jenis_kelamin: string;
  agama: string;
  alamat: string;
  no_hp: string;
  email: string;
  asal_sekolah: string;
  foto_url: string | null;

  // Data Orang Tua
  nama_ayah: string;
  pekerjaan_ayah: string;
  no_hp_ayah: string;
  nama_ibu: string;
  pekerjaan_ibu: string;
  no_hp_ibu: string;
  alamat_ortu: string;

  // Nilai Rapor
  nilai_mtk: string;
  nilai_ipa: string;
  nilai_ips: string;
  nilai_bind: string;
  nilai_bing: string;

  // Upload status
  dokumen_ijazah: boolean;
  dokumen_akta: boolean;
  dokumen_kk: boolean;
  dokumen_rapor: boolean;
  dokumen_sertifikat: boolean;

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
}

const initialRegistration: RegistrationData = {
  currentStep: 1,
  lastSavedAt: null,
  nisn: "",
  nama_lengkap: "",
  tempat_lahir: "",
  tanggal_lahir: "",
  jenis_kelamin: "",
  agama: "",
  alamat: "",
  no_hp: "",
  email: "",
  asal_sekolah: "",
  foto_url: null,
  nama_ayah: "",
  pekerjaan_ayah: "",
  no_hp_ayah: "",
  nama_ibu: "",
  pekerjaan_ibu: "",
  no_hp_ibu: "",
  alamat_ortu: "",
  nilai_mtk: "",
  nilai_ipa: "",
  nilai_ips: "",
  nilai_bind: "",
  nilai_bing: "",
  dokumen_ijazah: false,
  dokumen_akta: false,
  dokumen_kk: false,
  dokumen_rapor: false,
  dokumen_sertifikat: false,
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
    (set) => ({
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
    }),
    {
      name: "spmb-storage",
    }
  )
);
