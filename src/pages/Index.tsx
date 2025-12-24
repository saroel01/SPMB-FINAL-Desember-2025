import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  FileText,
  CheckCircle,
  Calendar,
  Users,
  Award,
  ArrowRight,
  ChevronRight,
  Clock,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockTimeline, mockDashboardStats } from "@/mocks/data";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const Index = () => {
  const features = [
    {
      icon: FileText,
      title: "Pendaftaran Online",
      description: "Daftar dari mana saja dengan proses yang mudah dan cepat",
    },
    {
      icon: Award,
      title: "Jalur Prestasi",
      description: "Kesempatan khusus bagi siswa berprestasi akademik & non-akademik",
    },
    {
      icon: CheckCircle,
      title: "Verifikasi Cepat",
      description: "Proses verifikasi berkas yang transparan dan efisien",
    },
    {
      icon: Shield,
      title: "Data Aman",
      description: "Keamanan data pribadi terjamin dengan enkripsi modern",
    },
  ];

  const steps = [
    { number: "01", title: "Buat Akun", desc: "Daftar dengan NISN dan data diri" },
    { number: "02", title: "Lengkapi Data", desc: "Isi biodata, nilai rapor, dan prestasi" },
    { number: "03", title: "Upload Dokumen", desc: "Unggah berkas pendukung yang diperlukan" },
    { number: "04", title: "Tunggu Hasil", desc: "Pantau status pendaftaran Anda" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <span className="font-bold text-lg text-foreground">SPMB</span>
                <span className="text-xs block text-muted-foreground -mt-1">Jalur Prestasi</span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <a href="#fitur" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Fitur
              </a>
              <a href="#alur" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Alur Pendaftaran
              </a>
              <a href="#jadwal" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Jadwal
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                  Masuk
                </Button>
              </Link>
              <Link to="/daftar">
                <Button size="sm" className="bg-gradient-primary hover:opacity-90 text-primary-foreground shadow-lg shadow-primary/25">
                  Daftar Sekarang
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Clock className="w-4 h-4" />
                <span>Pendaftaran Dibuka!</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Raih Masa Depan
                <span className="text-gradient block">Melalui Prestasi</span>
              </h1>

              <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
                Sistem Penerimaan Murid Baru Jalur Prestasi. Wujudkan impian pendidikan terbaik Anda dengan langkah yang mudah dan transparan.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/daftar">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-primary hover:opacity-90 text-primary-foreground shadow-lg shadow-primary/25 gap-2">
                    Mulai Pendaftaran
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/cek-status">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2">
                    Cek Status
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-border">
                <div>
                  <p className="text-2xl lg:text-3xl font-bold text-foreground">{mockDashboardStats.total_pendaftar.toLocaleString()}+</p>
                  <p className="text-sm text-muted-foreground">Total Pendaftar</p>
                </div>
                <div>
                  <p className="text-2xl lg:text-3xl font-bold text-foreground">{mockDashboardStats.lolos_prestasi}</p>
                  <p className="text-sm text-muted-foreground">Lolos Prestasi</p>
                </div>
                <div>
                  <p className="text-2xl lg:text-3xl font-bold text-foreground">98%</p>
                  <p className="text-sm text-muted-foreground">Kepuasan</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              {/* Hero Illustration */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-primary rounded-3xl blur-2xl opacity-20 scale-95" />
                <div className="relative bg-card rounded-3xl shadow-2xl p-8 border border-border">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Dashboard Pendaftar</p>
                      <p className="text-sm text-muted-foreground">Real-time monitoring</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-success/10 border border-success/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Lolos Jalur Prestasi</span>
                        <span className="badge-success">Aktif</span>
                      </div>
                      <div className="h-2 bg-success/20 rounded-full overflow-hidden">
                        <div className="h-full bg-success rounded-full" style={{ width: "75%" }} />
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-info/10 border border-info/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Verifikasi Berkas</span>
                        <span className="badge-info">Proses</span>
                      </div>
                      <div className="h-2 bg-info/20 rounded-full overflow-hidden">
                        <div className="h-full bg-info rounded-full" style={{ width: "60%" }} />
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-warning/10 border border-warning/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Menunggu Upload</span>
                        <span className="badge-warning">Pending</span>
                      </div>
                      <div className="h-2 bg-warning/20 rounded-full overflow-hidden">
                        <div className="h-full bg-warning rounded-full" style={{ width: "35%" }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Card */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-4 top-1/4 bg-card p-4 rounded-2xl shadow-xl border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-success" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Terverifikasi</p>
                      <p className="text-xs text-muted-foreground">890 pendaftar</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="fitur" className="py-20 lg:py-32 bg-card">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Fitur Unggulan</span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-3 mb-4">Mengapa Memilih SPMB?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Platform pendaftaran modern yang dirancang untuk kemudahan dan efisiensi
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group p-6 rounded-2xl bg-background border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="alur" className="py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Langkah Mudah</span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-3 mb-4">Alur Pendaftaran</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Empat langkah sederhana untuk memulai perjalanan pendidikan Anda
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}
                <div className="relative bg-card rounded-2xl p-6 border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300">
                  <span className="text-5xl font-bold text-primary/20">{step.number}</span>
                  <h3 className="text-lg font-semibold mt-4 mb-2 text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="jadwal" className="py-20 lg:py-32 bg-card">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Jadwal Penting</span>
            <h2 className="text-3xl lg:text-4xl font-bold mt-3 mb-4">Timeline SPMB 2025</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Catat tanggal-tanggal penting berikut dalam agenda Anda
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {mockTimeline.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={`flex items-center gap-4 p-5 rounded-2xl border transition-all duration-300 ${
                    item.status === "active"
                      ? "bg-primary/5 border-primary/30 shadow-lg shadow-primary/10"
                      : "bg-background border-border hover:border-primary/30"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      item.status === "active" ? "bg-gradient-primary" : "bg-secondary"
                    }`}
                  >
                    <Calendar className={`w-6 h-6 ${item.status === "active" ? "text-primary-foreground" : "text-muted-foreground"}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{item.judul}</h3>
                    <p className="text-sm text-muted-foreground">
                      {item.tanggal_mulai === item.tanggal_selesai
                        ? new Date(item.tanggal_mulai).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
                        : `${new Date(item.tanggal_mulai).toLocaleDateString("id-ID", { day: "numeric", month: "short" })} - ${new Date(item.tanggal_selesai).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}`}
                    </p>
                  </div>
                  {item.status === "active" && (
                    <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                      Berlangsung
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-95" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLTZ2LTRoLTJ2NGgyem0tNiA2di00aC00djRoNHptMC02di00aC00djRoNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />

        <div className="container mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Siap Memulai Perjalanan Anda?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
              Jangan lewatkan kesempatan untuk bergabung dengan institusi pendidikan terbaik. Daftar sekarang sebelum kuota terpenuhi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/daftar">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-card text-foreground hover:bg-card/90 shadow-xl gap-2"
                >
                  Daftar Sekarang
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2"
                >
                  Sudah Punya Akun
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-sidebar text-sidebar-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <Link to="/" className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <span className="font-bold text-lg">SPMB</span>
                  <span className="text-xs block text-sidebar-foreground/70 -mt-1">Jalur Prestasi</span>
                </div>
              </Link>
              <p className="text-sm text-sidebar-foreground/70 max-w-sm">
                Sistem Penerimaan Murid Baru Jalur Prestasi. Platform pendaftaran modern untuk calon siswa berprestasi.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Tautan Cepat</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/70">
                <li><a href="#fitur" className="hover:text-sidebar-foreground transition-colors">Fitur</a></li>
                <li><a href="#alur" className="hover:text-sidebar-foreground transition-colors">Alur Pendaftaran</a></li>
                <li><a href="#jadwal" className="hover:text-sidebar-foreground transition-colors">Jadwal</a></li>
                <li><Link to="/login" className="hover:text-sidebar-foreground transition-colors">Masuk</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/70">
                <li>Email: info@spmb.sch.id</li>
                <li>Telp: (021) 1234-5678</li>
                <li>WhatsApp: +62 812-3456-7890</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-sidebar-border text-center text-sm text-sidebar-foreground/50">
            <p>© 2025 SPMB Jalur Prestasi. Hak Cipta Dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
