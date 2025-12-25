import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { GraduationCap, ArrowLeft, Search, CheckCircle, Clock, AlertCircle, XCircle, CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { mockStudents } from "@/mocks/data";
import { cn } from "@/lib/utils";

const CekStatus = () => {
  const [nisn, setNisn] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState<Date | undefined>(undefined);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<typeof mockStudents[0] | null>(null);
  const [notFound, setNotFound] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);
    setNotFound(false);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const formattedDate = tanggalLahir ? format(tanggalLahir, "yyyy-MM-dd") : "";
    const student = mockStudents.find(
      (s) => s.nisn === nisn && s.tanggal_lahir === formattedDate
    );

    if (student) {
      setResult(student);
    } else {
      setNotFound(true);
      toast({
        title: "Data Tidak Ditemukan",
        description: "NISN atau tanggal lahir tidak sesuai. Pastikan data yang dimasukkan benar.",
        variant: "destructive",
      });
    }

    setIsLoading(false);
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "lolos":
        return {
          color: "bg-success/10 text-success border-success/30",
          icon: CheckCircle,
          label: "Lolos Jalur Prestasi",
          description: "Selamat! Anda dinyatakan lolos seleksi melalui Jalur Prestasi. Silakan cetak kartu peserta dan ikuti tahapan selanjutnya.",
        };
      case "tes":
        return {
          color: "bg-warning/10 text-warning border-warning/30",
          icon: AlertCircle,
          label: "Jalur Tes Tulis",
          description: "Anda dialihkan ke Jalur Tes Tulis. Silakan cetak kartu ujian dan persiapkan diri untuk mengikuti tes.",
        };
      case "verified":
        return {
          color: "bg-info/10 text-info border-info/30",
          icon: Clock,
          label: "Dokumen Terverifikasi",
          description: "Dokumen Anda telah diverifikasi. Mohon tunggu pengumuman hasil seleksi.",
        };
      case "submitted":
        return {
          color: "bg-primary/10 text-primary border-primary/30",
          icon: Clock,
          label: "Menunggu Verifikasi",
          description: "Pendaftaran Anda sedang dalam proses verifikasi. Mohon tunggu 2-3 hari kerja.",
        };
      case "ditolak":
        return {
          color: "bg-destructive/10 text-destructive border-destructive/30",
          icon: XCircle,
          label: "Pendaftaran Ditolak",
          description: "Maaf, pendaftaran Anda tidak dapat diterima. Silakan hubungi panitia untuk informasi lebih lanjut.",
        };
      default:
        return {
          color: "bg-secondary text-muted-foreground border-border",
          icon: Clock,
          label: "Draft",
          description: "Pendaftaran belum selesai. Silakan login untuk melanjutkan pengisian data.",
        };
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">SPMB</span>
            </Link>
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Kembali
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="max-w-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="w-16 h-16 rounded-full bg-primary mx-auto flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Cek Status Pendaftaran</h1>
            <p className="text-muted-foreground">
              Masukkan NISN dan tanggal lahir untuk melihat status pendaftaran Anda
            </p>
          </motion.div>

          {/* Search Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card rounded-2xl border border-border p-6 mb-6"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="nisn">NISN</Label>
                <Input
                  id="nisn"
                  placeholder="Masukkan 10 digit NISN"
                  value={nisn}
                  onChange={(e) => setNisn(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  className="h-12 border-border focus:border-accent focus:ring-accent/20"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tanggal_lahir">Tanggal Lahir</Label>
                <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full h-12 justify-start text-left font-normal border-border focus:border-accent focus:ring-accent/20",
                        !tanggalLahir && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {tanggalLahir ? format(tanggalLahir, "dd MMMM yyyy", { locale: id }) : <span>Pilih tanggal lahir</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={tanggalLahir}
                      onSelect={(date) => {
                        setTanggalLahir(date);
                        setCalendarOpen(false);
                      }}
                      captionLayout="dropdown-buttons"
                      fromYear={1990}
                      toYear={new Date().getFullYear()}
                      disabled={(date) =>
                        date > new Date() || date < new Date("1990-01-01")
                      }
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 gap-2 rounded-xl"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                    Mencari...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5" />
                    Cek Status
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Result */}
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-card rounded-2xl border border-border overflow-hidden"
            >
              {/* Student Info */}
              <div className="p-6 border-b border-border">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-20 rounded-xl bg-secondary overflow-hidden">
                    {result.foto_url ? (
                      <img src={result.foto_url} alt={result.nama_lengkap} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-muted-foreground">
                        {result.nama_lengkap.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{result.nama_lengkap}</h3>
                    <p className="text-sm text-muted-foreground">NISN: {result.nisn}</p>
                    <p className="text-sm text-muted-foreground">{result.asal_sekolah}</p>
                  </div>
                </div>
              </div>

              {/* Status */}
              {(() => {
                const config = getStatusConfig(result.status);
                const StatusIcon = config.icon;
                return (
                  <div className={`p-6 ${config.color} border-t-4`}>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-current/10 flex items-center justify-center shrink-0">
                        <StatusIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-1">{config.label}</h4>
                        <p className="text-sm opacity-80">{config.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Actions */}
              <div className="p-6 bg-secondary/30">
                <div className="flex flex-col sm:flex-row gap-3">
                  {(result.status === "lolos" || result.status === "tes") && (
                    <Button className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl">
                      Cetak Kartu Peserta
                    </Button>
                  )}
                  <Link to="/login" className="flex-1">
                    <Button variant="outline" className="w-full border-border hover:bg-secondary rounded-xl">
                      Login untuk Detail
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}

          {/* Not Found */}
          {notFound && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-destructive/5 rounded-2xl border border-destructive/20 p-6 text-center"
            >
              <XCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Data Tidak Ditemukan</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Pastikan NISN dan tanggal lahir yang dimasukkan sudah benar. Jika belum mendaftar, silakan daftar terlebih dahulu.
              </p>
              <Link to="/daftar">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl">
                  Daftar Sekarang
                </Button>
              </Link>
            </motion.div>
          )}

          {/* Demo hint */}
          <p className="text-xs text-center text-muted-foreground mt-6">
            Demo: NISN <code className="bg-secondary px-1.5 py-0.5 rounded text-foreground">0012345678</code>, Tanggal Lahir <code className="bg-secondary px-1.5 py-0.5 rounded text-foreground">2010-05-15</code>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CekStatus;
