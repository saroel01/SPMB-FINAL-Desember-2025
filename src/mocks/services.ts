// Mock Service Layer
// Simulasi API calls dengan artificial delay

import {
  mockStudents,
  mockRapor,
  mockAchievements,
  mockDocuments,
  mockAdmin,
  mockDashboardStats,
  mockTimeline,
  type Student,
  type RaporNilai,
  type Achievement,
  type Document,
  type Admin,
} from "./data";

// Artificial delay untuk simulasi loading state
const delay = (ms: number = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Student Services
export const studentService = {
  getAll: async (): Promise<Student[]> => {
    await delay();
    return mockStudents;
  },

  getById: async (id: string): Promise<Student | undefined> => {
    await delay();
    return mockStudents.find((s) => s.id === id);
  },

  getByNISN: async (nisn: string): Promise<Student | undefined> => {
    await delay();
    return mockStudents.find((s) => s.nisn === nisn);
  },

  getByStatus: async (status: Student["status"]): Promise<Student[]> => {
    await delay();
    return mockStudents.filter((s) => s.status === status);
  },

  create: async (data: Partial<Student>): Promise<Student> => {
    await delay(800);
    const newStudent: Student = {
      id: `STD${String(mockStudents.length + 1).padStart(3, "0")}`,
      nisn: data.nisn || "",
      nama_lengkap: data.nama_lengkap || "",
      tempat_lahir: data.tempat_lahir || "",
      tanggal_lahir: data.tanggal_lahir || "",
      jenis_kelamin: data.jenis_kelamin || "L",
      agama: data.agama || "",
      alamat: data.alamat || "",
      no_hp_murid: data.no_hp_murid || "",
      email: data.email || "",
      asal_sekolah: data.asal_sekolah || "",
      foto_url: data.foto_url,
      jalur_pendaftaran: data.jalur_pendaftaran || "prestasi",
      tanggal_daftar: new Date().toISOString().split("T")[0],
      status: "draft",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    mockStudents.push(newStudent);
    return newStudent;
  },

  updateStatus: async (id: string, status: Student["status"]): Promise<Student | undefined> => {
    await delay();
    const student = mockStudents.find((s) => s.id === id);
    if (student) {
      student.status = status;
      student.updated_at = new Date().toISOString();
    }
    return student;
  },
};

// Rapor Services
export const raporService = {
  getByStudentId: async (studentId: string): Promise<RaporNilai[]> => {
    await delay();
    return mockRapor.filter((r) => r.student_id === studentId);
  },

  calculateAverage: async (studentId: string): Promise<number> => {
    await delay();
    const rapor = mockRapor.filter((r) => r.student_id === studentId);
    if (rapor.length === 0) return 0;
    const total = rapor.reduce((acc, r) => acc + r.rata_rata, 0);
    return total / rapor.length;
  },
};

// Achievement Services
export const achievementService = {
  getByStudentId: async (studentId: string): Promise<Achievement[]> => {
    await delay();
    return mockAchievements.filter((a) => a.student_id === studentId);
  },

  getPending: async (): Promise<Achievement[]> => {
    await delay();
    return mockAchievements.filter((a) => a.status_verifikasi === "pending");
  },

  verify: async (id: string, status: Achievement["status_verifikasi"]): Promise<Achievement | undefined> => {
    await delay();
    const achievement = mockAchievements.find((a) => a.id === id);
    if (achievement) {
      achievement.status_verifikasi = status;
    }
    return achievement;
  },
};

// Document Services
export const documentService = {
  getByStudentId: async (studentId: string): Promise<Document[]> => {
    await delay();
    return mockDocuments.filter((d) => d.student_id === studentId);
  },

  getPending: async (): Promise<Document[]> => {
    await delay();
    return mockDocuments.filter((d) => d.status === "pending");
  },

  verify: async (id: string, status: Document["status"], catatan?: string): Promise<Document | undefined> => {
    await delay();
    const doc = mockDocuments.find((d) => d.id === id);
    if (doc) {
      doc.status = status;
      if (catatan) doc.catatan = catatan;
    }
    return doc;
  },
};

// Admin Services
export const adminService = {
  login: async (email: string, password: string): Promise<Admin | null> => {
    await delay(800);
    // Mock login - dalam produksi harus proper authentication
    if (email === "admin@spmb.sch.id" && password === "admin123") {
      return mockAdmin;
    }
    return null;
  },

  getCurrentAdmin: async (): Promise<Admin> => {
    await delay();
    return mockAdmin;
  },
};

// Dashboard Services
export const dashboardService = {
  getStats: async () => {
    await delay();
    return mockDashboardStats;
  },

  getTimeline: async () => {
    await delay();
    return mockTimeline;
  },
};

// Auth Mock (untuk student login)
export const authService = {
  studentLogin: async (nisn: string, tanggalLahir: string): Promise<Student | null> => {
    await delay(800);
    const student = mockStudents.find(
      (s) => s.nisn === nisn && s.tanggal_lahir === tanggalLahir
    );
    return student || null;
  },

  checkStatus: async (nisn: string): Promise<Student["status"] | null> => {
    await delay();
    const student = mockStudents.find((s) => s.nisn === nisn);
    return student?.status || null;
  },
};
