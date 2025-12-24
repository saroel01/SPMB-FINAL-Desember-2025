import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  LogOut,
  LayoutDashboard,
  ClipboardCheck,
  Users,
  FileText,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { mockAdmin } from "@/mocks/data";

interface AdminSidebarProps {
  activeNav: string;
}

const AdminSidebar = ({ activeNav }: AdminSidebarProps) => {
  const navigate = useNavigate();
  const admin = mockAdmin;

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { id: "verifikasi", label: "Verifikasi", icon: ClipboardCheck, path: "/admin/verifikasi" },
    { id: "pendaftar", label: "Data Pendaftar", icon: Users, path: "/admin/pendaftar" },
    { id: "laporan", label: "Laporan", icon: FileText, path: "/admin/laporan" },
    { id: "settings", label: "Pengaturan", icon: Settings, path: "/admin/pengaturan" },
  ];

  return (
    <aside className="hidden lg:flex w-64 bg-primary flex-col fixed h-full z-40">
      <div className="p-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-accent" />
          </div>
          <div>
            <span className="font-bold text-lg text-primary-foreground">SPMB</span>
            <span className="text-xs block text-primary-foreground/60">Admin Panel</span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 px-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                to={item.path}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeNav === item.id
                    ? "bg-accent text-accent-foreground"
                    : "text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-primary-foreground/10">
        <div className="flex items-center gap-3 px-4 py-2 mb-2">
          <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
            <span className="text-accent font-semibold">
              {admin.nama.charAt(0)}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-primary-foreground truncate">{admin.nama}</p>
            <p className="text-xs text-primary-foreground/60">{admin.role}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
          onClick={() => navigate("/admin/login")}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
