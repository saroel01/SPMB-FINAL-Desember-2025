import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GraduationCap, ArrowRight, Sparkles, CheckCircle, FileText, Upload, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const steps = [
    { icon: CheckCircle, title: "Buat Akun", desc: "Daftar dengan NISN" },
    { icon: FileText, title: "Isi Data", desc: "Lengkapi biodata & prestasi" },
    { icon: Upload, title: "Upload Berkas", desc: "Unggah dokumen pendukung" },
    { icon: Clock, title: "Selesai", desc: "Tunggu hasil verifikasi" },
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">SPMB</span>
            </Link>

            <div className="hidden md:flex items-center gap-8 text-sm">
              <Link to="/" className="text-foreground font-medium">Beranda</Link>
              <Link to="/cek-status" className="text-muted-foreground hover:text-foreground transition-colors">Cek Status</Link>
              <a href="#alur" className="text-muted-foreground hover:text-foreground transition-colors">Alur</a>
            </div>

            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-foreground hover:bg-primary/5">
                  Masuk
                </Button>
              </Link>
              <Link to="/daftar">
                <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-5">
                  Daftar
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-16">
        {/* Subtle Pattern Background */}
        <div className="absolute inset-0 bg-gradient-hero" />
        
        <div className="container mx-auto px-6 lg:px-12 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="max-w-xl">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-primary text-sm font-medium mb-6"
              >
                <Sparkles className="w-4 h-4 text-accent" />
                <span>Pendaftaran 2025 Dibuka</span>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight"
              >
                <span className="text-foreground">Raih Masa Depan </span>
                <span className="text-accent">Melalui Prestasi</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg text-muted-foreground mb-8 leading-relaxed"
              >
                Sistem Penerimaan Murid Baru Jalur Prestasi. 
                Pendaftaran online yang mudah, cepat, dan transparan.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/daftar">
                  <Button size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 gap-2 h-12 px-8 text-base rounded-full shadow-lg shadow-accent/20">
                    Mulai Pendaftaran
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base rounded-full border-primary/20 text-foreground hover:bg-primary/5">
                    Sudah Punya Akun
                  </Button>
                </Link>
              </motion.div>

              {/* Stats Row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex gap-8 mt-12 pt-8 border-t border-border/50"
              >
                <div>
                  <div className="text-3xl font-bold text-foreground">500+</div>
                  <div className="text-sm text-muted-foreground">Pendaftar</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground">98%</div>
                  <div className="text-sm text-muted-foreground">Terverifikasi</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground">24jam</div>
                  <div className="text-sm text-muted-foreground">Proses Cepat</div>
                </div>
              </motion.div>
            </div>

            {/* Right - Feature Cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:grid grid-cols-2 gap-4"
            >
              {/* Card 1 - Primary Dark */}
              <div className="bg-primary text-primary-foreground rounded-2xl p-6 row-span-2">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                  <GraduationCap className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Jalur Prestasi</h3>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">
                  Kesempatan khusus bagi siswa berprestasi untuk bergabung dengan institusi pendidikan unggulan.
                </p>
              </div>

              {/* Card 2 - Accent */}
              <div className="bg-accent/10 rounded-2xl p-6 border border-accent/20">
                <div className="text-3xl font-bold text-foreground mb-1">100+</div>
                <div className="text-sm text-muted-foreground">Kuota Tersedia</div>
              </div>

              {/* Card 3 - White */}
              <div className="bg-card rounded-2xl p-6 shadow-card border border-border/50">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-card" />
                    <div className="w-8 h-8 rounded-full bg-accent/20 border-2 border-card" />
                    <div className="w-8 h-8 rounded-full bg-secondary border-2 border-card" />
                  </div>
                  <span className="text-sm text-muted-foreground">+250</span>
                </div>
                <div className="text-sm font-medium text-foreground">Siswa Terdaftar</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section id="alur" className="py-24 lg:py-32 bg-card">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-foreground">Alur Pendaftaran</h2>
            <p className="text-muted-foreground max-w-md mx-auto">Empat langkah sederhana untuk memulai perjalanan pendidikan Anda</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="bg-background rounded-2xl p-6 border border-border/50 hover:border-accent/30 transition-all duration-300 hover:shadow-lg">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <step.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
                
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border/50" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl bg-primary p-12 lg:p-20 text-center"
          >
            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,white_1px,transparent_1px)] bg-[length:24px_24px]" />
            </div>

            <div className="relative">
              <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-4">
                Siap Memulai?
              </h2>
              <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto text-lg">
                Daftar sekarang dan raih kesempatan bergabung dengan institusi pendidikan terbaik.
              </p>
              <Link to="/daftar">
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 h-12 px-8 text-base gap-2 rounded-full shadow-lg"
                >
                  Daftar Sekarang
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">SPMB</span>
              <span className="text-muted-foreground text-sm">Jalur Prestasi</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Bantuan</a>
              <a href="#" className="hover:text-foreground transition-colors">Kontak</a>
              <span>© 2025</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
