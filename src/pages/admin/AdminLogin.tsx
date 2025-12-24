import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { GraduationCap, ArrowLeft, Mail, Lock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { adminService } from "@/mocks/services";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const admin = await adminService.login(email, password);
    if (admin) {
      toast({ title: "Login Berhasil", description: `Selamat datang, ${admin.nama}!` });
      navigate("/admin/dashboard");
    } else {
      toast({ title: "Login Gagal", description: "Email atau password salah", variant: "destructive" });
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-sidebar flex items-center justify-center p-8">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md">
        <div className="bg-card rounded-3xl shadow-2xl p-8 border border-border">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="w-4 h-4" /> Kembali
          </Link>

          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="font-bold text-xl block">Admin Panel</span>
              <span className="text-sm text-muted-foreground">SPMB Jalur Prestasi</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label>Email</Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input type="email" placeholder="admin@spmb.sch.id" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-12 h-12" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Password</Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-12 h-12" required />
              </div>
            </div>

            <Button type="submit" className="w-full h-12 bg-gradient-primary hover:opacity-90" disabled={isLoading}>
              {isLoading ? "Memproses..." : "Masuk Admin"}
            </Button>
          </form>

          <p className="text-xs text-center text-muted-foreground mt-6">
            Demo: admin@spmb.sch.id / admin123
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
