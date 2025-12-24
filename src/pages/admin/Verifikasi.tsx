import { useState, useEffect } from "react";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { mockStudents, mockDocuments, mockAchievements, mockAdmin, mockRapor } from "@/mocks/data";

const VerifikasiCockpit = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [catatan, setCatatan] = useState("");
  const [zoom, setZoom] = useState(100);
  const { toast } = useToast();

  // Filter students that need verification
  const pendingStudents = mockStudents.filter((s) => s.status === "submitted" || s.status === "verified");
  const currentStudent = pendingStudents[currentIndex];
  const studentDocs = currentStudent ? mockDocuments.filter((d) => d.student_id === currentStudent.id) : [];
  const studentAchievements = currentStudent ? mockAchievements.filter((a) => a.student_id === currentStudent.id) : [];
  const studentRapor = mockRapor.filter((r) => r.student_id === "STD001"); // Using sample rapor data

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const handleVerify = (status: "lolos" | "tes" | "ditolak") => {
    const messages = {
      lolos: "diterima melalui Jalur Prestasi",
      tes: "dialihkan ke Jalur Tes Tulis",
      ditolak: "ditolak",
    };
    toast({
      title: "Verifikasi Berhasil",
      description: `${currentStudent?.nama_lengkap} telah ${messages[status]}.`,
    });
    setCatatan("");
    if (currentIndex < pendingStudents.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-primary mx-auto flex items-center justify-center mb-4 animate-pulse">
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

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      {/* Sidebar Mini */}
      <aside className="hidden lg:flex w-16 bg-sidebar flex-col items-center py-6 border-r border-sidebar-border">
        <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center mb-8">
          <GraduationCap className="w-6 h-6 text-primary-foreground" />
        </div>
        <nav className="flex-1 flex flex-col gap-4">
          {[
            { icon: LayoutDashboard, href: "/admin/dashboard", active: false },
            { icon: ClipboardCheck, href: "/admin/verifikasi", active: true },
            { icon: Users, href: "/admin/dashboard", active: false },
            { icon: FileText, href: "/admin/dashboard", active: false },
            { icon: Settings, href: "/admin/dashboard", active: false },
          ].map((item, index) => (
            <Link
              key={index}
              to={item.href}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                item.active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/60 hover:bg-sidebar-accent"
              }`}
            >
              <item.icon className="w-5 h-5" />
            </Link>
          ))}
        </nav>
        <Link to="/login">
          <Button variant="ghost" size="icon" className="text-sidebar-foreground/60 hover:text-sidebar-foreground">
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
              <Button variant="outline" size="icon">
                <Download className="w-4 h-4" />
              </Button>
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
                    <h2 className="text-xl font-bold text-foreground mb-1">{currentStudent.nama_lengkap}</h2>
                    <p className="text-muted-foreground mb-4">NISN: {currentStudent.nisn}</p>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">TTL:</span>
                        <p className="font-medium">{currentStudent.tempat_lahir}, {new Date(currentStudent.tanggal_lahir).toLocaleDateString("id-ID")}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Asal Sekolah:</span>
                        <p className="font-medium">{currentStudent.asal_sekolah}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">No. HP:</span>
                        <p className="font-medium">{currentStudent.no_hp_murid}</p>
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
                </h3>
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
                <div className="mt-4 p-4 bg-primary/10 rounded-xl text-center">
                  <span className="text-sm text-muted-foreground">Rata-rata Keseluruhan</span>
                  <p className="text-2xl font-bold text-primary">
                    {(studentRapor.reduce((acc, r) => acc + r.rata_rata, 0) / studentRapor.length).toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Prestasi */}
              {studentAchievements.length > 0 && (
                <div className="bg-card rounded-2xl border border-border p-6 max-w-2xl">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" /> Prestasi
                  </h3>
                  <div className="space-y-3">
                    {studentAchievements.map((ach) => (
                      <div key={ach.id} className="p-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl border border-primary/10">
                        <p className="font-semibold text-foreground">{ach.nama_prestasi}</p>
                        <p className="text-sm text-muted-foreground">
                          Tingkat {ach.tingkat.charAt(0).toUpperCase() + ach.tingkat.slice(1)} • {ach.peringkat} • {ach.tahun}
                        </p>
                        <p className="text-sm text-muted-foreground">{ach.penyelenggara}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Dokumen */}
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
            </motion.div>
          </div>
        </div>

        {/* Right Panel - Action Form */}
        <div className="w-96 bg-card border-l border-border flex flex-col">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">Verifikasi Pendaftar</h2>
            <p className="text-sm text-muted-foreground mt-1">Review dan tentukan status pendaftar</p>
          </div>

          <div className="flex-1 p-6 overflow-auto">
            {/* Quick Summary */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-muted-foreground mb-3">Ringkasan</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-secondary rounded-xl">
                  <span className="text-sm text-foreground">Rata-rata Nilai</span>
                  <span className="font-bold text-primary">
                    {(studentRapor.reduce((acc, r) => acc + r.rata_rata, 0) / studentRapor.length).toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-secondary rounded-xl">
                  <span className="text-sm text-foreground">Jumlah Prestasi</span>
                  <span className="font-bold text-foreground">{studentAchievements.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-secondary rounded-xl">
                  <span className="text-sm text-foreground">Dokumen Lengkap</span>
                  <span className="font-bold text-success">
                    {studentDocs.filter((d) => d.status === "verified").length}/{studentDocs.length}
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
