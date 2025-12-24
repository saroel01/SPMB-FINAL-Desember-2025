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
    <div className="min-h-screen bg-primary flex items-center justify-center p-8">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,white_1px,transparent_1px)] bg-[length:24px_24px]" />
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md relative">
        <div className="bg-card rounded-3xl shadow-2xl p-8 border border-border">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="w-4 h-4" /> Kembali
          </Link>

          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <span className="font-bold text-xl block text-foreground">Admin Panel</span>
              <span className="text-sm text-muted-foreground">SPMB Jalur Prestasi</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label>Email</Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input type="email" placeholder="admin@spmb.sch.id" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-12 h-12 border-border focus:border-accent focus:ring-accent/20" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Password</Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-12 h-12 border-border focus:border-accent focus:ring-accent/20" required />
              </div>
            </div>

            <Button type="submit" className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl" disabled={isLoading}>
              {isLoading ? "Memproses..." : "Masuk Admin"}
            </Button>
          </form>

          <p className="text-xs text-center text-muted-foreground mt-6">
            Demo: <code className="bg-secondary px-1.5 py-0.5 rounded text-foreground">admin@spmb.sch.id</code> / <code className="bg-secondary px-1.5 py-0.5 rounded text-foreground">admin123</code>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
