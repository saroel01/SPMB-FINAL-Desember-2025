import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Link } from "react-router-dom";
import { GraduationCap, ArrowRight, Sparkles, CheckCircle, FileText, Upload, Clock, Mail, Phone, MapPin, ChevronRight, Users, BadgeCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

// Animated Counter Component
const AnimatedCounter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  
  useEffect(() => {
    const controls = animate(count, value, { duration: 2, ease: "easeOut" });
    return controls.stop;
  }, [value, count]);
  
  return (
    <motion.span>
      {rounded}
    </motion.span>
  );
};

const Index = () => {
  const steps = [
    { icon: CheckCircle, title: "Buat Akun", desc: "Daftar dengan NISN dan email aktif" },
    { icon: FileText, title: "Isi Data", desc: "Lengkapi biodata & prestasi akademik" },
    { icon: Upload, title: "Upload Berkas", desc: "Unggah dokumen dan sertifikat" },
    { icon: Clock, title: "Selesai", desc: "Tunggu hasil verifikasi admin" },
  ];

  const stats = [
    { icon: Users, value: 500, suffix: "+", label: "Pendaftar Aktif" },
    { icon: BadgeCheck, value: 98, suffix: "%", label: "Terverifikasi" },
    { icon: Zap, value: 24, suffix: "jam", label: "Proses Cepat" },
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-b border-border/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center transition-transform group-hover:scale-110">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">SPMB</span>
            </Link>

            <div className="hidden md:flex items-center gap-8 text-sm">
              <Link to="/" className="text-foreground font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-accent after:scale-x-100 after:transition-transform">Beranda</Link>
              <Link to="/cek-status" className="text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-accent after:scale-x-0 hover:after:scale-x-100 after:transition-transform">Cek Status</Link>
              <a href="#alur" className="text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-accent after:scale-x-0 hover:after:scale-x-100 after:transition-transform">Alur</a>
            </div>

            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-foreground hover:bg-primary/5 transition-all hover:scale-105">
                  Masuk
                </Button>
              </Link>
              <Link to="/daftar">
                <Button size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-5 transition-all hover:scale-105 hover:shadow-lg hover:shadow-accent/20">
                  Daftar
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-16">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary))_1px,transparent_1px)] bg-[length:32px_32px]" />
        </div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-6 lg:px-12 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="max-w-xl">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-primary text-sm font-medium mb-6 border border-accent/20"
              >
                <Sparkles className="w-4 h-4 text-accent animate-pulse" />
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
                  <Button size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 gap-2 h-12 px-8 text-base rounded-full shadow-lg shadow-accent/20 transition-all hover:scale-105 hover:shadow-xl hover:shadow-accent/30">
                    Mulai Pendaftaran
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base rounded-full border-primary/20 text-foreground hover:bg-primary/5 transition-all hover:scale-105">
                    Sudah Punya Akun
                  </Button>
                </Link>
              </motion.div>

              {/* Stats Row - Enhanced */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-border/50"
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="group cursor-default"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                        <stat.icon className="w-4 h-4 text-accent" />
                      </div>
                      <div className="text-2xl md:text-3xl font-bold text-foreground">
                        <AnimatedCounter value={stat.value} />
                        <span>{stat.suffix}</span>
                      </div>
                    </div>
                    <div className="text-xs md:text-sm text-muted-foreground pl-10">{stat.label}</div>
                  </motion.div>
                ))}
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
              <motion.div 
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-primary text-primary-foreground rounded-2xl p-6 row-span-2 cursor-pointer shadow-xl"
              >
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                  <GraduationCap className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Jalur Prestasi</h3>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">
                  Kesempatan khusus bagi siswa berprestasi untuk bergabung dengan institusi pendidikan unggulan.
                </p>
                <div className="mt-6 flex items-center gap-2 text-accent text-sm font-medium">
                  <span>Pelajari lebih lanjut</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </motion.div>

              {/* Card 2 - Accent */}
              <motion.div 
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-accent/10 rounded-2xl p-6 border border-accent/20 cursor-pointer hover:border-accent/40 hover:bg-accent/15 transition-colors"
              >
                <div className="text-3xl font-bold text-foreground mb-1">100+</div>
                <div className="text-sm text-muted-foreground">Kuota Tersedia</div>
              </motion.div>

              {/* Card 3 - White */}
              <motion.div 
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-card rounded-2xl p-6 shadow-card border border-border/50 cursor-pointer hover:border-accent/30 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-card" />
                    <div className="w-8 h-8 rounded-full bg-accent/20 border-2 border-card" />
                    <div className="w-8 h-8 rounded-full bg-secondary border-2 border-card" />
                  </div>
                  <span className="text-sm text-muted-foreground">+250</span>
                </div>
                <div className="text-sm font-medium text-foreground">Siswa Terdaftar</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section id="alur" className="py-24 lg:py-32 bg-card relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">Langkah Mudah</span>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-foreground">Alur Pendaftaran</h2>
            <p className="text-muted-foreground max-w-md mx-auto">Empat langkah sederhana untuk memulai perjalanan pendidikan Anda</p>
          </motion.div>

          <div className="relative max-w-5xl mx-auto">
            {/* Connecting Line - Desktop */}
            <div className="hidden md:block absolute top-[72px] left-[10%] right-[10%] h-0.5">
              <div className="w-full h-full bg-gradient-to-r from-accent/20 via-accent/40 to-accent/20 rounded-full" />
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="absolute inset-0 bg-gradient-to-r from-accent via-accent to-accent rounded-full origin-left"
              />
            </div>

            <div className="grid md:grid-cols-4 gap-6 lg:gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative group"
                >
                  <motion.div 
                    whileHover={{ scale: 1.03, y: -8 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="bg-background rounded-2xl p-6 border border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 relative z-10"
                  >
                    {/* Step Number */}
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold shadow-lg">
                      {index + 1}
                    </div>
                    
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center mb-4 group-hover:from-accent/30 group-hover:to-accent/10 transition-colors">
                      <step.icon className="w-7 h-7 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-foreground">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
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
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--accent))_1px,transparent_1px)] bg-[length:24px_24px]" />
            </div>
            
            {/* Glow effects */}
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-accent/10 rounded-full blur-2xl" />

            <div className="relative">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6"
              >
                <GraduationCap className="w-8 h-8 text-accent" />
              </motion.div>
              <h2 className="text-3xl lg:text-5xl font-bold text-primary-foreground mb-4">
                Siap Memulai?
              </h2>
              <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto text-lg">
                Daftar sekarang dan raih kesempatan bergabung dengan institusi pendidikan terbaik.
              </p>
              <Link to="/daftar">
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 h-12 px-8 text-base gap-2 rounded-full shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                >
                  Daftar Sekarang
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer - Enhanced */}
      <footer className="py-12 border-t border-border/40 bg-card/50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <span className="font-bold text-foreground text-lg">SPMB</span>
                  <span className="text-muted-foreground text-sm ml-2">Jalur Prestasi</span>
                </div>
              </div>
              <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
                Sistem Penerimaan Murid Baru berbasis prestasi yang transparan, mudah, dan terpercaya.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Navigasi</h4>
              <ul className="space-y-2">
                <li><Link to="/" className="text-muted-foreground hover:text-accent transition-colors text-sm">Beranda</Link></li>
                <li><a href="#alur" className="text-muted-foreground hover:text-accent transition-colors text-sm">Alur Pendaftaran</a></li>
                <li><Link to="/cek-status" className="text-muted-foreground hover:text-accent transition-colors text-sm">Cek Status</Link></li>
                <li><Link to="/daftar" className="text-muted-foreground hover:text-accent transition-colors text-sm">Daftar</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Kontak</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Mail className="w-4 h-4 text-accent" />
                  <span>info@spmb.sch.id</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Phone className="w-4 h-4 text-accent" />
                  <span>(021) 123-4567</span>
                </li>
                <li className="flex items-start gap-2 text-muted-foreground text-sm">
                  <MapPin className="w-4 h-4 text-accent mt-0.5" />
                  <span>Jl. Pendidikan No. 1<br />Jakarta, Indonesia</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © 2025 SPMB Jalur Prestasi. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">Syarat & Ketentuan</a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">Kebijakan Privasi</a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">FAQ</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
