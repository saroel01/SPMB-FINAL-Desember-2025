import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { GraduationCap, ArrowLeft, User, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useRegistrationStore } from "@/store/registrationStore";
import { mockStudents } from "@/mocks/data";

const Login = () => {
  const [nisn, setNisn] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { setAuth, registration, updateRegistration } = useRegistrationStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Check if user exists in mock data OR has registered via store
    const mockStudent = mockStudents.find((s) => s.nisn === nisn);
    const isRegisteredUser = registration.nisn === nisn;

    if (mockStudent || isRegisteredUser) {
      // Mock password check (in real app, this would be server-side)
      if (password.length >= 6) {
        const userData = mockStudent || {
          nisn: registration.nisn,
          nama_lengkap: registration.nama_lengkap,
          email: registration.email,
        };

        setAuth({
          isLoggedIn: true,
          userType: "siswa",
          userId: nisn,
          userEmail: userData.email,
          userName: userData.nama_lengkap,
        });

        // If mock student, populate registration data
        if (mockStudent && !isRegisteredUser) {
          updateRegistration({
            nisn: mockStudent.nisn,
            nama_lengkap: mockStudent.nama_lengkap,
            email: mockStudent.email,
            tanggal_lahir: mockStudent.tanggal_lahir,
            tempat_lahir: mockStudent.tempat_lahir,
            jenis_kelamin: mockStudent.jenis_kelamin,
            agama: mockStudent.agama,
            alamat: mockStudent.alamat,
            no_hp: mockStudent.no_hp_murid,
            asal_sekolah: mockStudent.asal_sekolah,
            status: mockStudent.status,
          });
        }

        toast({
          title: "Login Berhasil",
          description: `Selamat datang kembali, ${userData.nama_lengkap}!`,
        });

        // Redirect based on registration status
        if (registration.status === "submitted" || mockStudent?.status !== "draft") {
          navigate("/siswa/dashboard");
        } else {
          navigate("/siswa/pendaftaran");
        }
      } else {
        toast({
          title: "Login Gagal",
          description: "Password salah",
          variant: "destructive",
        });
      }
    } else {
      toast({
        title: "Login Gagal",
        description: "NISN tidak terdaftar. Silakan daftar akun terlebih dahulu.",
        variant: "destructive",
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLTZ2LTRoLTJ2NGgyem0tNiA2di00aC00djRoNHptMC02di00aC00djRoNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />
        <div className="relative z-10 flex flex-col justify-center p-12">
          <Link to="/" className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <span className="font-bold text-2xl text-white">SPMB</span>
          </Link>
          <h1 className="text-4xl font-bold text-white mb-4">Selamat Datang Kembali!</h1>
          <p className="text-white/80 text-lg">
            Masuk untuk melanjutkan proses pendaftaran atau melihat status pendaftaran Anda.
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="w-4 h-4" /> Kembali
          </Link>

          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl">SPMB</span>
          </div>

          <h2 className="text-2xl font-bold mb-2">Masuk Akun Siswa</h2>
          <p className="text-muted-foreground mb-8">Masukkan NISN dan password Anda</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="nisn">NISN</Label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="nisn"
                  placeholder="Masukkan NISN"
                  value={nisn}
                  onChange={(e) => setNisn(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  className="pl-12 h-12"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 pr-12 h-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-primary hover:opacity-90"
              disabled={isLoading}
            >
              {isLoading ? "Memproses..." : "Masuk"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-8">
            Belum punya akun?{" "}
            <Link to="/daftar" className="text-primary font-medium hover:underline">
              Daftar Sekarang
            </Link>
          </p>

          <div className="mt-8 pt-8 border-t">
            <Link to="/admin/login">
              <Button variant="outline" className="w-full">
                Login sebagai Admin
              </Button>
            </Link>
          </div>

          {/* Demo hint */}
          <p className="text-xs text-center text-muted-foreground mt-6">
            Demo: NISN <code className="bg-secondary px-1 rounded">0012345678</code> / password apapun (min 6 karakter)
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
