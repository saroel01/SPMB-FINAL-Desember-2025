import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  FileText,
  Download,
  Calendar,
  Users,
  Award,
  ClipboardCheck,
  TrendingUp,
  FileSpreadsheet,
  Printer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockStudents, mockDashboardStats } from "@/mocks/data";
import AdminSidebar from "@/components/admin/AdminSidebar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const Laporan = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [periodeFilter, setPeriodeFilter] = useState("2024");

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  const stats = mockDashboardStats;

  const statusData = [
    { name: "Lolos Prestasi", value: stats.lolos_prestasi, color: "hsl(var(--success))" },
    { name: "Jalur Tes", value: stats.jalur_tes, color: "hsl(var(--warning))" },
    { name: "Ditolak", value: stats.ditolak, color: "hsl(var(--destructive))" },
    { name: "Proses", value: stats.menunggu_verifikasi, color: "hsl(var(--info))" },
  ];

  const jalurData = [
    { name: "Prestasi", jumlah: mockStudents.filter(s => s.jalur_pendaftaran === "prestasi").length },
    { name: "Reguler", jumlah: mockStudents.filter(s => s.jalur_pendaftaran === "reguler").length },
  ];

  const laporanTypes = [
    {
      title: "Rekap Pendaftaran",
      description: "Laporan lengkap seluruh pendaftar dengan status dan jalur",
      icon: Users,
      format: ["PDF", "Excel"],
    },
    {
      title: "Laporan Verifikasi",
      description: "Data hasil verifikasi dokumen pendaftar",
      icon: ClipboardCheck,
      format: ["PDF", "Excel"],
    },
    {
      title: "Rekap Prestasi",
      description: "Daftar pendaftar jalur prestasi dan sertifikat",
      icon: Award,
      format: ["PDF"],
    },
    {
      title: "Hasil Seleksi",
      description: "Laporan akhir hasil seleksi PPDB",
      icon: TrendingUp,
      format: ["PDF", "Excel"],
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-primary mx-auto flex items-center justify-center mb-4 animate-pulse">
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </div>
          <p className="text-muted-foreground">Memuat laporan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      <AdminSidebar activeNav="laporan" />

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        <header className="bg-card border-b border-border px-6 py-4 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Laporan</h1>
              <p className="text-muted-foreground text-sm">Analisis dan export data pendaftaran</p>
            </div>
            <Select value={periodeFilter} onValueChange={setPeriodeFilter}>
              <SelectTrigger className="w-40">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Periode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">TA 2024/2025</SelectItem>
                <SelectItem value="2023">TA 2023/2024</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: "Total Pendaftar", value: stats.total_pendaftar, icon: Users, color: "text-primary" },
              { label: "Lolos Prestasi", value: stats.lolos_prestasi, icon: Award, color: "text-success" },
              { label: "Jalur Tes", value: stats.jalur_tes, icon: ClipboardCheck, color: "text-warning" },
              { label: "Ditolak", value: stats.ditolak, icon: FileText, color: "text-destructive" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-muted ${stat.color}`}>
                        <stat.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{stat.value}</p>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Distribusi Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {statusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Perbandingan Jalur</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={jalurData}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                      <XAxis dataKey="name" className="text-muted-foreground" />
                      <YAxis className="text-muted-foreground" />
                      <Tooltip />
                      <Bar dataKey="jumlah" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Report Types */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Download Laporan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {laporanTypes.map((laporan, index) => (
                <motion.div
                  key={laporan.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-primary/10">
                          <laporan.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{laporan.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">
                            {laporan.description}
                          </p>
                          <div className="flex gap-2">
                            {laporan.format.includes("PDF") && (
                              <Button variant="outline" size="sm" className="gap-2">
                                <Printer className="w-4 h-4" />
                                PDF
                              </Button>
                            )}
                            {laporan.format.includes("Excel") && (
                              <Button variant="outline" size="sm" className="gap-2">
                                <FileSpreadsheet className="w-4 h-4" />
                                Excel
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Laporan;
