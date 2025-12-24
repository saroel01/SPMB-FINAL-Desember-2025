import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GraduationCap, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const steps = [
    { number: "01", title: "Buat Akun", desc: "Daftar dengan NISN" },
    { number: "02", title: "Isi Data", desc: "Lengkapi biodata & prestasi" },
    { number: "03", title: "Upload Berkas", desc: "Unggah dokumen pendukung" },
    { number: "04", title: "Selesai", desc: "Tunggu hasil verifikasi" },
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation - Minimal */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">SPMB</span>
            </Link>

            <div className="flex items-center gap-2">
              <Link to="/cek-status">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  Cek Status
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  Masuk
                </Button>
              </Link>
              <Link to="/daftar">
                <Button size="sm" className="bg-foreground text-background hover:bg-foreground/90">
                  Daftar
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Clean & Bold */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        {/* Subtle Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8"
            >
              <Sparkles className="w-4 h-4" />
              <span>Pendaftaran 2025 Dibuka</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
            >
              <span className="text-foreground">Raih Masa Depan</span>
              <br />
              <span className="text-gradient">Melalui Prestasi</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Sistem Penerimaan Murid Baru Jalur Prestasi. 
              Pendaftaran online yang mudah, cepat, dan transparan.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/daftar">
                <Button size="lg" className="w-full sm:w-auto bg-foreground text-background hover:bg-foreground/90 gap-2 h-12 px-8 text-base">
                  Mulai Pendaftaran
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base border-border/60">
                  Sudah Punya Akun
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
          </motion.div>
        </motion.div>
      </section>

      {/* Steps Section - Minimal */}
      <section className="py-24 lg:py-32 bg-card/50">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Alur Pendaftaran</h2>
            <p className="text-muted-foreground">Empat langkah sederhana untuk memulai</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="mb-4">
                  <span className="text-6xl lg:text-7xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-1 text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Bold & Simple */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-primary p-12 lg:p-20 text-center"
          >
            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,white_1px,transparent_1px)] bg-[length:24px_24px]" />
            </div>

            <div className="relative">
              <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-4">
                Siap Memulai?
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto text-lg">
                Daftar sekarang dan raih kesempatan bergabung dengan institusi pendidikan terbaik.
              </p>
              <Link to="/daftar">
                <Button
                  size="lg"
                  className="bg-background text-foreground hover:bg-background/90 h-12 px-8 text-base gap-2"
                >
                  Daftar Sekarang
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer - Minimal */}
      <footer className="py-8 border-t border-border/40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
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
