import { create } from "zustand";
import { persist } from "zustand/middleware";
import { RegistrationData, NilaiSemester } from "./registrationStore";

// Extended registration with metadata for admin
export interface RegistrationEntry {
  id: string;
  noPendaftaran: string;
  verificationCode: string; // Unique code for PDF verification
  jalur_pendaftaran: "prestasi" | "reguler";
  tanggal_daftar: string;
  catatan_admin: string;
  data: RegistrationData;
}

interface AllRegistrationsStore {
  registrations: RegistrationEntry[];
  
  // Actions
  addRegistration: (data: RegistrationData) => RegistrationEntry;
  updateRegistrationStatus: (id: string, status: RegistrationData["status"], catatan?: string) => void;
  getRegistrationById: (id: string) => RegistrationEntry | undefined;
  getRegistrationByNISN: (nisn: string) => RegistrationEntry | undefined;
  getRegistrationByVerificationCode: (code: string) => RegistrationEntry | undefined;
  getAllRegistrations: () => RegistrationEntry[];
  getRegistrationsByStatus: (status: RegistrationData["status"]) => RegistrationEntry[];
  
  // Statistics
  getStats: () => {
    total: number;
    draft: number;
    submitted: number;
    verified: number;
    lolos: number;
    tes: number;
    ditolak: number;
  };
}

// Generate unique verification code (8 alphanumeric chars)
const generateVerificationCode = (): string => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // Exclude similar chars (I,O,0,1)
  let code = "";
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

// Generate registration number: SPMB-YYYY-XXXXX
const generateNoPendaftaran = (existingCount: number): string => {
  const year = new Date().getFullYear();
  const sequence = String(existingCount + 1).padStart(5, "0");
  return `SPMB-${year}-${sequence}`;
};

export const useAllRegistrationsStore = create<AllRegistrationsStore>()(
  persist(
    (set, get) => ({
      registrations: [],

      addRegistration: (data: RegistrationData) => {
        const state = get();
        
        // Check if already exists
        const existing = state.registrations.find(r => r.data.nisn === data.nisn);
        if (existing) {
          // Update existing
          set({
            registrations: state.registrations.map(r =>
              r.data.nisn === data.nisn
                ? { ...r, data: { ...r.data, ...data } }
                : r
            ),
          });
          return state.registrations.find(r => r.data.nisn === data.nisn)!;
        }

        // Create new entry
        const entry: RegistrationEntry = {
          id: `REG-${Date.now()}`,
          noPendaftaran: generateNoPendaftaran(state.registrations.length),
          verificationCode: generateVerificationCode(),
          jalur_pendaftaran: "prestasi", // Default to prestasi
          tanggal_daftar: new Date().toISOString(),
          catatan_admin: "",
          data,
        };

        set({ registrations: [...state.registrations, entry] });
        return entry;
      },

      updateRegistrationStatus: (id: string, status: RegistrationData["status"], catatan?: string) => {
        set((state) => ({
          registrations: state.registrations.map((r) =>
            r.id === id || r.data.nisn === id
              ? {
                  ...r,
                  catatan_admin: catatan || r.catatan_admin,
                  jalur_pendaftaran: status === "tes" ? "reguler" : r.jalur_pendaftaran,
                  data: {
                    ...r.data,
                    status,
                    lastSavedAt: new Date().toISOString(),
                  },
                }
              : r
          ),
        }));
      },

      getRegistrationById: (id: string) => {
        return get().registrations.find((r) => r.id === id);
      },

      getRegistrationByNISN: (nisn: string) => {
        return get().registrations.find((r) => r.data.nisn === nisn);
      },

      getRegistrationByVerificationCode: (code: string) => {
        return get().registrations.find((r) => r.verificationCode === code);
      },

      getAllRegistrations: () => {
        return get().registrations;
      },

      getRegistrationsByStatus: (status: RegistrationData["status"]) => {
        return get().registrations.filter((r) => r.data.status === status);
      },

      getStats: () => {
        const regs = get().registrations;
        return {
          total: regs.length,
          draft: regs.filter((r) => r.data.status === "draft").length,
          submitted: regs.filter((r) => r.data.status === "submitted").length,
          verified: regs.filter((r) => r.data.status === "verified").length,
          lolos: regs.filter((r) => r.data.status === "lolos").length,
          tes: regs.filter((r) => r.data.status === "tes").length,
          ditolak: regs.filter((r) => r.data.status === "ditolak").length,
        };
      },
    }),
    {
      name: "spmb-all-registrations",
    }
  )
);
