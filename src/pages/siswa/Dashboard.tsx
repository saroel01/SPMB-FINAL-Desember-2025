import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockStudents, mockAchievements, mockDocuments, mockTimeline } from "@/mocks/data";

const SiswaDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const student = mockStudents[0]; // Mock current student
  const achievements = mockAchievements.filter((a) => a.student_id === student.id);
  const documents = mockDocuments.filter((d) => d.student_id === student.id);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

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
      default:
        return { color: "bg-secondary text-muted-foreground border-border", icon: Clock, label: "Draft" };
    }
  };

  const statusConfig = getStatusConfig(student.status);
  const StatusIcon = statusConfig.icon;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-primary mx-auto flex items-center justify-center mb-4 animate-pulse">
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </div>
          <p className="text-muted-foreground">Memuat data...</p>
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
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">SPMB</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:block">
                Halo, <span className="font-medium text-foreground">{student.nama_lengkap.split(" ")[0]}</span>
              </span>
              <Link to="/login">
                <Button variant="ghost" size="sm" className="gap-2">
                  <LogOut className="w-4 h-4" /> Keluar
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Welcome Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-primary rounded-3xl p-8 mb-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="relative">
            <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
              Selamat Datang, {student.nama_lengkap}!
            </h1>
            <p className="text-primary-foreground/80 mb-6">NISN: {student.nisn}</p>

            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${statusConfig.color}`}>
              <StatusIcon className="w-5 h-5" />
              <span className="font-medium">{statusConfig.label}</span>
            </div>
          </div>
        </motion.div>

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
              <h2 className="text-lg font-semibold text-foreground mb-4">Status Pendaftaran</h2>
              
              <div className="space-y-4">
                {[
                  { label: "Pendaftaran", status: "completed" },
                  { label: "Verifikasi Berkas", status: student.status === "submitted" ? "active" : "completed" },
                  { label: "Seleksi Prestasi", status: student.status === "verified" ? "active" : student.status === "lolos" || student.status === "tes" ? "completed" : "pending" },
                  { label: "Pengumuman", status: student.status === "lolos" || student.status === "tes" ? "completed" : "pending" },
                ].map((step, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        step.status === "completed"
                          ? "bg-success text-success-foreground"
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
                      <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">Dalam Proses</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Documents */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <h2 className="text-lg font-semibold text-foreground mb-4">Dokumen Saya</h2>
              
              <div className="space-y-3">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-secondary/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground capitalize">{doc.jenis}</p>
                        <p className="text-sm text-muted-foreground">{doc.nama_file}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs px-3 py-1 rounded-full ${
                          doc.status === "verified"
                            ? "bg-success/10 text-success"
                            : doc.status === "rejected"
                            ? "bg-destructive/10 text-destructive"
                            : "bg-warning/10 text-warning"
                        }`}
                      >
                        {doc.status === "verified" ? "Terverifikasi" : doc.status === "rejected" ? "Ditolak" : "Pending"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Achievements */}
            {achievements.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card rounded-2xl border border-border p-6"
              >
                <h2 className="text-lg font-semibold text-foreground mb-4">Prestasi Saya</h2>
                
                <div className="space-y-3">
                  {achievements.map((ach) => (
                    <div
                      key={ach.id}
                      className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0">
                        <Award className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{ach.nama_prestasi}</p>
                        <p className="text-sm text-muted-foreground">
                          Tingkat {ach.tingkat.charAt(0).toUpperCase() + ach.tingkat.slice(1)} • {ach.tahun}
                        </p>
                        <p className="text-sm text-muted-foreground">{ach.penyelenggara}</p>
                      </div>
                      <span
                        className={`text-xs px-3 py-1 rounded-full ${
                          ach.status_verifikasi === "verified"
                            ? "bg-success/10 text-success"
                            : "bg-warning/10 text-warning"
                        }`}
                      >
                        {ach.status_verifikasi === "verified" ? "Valid" : "Pending"}
                      </span>
                    </div>
                  ))}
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
                <div className="w-20 h-20 rounded-2xl bg-secondary mx-auto mb-4 flex items-center justify-center overflow-hidden">
                  {student.foto_url ? (
                    <img src={student.foto_url} alt={student.nama_lengkap} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-10 h-10 text-muted-foreground" />
                  )}
                </div>
                <h3 className="font-semibold text-foreground">{student.nama_lengkap}</h3>
                <p className="text-sm text-muted-foreground">{student.asal_sekolah}</p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">NISN</span>
                  <span className="font-medium text-foreground">{student.nisn}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">TTL</span>
                  <span className="font-medium text-foreground">{student.tempat_lahir}, {new Date(student.tanggal_lahir).toLocaleDateString("id-ID")}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">No. HP</span>
                  <span className="font-medium text-foreground">{student.no_hp_murid}</span>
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
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Download className="w-4 h-4" /> Cetak Kartu Peserta
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3">
                  <FileText className="w-4 h-4" /> Cetak Bukti Pendaftaran
                </Button>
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
                        item.status === "active" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${item.status === "active" ? "text-primary" : "text-foreground"}`}>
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
