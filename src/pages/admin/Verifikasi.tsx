import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  GraduationCap,
  LogOut,
  Users,
  ClipboardCheck,
  FileText,
  Settings,
  LayoutDashboard,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  ZoomIn,
  ZoomOut,
  RotateCw,
  User,
  Award,
  BookOpen,
  Database,
  FolderArchive,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { mockStudents, mockDocuments, mockAchievements, mockAdmin, mockRapor } from "@/mocks/data";
import { useAllRegistrationsStore, RegistrationEntry } from "@/store/allRegistrationsStore";
import { useRegistrationStore } from "@/store/registrationStore";
import JSZip from "jszip";

interface VerificationStudent {
  id: string;
  nisn: string;
  nama_lengkap: string;
  tempat_lahir: string;
  tanggal_lahir: string;
  jenis_kelamin: string;
  asal_sekolah: string;
  no_hp: string;
  email: string;
  foto_url: string | null;
  status: string;
  isReal: boolean;
  noPendaftaran?: string;
  verificationCode?: string;
  prestasi?: any[];
  nilai_semester_3?: any;
  nilai_semester_4?: any;
  nilai_semester_5?: any;
  // Dokumen pendukung
  dokumen_ijazah?: string | null;
  dokumen_akta?: string | null;
  dokumen_kk?: string | null;
}

const VerifikasiCockpit = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [catatan, setCatatan] = useState("");
  const [zoom, setZoom] = useState(100);
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();

  const { getAllRegistrations, updateRegistrationStatus } = useAllRegistrationsStore();
  const { updateRegistration } = useRegistrationStore();
  const registrations = getAllRegistrations();

  // Combine real registrations with mock data for pending verification
  const pendingStudents = useMemo(() => {
    // Real registrations that need verification
    const realPending: VerificationStudent[] = registrations
      .filter((r) => r.data.status === "submitted" || r.data.status === "verified")
      .map((r) => ({
        id: r.id,
        nisn: r.data.nisn,
        nama_lengkap: r.data.nama_lengkap,
        tempat_lahir: r.data.tempat_lahir,
        tanggal_lahir: r.data.tanggal_lahir,
        jenis_kelamin: r.data.jenis_kelamin,
        asal_sekolah: r.data.asal_sekolah,
        no_hp: r.data.no_hp,
        email: r.data.email,
        foto_url: r.data.foto_url,
        status: r.data.status,
        isReal: true,
        noPendaftaran: r.noPendaftaran,
        verificationCode: r.verificationCode,
        prestasi: r.data.prestasi,
        nilai_semester_3: r.data.nilai_semester_3,
        nilai_semester_4: r.data.nilai_semester_4,
        nilai_semester_5: r.data.nilai_semester_5,
        dokumen_ijazah: r.data.dokumen_ijazah,
        dokumen_akta: r.data.dokumen_akta,
        dokumen_kk: r.data.dokumen_kk,
      }));

    // Mock students that need verification
    const mockPending: VerificationStudent[] = mockStudents
      .filter((s) => s.status === "submitted" || s.status === "verified")
      .map((s) => ({
        id: s.id,
        nisn: s.nisn,
        nama_lengkap: s.nama_lengkap,
        tempat_lahir: s.tempat_lahir,
        tanggal_lahir: s.tanggal_lahir,
        jenis_kelamin: s.jenis_kelamin,
        asal_sekolah: s.asal_sekolah,
        no_hp: s.no_hp_murid,
        email: s.email,
        foto_url: s.foto_url || null,
        status: s.status,
        isReal: false,
        noPendaftaran: `SPMB-2025-${s.id.replace("STD", "")}`,
        verificationCode: "DEMO0001",
      }));

    // Prioritize real registrations
    return [...realPending, ...mockPending];
  }, [registrations]);

  const currentStudent = pendingStudents[currentIndex];
  
  // Get related data based on whether it's real or mock
  const studentDocs = currentStudent && !currentStudent.isReal 
    ? mockDocuments.filter((d) => d.student_id === currentStudent.id) 
    : [];
  const studentAchievements = currentStudent?.isReal 
    ? currentStudent.prestasi || []
    : currentStudent 
      ? mockAchievements.filter((a) => a.student_id === currentStudent.id)
      : [];
  const studentRapor = currentStudent && !currentStudent.isReal 
    ? mockRapor.filter((r) => r.student_id === currentStudent.id || r.student_id === "STD001")
    : [];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleVerify = (status: "lolos" | "tes" | "ditolak") => {
    if (!currentStudent) return;

    const messages = {
      lolos: "diterima melalui Jalur Prestasi",
      tes: "dialihkan ke Jalur Tes Tulis",
      ditolak: "ditolak",
    };

    if (currentStudent.isReal) {
      // Update real registration in centralized store
      updateRegistrationStatus(currentStudent.id, status, catatan);
      
      // Also update local store if NISN matches current user
      const { registration } = useRegistrationStore.getState();
      if (registration.nisn === currentStudent.nisn) {
        updateRegistration({ status });
      }
    }

    toast({
      title: "Verifikasi Berhasil",
      description: `${currentStudent.nama_lengkap} telah ${messages[status]}.${currentStudent.isReal ? " (Data disimpan)" : " (Demo)"}`,
    });
    
    setCatatan("");
    if (currentIndex < pendingStudents.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  // Function to download all documents as ZIP
  const handleDownloadAllDocuments = async () => {
    if (!currentStudent) return;
    
    setIsDownloading(true);
    
    try {
      const zip = new JSZip();
      let fileCount = 0;
      
      // Helper function to add file to ZIP
      const addFileToZip = (dataUrl: string, filename: string) => {
        const matches = dataUrl.match(/^data:(.+);base64,(.+)$/);
        if (matches) {
          const mimeType = matches[1];
          const base64Data = matches[2];
          
          let extension = "file";
          if (mimeType.includes("pdf")) extension = "pdf";
          else if (mimeType.includes("jpeg") || mimeType.includes("jpg")) extension = "jpg";
          else if (mimeType.includes("png")) extension = "png";
          
          const binaryString = atob(base64Data);
          const bytes = new Uint8Array(binaryString.length);
          for (let j = 0; j < binaryString.length; j++) {
            bytes[j] = binaryString.charCodeAt(j);
          }
          
          zip.file(`${filename}.${extension}`, bytes);
          fileCount++;
        }
      };
      
      // 1. Add foto if available
      if (currentStudent.foto_url) {
        addFileToZip(currentStudent.foto_url, "01_Foto_Siswa");
      }
      
      // 2. Add dokumen pendukung (Ijazah, Akta, KK)
      if (currentStudent.dokumen_ijazah) {
        addFileToZip(currentStudent.dokumen_ijazah, "02_Ijazah_SKL");
      }
      if (currentStudent.dokumen_akta) {
        addFileToZip(currentStudent.dokumen_akta, "03_Akta_Kelahiran");
      }
      if (currentStudent.dokumen_kk) {
        addFileToZip(currentStudent.dokumen_kk, "04_Kartu_Keluarga");
      }
      
      // 3. Add sertifikat prestasi
      const certificatesWithUrl = studentAchievements.filter((ach: any) => ach.sertifikat_url);
      for (let i = 0; i < certificatesWithUrl.length; i++) {
        const cert = certificatesWithUrl[i];
        const safeName = cert.nama_prestasi
          .replace(/[^a-zA-Z0-9\s]/g, "")
          .replace(/\s+/g, "_")
          .substring(0, 40);
        addFileToZip(cert.sertifikat_url, `05_Sertifikat_${i + 1}_${safeName}`);
      }
      
      if (fileCount === 0) {
        toast({
          title: "Tidak ada dokumen",
          description: "Siswa ini belum mengupload dokumen apapun.",
          variant: "destructive",
        });
        setIsDownloading(false);
        return;
      }
      
      // Generate ZIP file
      const content = await zip.generateAsync({ type: "blob" });
      
      // Create download link with nama_nopendaftaran format
      const safeName = currentStudent.nama_lengkap
        .replace(/[^a-zA-Z0-9\s]/g, "")
        .replace(/\s+/g, "_");
      const safeNoPendaftaran = (currentStudent.noPendaftaran || "Unknown")
        .replace(/[^a-zA-Z0-9\-]/g, "");
      
      const zipFilename = `${safeName}_${safeNoPendaftaran}.zip`;
      
      const url = URL.createObjectURL(content);
      const link = document.createElement("a");
      link.href = url;
      link.download = zipFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast({
        title: "Download Berhasil",
        description: `${fileCount} dokumen berhasil didownload.`,
      });
    } catch (error) {
      console.error("Error creating ZIP:", error);
      toast({
        title: "Download Gagal",
        description: "Terjadi kesalahan saat membuat file ZIP.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };
  
  // Check if there are any documents to download
  const hasDocuments = currentStudent && (
    currentStudent.foto_url ||
    currentStudent.dokumen_ijazah ||
    currentStudent.dokumen_akta ||
    currentStudent.dokumen_kk ||
    studentAchievements.some((ach: any) => ach.sertifikat_url)
  );

  const nextStudent = () => {
    if (currentIndex < pendingStudents.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCatatan("");
    }
  };

  const prevStudent = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setCatatan("");
    }
  };

  // Calculate grade averages for real students
  const calculateRataRata = () => {
    if (!currentStudent?.isReal) return null;
    
    const sem3 = currentStudent.nilai_semester_3 || {};
    const sem4 = currentStudent.nilai_semester_4 || {};
    const sem5 = currentStudent.nilai_semester_5 || {};
    
    const mapels = ["mtk", "ipa", "ips", "bind", "bing"];
    let total = 0;
    let count = 0;
    
    mapels.forEach((m) => {
      [sem3, sem4, sem5].forEach((sem) => {
        const val = parseFloat(sem[m]) || 0;
        if (val > 0) {
          total += val;
          count++;
        }
      });
    });
    
    return count > 0 ? (total / count).toFixed(2) : "0.00";
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-primary mx-auto flex items-center justify-center mb-4 animate-pulse">
            <ClipboardCheck className="w-8 h-8 text-primary-foreground" />
          </div>
          <p className="text-muted-foreground">Memuat cockpit verifikasi...</p>
        </div>
      </div>
    );
  }

  if (!currentStudent) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Semua Terverifikasi!</h2>
          <p className="text-muted-foreground mb-6">Tidak ada pendaftar yang menunggu verifikasi.</p>
          <Link to="/admin/dashboard">
            <Button>Kembali ke Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

  const rataRata = currentStudent.isReal ? calculateRataRata() : 
    (studentRapor.length > 0 
      ? (studentRapor.reduce((acc, r) => acc + r.rata_rata, 0) / studentRapor.length).toFixed(2) 
      : "0.00");

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      {/* Sidebar Mini */}
      <aside className="hidden lg:flex w-16 bg-primary flex-col items-center py-6 border-r border-primary/20">
        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center mb-8">
          <GraduationCap className="w-6 h-6 text-accent" />
        </div>
        <nav className="flex-1 flex flex-col gap-4">
          {[
            { icon: LayoutDashboard, href: "/admin/dashboard", active: false },
            { icon: ClipboardCheck, href: "/admin/verifikasi", active: true },
            { icon: Users, href: "/admin/data-pendaftar", active: false },
            { icon: FileText, href: "/admin/laporan", active: false },
            { icon: Settings, href: "/admin/pengaturan", active: false },
          ].map((item, index) => (
            <Link
              key={index}
              to={item.href}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                item.active
                  ? "bg-accent text-accent-foreground"
                  : "text-primary-foreground/60 hover:bg-primary-foreground/10"
              }`}
            >
              <item.icon className="w-5 h-5" />
            </Link>
          ))}
        </nav>
        <Link to="/login">
          <Button variant="ghost" size="icon" className="text-primary-foreground/60 hover:text-primary-foreground hover:bg-primary-foreground/10">
            <LogOut className="w-5 h-5" />
          </Button>
        </Link>
      </aside>

      {/* Split View */}
      <div className="flex-1 flex">
        {/* Left Panel - Document Preview */}
        <div className="flex-1 bg-slate-100 dark:bg-slate-800 flex flex-col">
          {/* Document Header */}
          <div className="bg-slate-200 dark:bg-slate-700 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-foreground">
                Pendaftar {currentIndex + 1} dari {pendingStudents.length}
              </span>
              {currentStudent.isReal && (
                <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded-full flex items-center gap-1">
                  <Database className="w-3 h-3" /> Real
                </span>
              )}
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={prevStudent} disabled={currentIndex === 0}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={nextStudent} disabled={currentIndex === pendingStudents.length - 1}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={() => setZoom(Math.max(50, zoom - 25))}>
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-sm w-12 text-center">{zoom}%</span>
              <Button variant="outline" size="icon" onClick={() => setZoom(Math.min(200, zoom + 25))}>
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <RotateCw className="w-4 h-4" />
              </Button>
              {/* Download All Documents Button */}
              {hasDocuments && (
                <Button
                  variant="outline"
                  onClick={handleDownloadAllDocuments}
                  disabled={isDownloading}
                  className="gap-2"
                >
                  {isDownloading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Mengunduh...
                    </>
                  ) : (
                    <>
                      <FolderArchive className="w-4 h-4" />
                      Download Semua Dokumen
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>

          {/* Document Content */}
          <div className="flex-1 overflow-auto p-6 scrollbar-thin">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={currentStudent.id}
              className="space-y-6"
              style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top left" }}
            >
              {/* Student Info Card */}
              <div className="bg-card rounded-2xl border border-border p-6 max-w-2xl">
                <div className="flex items-start gap-6">
                  <div className="w-24 h-32 rounded-xl bg-secondary overflow-hidden shrink-0">
                    {currentStudent.foto_url ? (
                      <img src={currentStudent.foto_url} alt={currentStudent.nama_lengkap} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <User className="w-12 h-12 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-xl font-bold text-foreground">{currentStudent.nama_lengkap}</h2>
                      {currentStudent.isReal && (
                        <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded">Real</span>
                      )}
                    </div>
                    <p className="text-muted-foreground mb-1">NISN: {currentStudent.nisn}</p>
                    <p className="text-sm text-primary font-mono mb-4">{currentStudent.noPendaftaran}</p>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">TTL:</span>
                        <p className="font-medium">{currentStudent.tempat_lahir}, {currentStudent.tanggal_lahir ? new Date(currentStudent.tanggal_lahir).toLocaleDateString("id-ID") : "-"}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Asal Sekolah:</span>
                        <p className="font-medium">{currentStudent.asal_sekolah}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">No. HP:</span>
                        <p className="font-medium">{currentStudent.no_hp}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Email:</span>
                        <p className="font-medium">{currentStudent.email}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nilai Rapor */}
              <div className="bg-card rounded-2xl border border-border p-6 max-w-2xl">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" /> Nilai Rapor
                  {currentStudent.isReal && <span className="text-xs text-muted-foreground">(dari formulir)</span>}
                </h3>
                
                {currentStudent.isReal ? (
                  // Real student - show from registration data
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-2 text-muted-foreground">Mapel</th>
                          <th className="text-center py-2 text-muted-foreground">Sem 3</th>
                          <th className="text-center py-2 text-muted-foreground">Sem 4</th>
                          <th className="text-center py-2 text-muted-foreground">Sem 5</th>
                        </tr>
                      </thead>
                      <tbody>
                        {["mtk", "ipa", "ips", "bind", "bing"].map((mapel) => {
                          const labels: Record<string, string> = {
                            mtk: "Matematika",
                            ipa: "IPA",
                            ips: "IPS",
                            bind: "B. Indonesia",
                            bing: "B. Inggris",
                          };
                          const s3 = currentStudent.nilai_semester_3?.[mapel] || "-";
                          const s4 = currentStudent.nilai_semester_4?.[mapel] || "-";
                          const s5 = currentStudent.nilai_semester_5?.[mapel] || "-";
                          return (
                            <tr key={mapel} className="border-b border-border/50">
                              <td className="py-2 font-medium">{labels[mapel]}</td>
                              <td className="py-2 text-center">{s3}</td>
                              <td className="py-2 text-center">{s4}</td>
                              <td className="py-2 text-center">{s5}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  // Mock student - show from mock data
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-2 text-muted-foreground">Semester</th>
                          <th className="text-center py-2 text-muted-foreground">MTK</th>
                          <th className="text-center py-2 text-muted-foreground">IPA</th>
                          <th className="text-center py-2 text-muted-foreground">IPS</th>
                          <th className="text-center py-2 text-muted-foreground">B.Indo</th>
                          <th className="text-center py-2 text-muted-foreground">B.Ing</th>
                          <th className="text-center py-2 text-muted-foreground font-semibold">Rata-rata</th>
                        </tr>
                      </thead>
                      <tbody>
                        {studentRapor.map((r) => (
                          <tr key={r.id} className="border-b border-border/50">
                            <td className="py-2 font-medium">Semester {r.semester}</td>
                            <td className="py-2 text-center">{r.mtk}</td>
                            <td className="py-2 text-center">{r.ipa}</td>
                            <td className="py-2 text-center">{r.ips}</td>
                            <td className="py-2 text-center">{r.bahasa_indonesia}</td>
                            <td className="py-2 text-center">{r.bahasa_inggris}</td>
                            <td className="py-2 text-center font-semibold text-primary">{r.rata_rata}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                
                <div className="mt-4 p-4 bg-accent/10 rounded-xl text-center">
                  <span className="text-sm text-muted-foreground">Rata-rata Keseluruhan</span>
                  <p className="text-2xl font-bold text-accent">{rataRata}</p>
                </div>
              </div>

              {/* Prestasi */}
              {studentAchievements.length > 0 && (
                <div className="bg-card rounded-2xl border border-border p-6 max-w-2xl">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" /> Prestasi ({studentAchievements.length})
                  </h3>
                  <div className="space-y-4">
                    {studentAchievements.map((ach: any, idx: number) => (
                      <div key={ach.id || idx} className="p-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl border border-primary/10">
                        <p className="font-semibold text-foreground">{ach.nama_prestasi}</p>
                        <p className="text-sm text-muted-foreground">
                          Tingkat {(ach.tingkat || "").charAt(0).toUpperCase() + (ach.tingkat || "").slice(1)} 
                          {ach.peringkat && ` • ${ach.peringkat}`} 
                          • {ach.tahun}
                        </p>
                        {ach.penyelenggara && (
                          <p className="text-sm text-muted-foreground">{ach.penyelenggara}</p>
                        )}
                        
                        {/* Sertifikat Preview */}
                        {ach.sertifikat_url && (
                          <div className="mt-3 pt-3 border-t border-primary/10">
                            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                              <FileText className="w-3 h-3" /> Sertifikat Prestasi:
                            </p>
                            {ach.sertifikat_url.startsWith("data:image") ? (
                              <img 
                                src={ach.sertifikat_url} 
                                alt={`Sertifikat ${ach.nama_prestasi}`}
                                className="max-w-full max-h-48 rounded-lg border border-border object-contain cursor-pointer hover:opacity-90 transition-opacity"
                                onClick={() => window.open(ach.sertifikat_url, "_blank")}
                              />
                            ) : ach.sertifikat_url.startsWith("data:application/pdf") ? (
                              <div className="flex items-center gap-2">
                                <div className="p-2 bg-accent/10 rounded-lg">
                                  <FileText className="w-6 h-6 text-accent" />
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-foreground">Dokumen PDF</p>
                                  <a 
                                    href={ach.sertifikat_url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-xs text-accent hover:underline"
                                  >
                                    Lihat Dokumen
                                  </a>
                                </div>
                              </div>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs text-accent">
                                <FileText className="w-3 h-3" /> Sertifikat tersedia
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dokumen (only for mock data) */}
              {!currentStudent.isReal && studentDocs.length > 0 && (
                <div className="bg-card rounded-2xl border border-border p-6 max-w-2xl">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" /> Dokumen
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {studentDocs.map((doc) => (
                      <div key={doc.id} className="p-4 bg-secondary rounded-xl flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground capitalize">{doc.jenis}</p>
                          <p className="text-xs text-muted-foreground">{doc.nama_file}</p>
                        </div>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            doc.status === "verified"
                              ? "bg-success/10 text-success"
                              : "bg-warning/10 text-warning"
                          }`}
                        >
                          {doc.status === "verified" ? "Valid" : "Pending"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Verification Code */}
              {currentStudent.verificationCode && (
                <div className="bg-card rounded-2xl border border-border p-4 max-w-2xl">
                  <p className="text-sm text-muted-foreground">Kode Verifikasi Dokumen:</p>
                  <p className="font-mono text-lg font-bold text-primary">{currentStudent.verificationCode}</p>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Right Panel - Action Form */}
        <div className="w-96 bg-card border-l border-border flex flex-col">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">Verifikasi Pendaftar</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {currentStudent.isReal 
                ? "Perubahan status akan disimpan ke database" 
                : "Mode demo - perubahan tidak disimpan"}
            </p>
          </div>

          <div className="flex-1 p-6 overflow-auto">
            {/* Quick Summary */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-3">Ringkasan</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-secondary rounded-xl">
                  <span className="text-sm text-foreground">Rata-rata Nilai</span>
                  <span className="font-bold text-primary">{rataRata}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-secondary rounded-xl">
                  <span className="text-sm text-foreground">Jumlah Prestasi</span>
                  <span className="font-bold text-foreground">{studentAchievements.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-secondary rounded-xl">
                  <span className="text-sm text-foreground">Sumber Data</span>
                  <span className={`font-bold ${currentStudent.isReal ? "text-accent" : "text-muted-foreground"}`}>
                    {currentStudent.isReal ? "Real" : "Demo"}
                  </span>
                </div>
              </div>
            </div>

            {/* Catatan */}
            <div className="mb-6">
              <Label className="text-sm font-medium text-foreground">Catatan Verifikasi</Label>
              <Textarea
                placeholder="Tambahkan catatan jika diperlukan..."
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                rows={4}
                className="mt-2"
              />
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={() => handleVerify("lolos")}
                className="w-full bg-success hover:bg-success/90 text-success-foreground gap-2 h-12"
              >
                <CheckCircle className="w-5 h-5" />
                Lolos Jalur Prestasi
              </Button>
              <Button
                onClick={() => handleVerify("tes")}
                variant="outline"
                className="w-full border-warning text-warning hover:bg-warning/10 gap-2 h-12"
              >
                <AlertCircle className="w-5 h-5" />
                Alihkan ke Jalur Tes
              </Button>
              <Button
                onClick={() => handleVerify("ditolak")}
                variant="outline"
                className="w-full border-destructive text-destructive hover:bg-destructive/10 gap-2 h-12"
              >
                <XCircle className="w-5 h-5" />
                Tolak Pendaftaran
              </Button>
            </div>
          </div>

          {/* Footer Info */}
          <div className="p-6 border-t border-border bg-secondary/30">
            <p className="text-xs text-muted-foreground text-center">
              Verifikator: {mockAdmin.nama}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifikasiCockpit;