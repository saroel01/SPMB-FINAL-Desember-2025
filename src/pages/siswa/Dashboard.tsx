import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  GraduationCap,
  LogOut,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Award,
  Calendar,
  User,
  Edit,
  XCircle,
  Eye,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRegistrationStore } from "@/store/registrationStore";
import { useAllRegistrationsStore } from "@/store/allRegistrationsStore";
import { mockTimeline } from "@/mocks/data";
import { generateKartuPeserta, generateBuktiPendaftaran, generateKartuTes, downloadPDF } from "@/lib/pdfGenerator";
import { Skeleton } from "@/components/Skeleton";
import { useToast } from "@/hooks/use-toast";

const SiswaDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { auth, registration, logout, updateRegistration } = useRegistrationStore();
  const { getRegistrationByNISN, getAllRegistrations } = useAllRegistrationsStore();

  // Get registration entry from centralized store
  const registrationEntry = getRegistrationByNISN(registration.nisn);
  const noPendaftaran = registrationEntry?.noPendaftaran || `SPMB-2025-${registration.nisn.slice(-6) || "000000"}`;
  const verificationCode = registrationEntry?.verificationCode || "XXXXXXXX";

  // Sync status from centralized store (admin changes)
  useEffect(() => {
    if (registrationEntry && registrationEntry.data.status !== registration.status) {
      updateRegistration({ status: registrationEntry.data.status });
    }
  }, [registrationEntry, registration.status, updateRegistration]);

  useEffect(() => {
    if (!auth.isLoggedIn || auth.userType !== "siswa") {
      navigate("/login");
      return;
    }
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
  }, [auth, navigate]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(verificationCode);
    toast({ title: "Disalin", description: "Kode verifikasi berhasil disalin" });
  };

  const handleCetakKartu = () => {
    const doc = generateKartuPeserta(registration, noPendaftaran, verificationCode);
    downloadPDF(doc, `Kartu_Peserta_${registration.nisn}.pdf`);
  };

  const handleCetakBukti = () => {
    const doc = generateBuktiPendaftaran(registration, noPendaftaran, verificationCode);
    downloadPDF(doc, `Bukti_Pendaftaran_${registration.nisn}.pdf`);
  };

  const handleCetakKartuTes = () => {
    const doc = generateKartuTes(registration, noPendaftaran, verificationCode);
    downloadPDF(doc, `Kartu_Tes_${registration.nisn}.pdf`);
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "lolos":
        return { color: "bg-success/10 text-success border-success/20", icon: CheckCircle, label: "Lolos Jalur Prestasi" };
      case "tes":
        return { color: "bg-warning/10 text-warning border-warning/20", icon: AlertCircle, label: "Jalur Tes Tulis" };
      case "verified":
        return { color: "bg-info/10 text-info border-info/20", icon: Clock, label: "Terverifikasi" };
      case "submitted":
        return { color: "bg-primary/10 text-primary border-primary/20", icon: Clock, label: "Menunggu Verifikasi" };
      case "ditolak":
        return { color: "bg-destructive/10 text-destructive border-destructive/20", icon: XCircle, label: "Ditolak" };
      default:
        return { color: "bg-secondary text-muted-foreground border-border", icon: Edit, label: "Draft - Belum Lengkap" };
    }
  };

  const statusConfig = getStatusConfig(registration.status);
  const StatusIcon = statusConfig.icon;

  if (!auth.isLoggedIn) return null;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="bg-card border-b border-border h-16" />
        <div className="container mx-auto px-4 lg:px-8 py-8">
          <Skeleton className="h-40 w-full rounded-3xl mb-8" />
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className="h-48 w-full rounded-2xl" />
              <Skeleton className="h-64 w-full rounded-2xl" />
            </div>
            <div className="space-y-6">
              <Skeleton className="h-64 w-full rounded-2xl" />
              <Skeleton className="h-48 w-full rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">SPMB</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:block">
                Halo, <span className="font-medium text-foreground">{registration.nama_lengkap?.split(" ")[0] || auth.userName}</span>
              </span>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2 text-muted-foreground hover:text-foreground">
                <LogOut className="w-4 h-4" /> Keluar
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Welcome Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-primary rounded-3xl p-8 mb-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/4" />
          <div className="relative">
            <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
              Selamat Datang, {registration.nama_lengkap || auth.userName}!
            </h1>
            <p className="text-primary-foreground/70 mb-2">NISN: {registration.nisn}</p>
            <p className="text-primary-foreground/70 mb-2">No. Pendaftaran: {noPendaftaran}</p>
            <div className="flex items-center gap-2 mb-6">
              <p className="text-primary-foreground/70">Kode Verifikasi:</p>
              <span className="font-mono font-bold text-accent">{verificationCode}</span>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-6 w-6 text-primary-foreground/70 hover:text-accent"
                onClick={handleCopyCode}
              >
                <Copy className="w-3 h-3" />
              </Button>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent">
              <StatusIcon className="w-5 h-5" />
              <span className="font-medium">{statusConfig.label}</span>
            </div>
          </div>
        </motion.div>

        {/* Draft Warning */}
        {registration.status === "draft" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-warning/10 border border-warning/30 rounded-2xl p-6 mb-8 flex items-start gap-4"
          >
            <AlertCircle className="w-6 h-6 text-warning shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">Pendaftaran Belum Lengkap</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Anda belum menyelesaikan pengisian data pendaftaran. Silakan lengkapi semua data untuk mengirim pendaftaran.
              </p>
              <Link to="/siswa/pendaftaran">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2 rounded-xl">
                  <Edit className="w-4 h-4" /> Lanjutkan Pendaftaran
                </Button>
              </Link>
            </div>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Status Detail */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <h2 className="text-lg font-semibold text-foreground mb-4">Progress Pendaftaran</h2>

              <div className="space-y-4">
                {[
                  { label: "Buat Akun", status: "completed" },
                  { label: "Lengkapi Data", status: registration.status === "draft" ? "active" : "completed" },
                  { label: "Kirim Pendaftaran", status: registration.status === "draft" ? "pending" : "completed" },
                  { label: "Verifikasi Berkas", status: registration.status === "submitted" ? "active" : registration.status === "draft" ? "pending" : "completed" },
                  { label: "Pengumuman", status: ["lolos", "tes", "ditolak"].includes(registration.status) ? "completed" : "pending" },
                ].map((step, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        step.status === "completed"
                          ? "bg-accent text-accent-foreground"
                          : step.status === "active"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {step.status === "completed" ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <span className="font-semibold">{index + 1}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${step.status === "pending" ? "text-muted-foreground" : "text-foreground"}`}>
                        {step.label}
                      </p>
                    </div>
                    {step.status === "active" && (
                      <span className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full font-medium">Dalam Proses</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Data Summary */}
            {registration.status !== "draft" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card rounded-2xl border border-border p-6"
              >
                <h2 className="text-lg font-semibold text-foreground mb-4">Ringkasan Data</h2>

                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Nama Lengkap</span>
                      <span className="font-medium text-foreground">{registration.nama_lengkap}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Asal Sekolah</span>
                      <span className="font-medium text-foreground">{registration.asal_sekolah}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Rata-rata Nilai</span>
                      <span className="font-bold text-accent">
                        {(() => {
                          const semesters = [registration.nilai_semester_3, registration.nilai_semester_4, registration.nilai_semester_5];
                          const mapels = ['mtk', 'ipa', 'ips', 'bind', 'bing'] as const;
                          let totalSum = 0;
                          let totalCount = 0;
                          mapels.forEach(mapel => {
                            semesters.forEach(sem => {
                              const val = parseFloat(sem[mapel]);
                              if (!isNaN(val) && val > 0) {
                                totalSum += val;
                                totalCount++;
                              }
                            });
                          });
                          return totalCount > 0 ? (totalSum / totalCount).toFixed(2) : "-";
                        })()}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Jalur</span>
                      <span className="font-medium text-foreground">Prestasi</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <div className="text-center mb-6">
                <div className="w-20 h-24 rounded-2xl bg-secondary mx-auto mb-4 flex items-center justify-center overflow-hidden">
                  {registration.foto_url ? (
                    <img src={registration.foto_url} alt={registration.nama_lengkap} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-10 h-10 text-muted-foreground" />
                  )}
                </div>
                <h3 className="font-semibold text-foreground">{registration.nama_lengkap || "-"}</h3>
                <p className="text-sm text-muted-foreground">{registration.asal_sekolah || "-"}</p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">NISN</span>
                  <span className="font-medium text-foreground">{registration.nisn}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Email</span>
                  <span className="font-medium text-foreground text-xs">{registration.email}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">No. HP</span>
                  <span className="font-medium text-foreground">{registration.no_hp || "-"}</span>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <h3 className="font-semibold text-foreground mb-4">Aksi Cepat</h3>
              <div className="space-y-3">
                {registration.status === "draft" ? (
                  <Link to="/siswa/pendaftaran">
                    <Button className="w-full justify-start gap-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl">
                      <Edit className="w-4 h-4" /> Lanjutkan Pendaftaran
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/siswa/pendaftaran">
                      <Button variant="outline" className="w-full justify-start gap-3 border-border hover:bg-secondary rounded-xl mb-3">
                        <Eye className="w-4 h-4" /> Lihat Data Pendaftaran
                      </Button>
                    </Link>
                    <Button variant="outline" className="w-full justify-start gap-3 border-border hover:bg-secondary rounded-xl" onClick={handleCetakKartu}>
                      <Download className="w-4 h-4" /> Cetak Kartu Peserta
                    </Button>
                    <Button variant="outline" className="w-full justify-start gap-3 border-border hover:bg-secondary rounded-xl" onClick={handleCetakBukti}>
                      <FileText className="w-4 h-4" /> Cetak Bukti Pendaftaran
                    </Button>
                    {registration.status === "tes" && (
                      <Button className="w-full justify-start gap-3 bg-warning hover:bg-warning/90 text-warning-foreground rounded-xl" onClick={handleCetakKartuTes}>
                        <FileText className="w-4 h-4" /> Cetak Kartu Tes Jalur Reguler
                      </Button>
                    )}
                  </>
                )}
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <h3 className="font-semibold text-foreground mb-4">Jadwal Penting</h3>
              <div className="space-y-4">
                {mockTimeline.slice(0, 4).map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        item.status === "active" ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${item.status === "active" ? "text-accent" : "text-foreground"}`}>
                        {item.judul}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(item.tanggal_mulai).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiswaDashboard;
