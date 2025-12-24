import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  GraduationCap,
  LogOut,
  Users,
  LayoutDashboard,
  ClipboardCheck,
  FileText,
  Settings,
  Search,
  Filter,
  Eye,
  Download,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { mockStudents, mockAdmin } from "@/mocks/data";
import AdminSidebar from "@/components/admin/AdminSidebar";

const DataPendaftar = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [jalurFilter, setJalurFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const itemsPerPage = 10;

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  const filteredStudents = mockStudents.filter((s) => {
    const matchSearch =
      s.nama_lengkap.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nisn.includes(searchQuery);
    const matchStatus = statusFilter === "all" || s.status === statusFilter;
    const matchJalur = jalurFilter === "all" || s.jalur_pendaftaran === jalurFilter;
    return matchSearch && matchStatus && matchJalur;
  });

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "lolos":
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-success/10 text-success">Lolos</span>;
      case "tes":
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-warning/10 text-warning">Jalur Tes</span>;
      case "verified":
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-info/10 text-info">Terverifikasi</span>;
      case "submitted":
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">Submitted</span>;
      case "ditolak":
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-destructive/10 text-destructive">Ditolak</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-muted-foreground">Draft</span>;
    }
  };

  const getJalurBadge = (jalur: string) => {
    switch (jalur) {
      case "prestasi":
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent">Prestasi</span>;
      case "reguler":
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-muted-foreground">Reguler</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-muted-foreground">-</span>;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-primary mx-auto flex items-center justify-center mb-4 animate-pulse">
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </div>
          <p className="text-muted-foreground">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      <AdminSidebar activeNav="pendaftar" />

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        <header className="bg-card border-b border-border px-6 py-4 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Data Pendaftar</h1>
              <p className="text-muted-foreground text-sm">Kelola data seluruh pendaftar</p>
            </div>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Export Data
            </Button>
          </div>
        </header>

        <div className="p-6">
          {/* Filters */}
          <div className="bg-card rounded-xl border border-border p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Cari nama atau NISN..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="verified">Terverifikasi</SelectItem>
                  <SelectItem value="lolos">Lolos</SelectItem>
                  <SelectItem value="tes">Jalur Tes</SelectItem>
                  <SelectItem value="ditolak">Ditolak</SelectItem>
                </SelectContent>
              </Select>
              <Select value={jalurFilter} onValueChange={setJalurFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter Jalur" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Jalur</SelectItem>
                  <SelectItem value="prestasi">Jalur Prestasi</SelectItem>
                  <SelectItem value="reguler">Jalur Reguler</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Table */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-12">No</TableHead>
                  <TableHead>NISN</TableHead>
                  <TableHead>Nama Lengkap</TableHead>
                  <TableHead>Asal Sekolah</TableHead>
                  <TableHead>Jalur</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Tanggal Daftar</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedStudents.map((student, index) => (
                  <TableRow key={student.id} className="hover:bg-muted/30">
                    <TableCell className="font-medium">
                      {(currentPage - 1) * itemsPerPage + index + 1}
                    </TableCell>
                    <TableCell className="font-mono text-sm">{student.nisn}</TableCell>
                    <TableCell className="font-medium">{student.nama_lengkap}</TableCell>
                    <TableCell className="text-muted-foreground">{student.asal_sekolah}</TableCell>
                    <TableCell>{getJalurBadge(student.jalur_pendaftaran)}</TableCell>
                    <TableCell>{getStatusBadge(student.status)}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(student.tanggal_daftar).toLocaleDateString("id-ID")}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedStudent(student)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Pagination */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Menampilkan {paginatedStudents.length} dari {filteredStudents.length} data
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <span className="text-sm">
                  {currentPage} / {totalPages || 1}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages || totalPages === 0}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Detail Dialog */}
      <Dialog open={!!selectedStudent} onOpenChange={() => setSelectedStudent(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detail Pendaftar</DialogTitle>
          </DialogHeader>
          {selectedStudent && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Nama Lengkap</p>
                  <p className="font-medium">{selectedStudent.nama_lengkap}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">NISN</p>
                  <p className="font-medium font-mono">{selectedStudent.nisn}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Asal Sekolah</p>
                  <p className="font-medium">{selectedStudent.asal_sekolah}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Jalur Pendaftaran</p>
                  {getJalurBadge(selectedStudent.jalur_pendaftaran)}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  {getStatusBadge(selectedStudent.status)}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tanggal Daftar</p>
                  <p className="font-medium">
                    {new Date(selectedStudent.tanggal_daftar).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DataPendaftar;
