import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CekStatus from "./pages/CekStatus";
import Pendaftaran from "./pages/siswa/Pendaftaran";
import SiswaDashboard from "./pages/siswa/Dashboard";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/Dashboard";
import VerifikasiCockpit from "./pages/admin/Verifikasi";
import DataPendaftar from "./pages/admin/DataPendaftar";
import Laporan from "./pages/admin/Laporan";
import Pengaturan from "./pages/admin/Pengaturan";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/daftar" element={<Register />} />
          <Route path="/cek-status" element={<CekStatus />} />
          <Route path="/siswa/pendaftaran" element={<Pendaftaran />} />
          <Route path="/siswa/dashboard" element={<SiswaDashboard />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/verifikasi" element={<VerifikasiCockpit />} />
          <Route path="/admin/pendaftar" element={<DataPendaftar />} />
          <Route path="/admin/laporan" element={<Laporan />} />
          <Route path="/admin/pengaturan" element={<Pengaturan />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </TooltipProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
