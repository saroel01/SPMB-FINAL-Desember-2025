import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Settings,
  Calendar,
  Users,
  Clock,
  Save,
  Bell,
  Shield,
  Database,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import AdminSidebar from "@/components/admin/AdminSidebar";

const Pengaturan = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [settings, setSettings] = useState({
    // Periode Pendaftaran
    tanggal_buka: "2024-06-01",
    tanggal_tutup: "2024-06-30",
    tanggal_pengumuman: "2024-07-15",
    // Kuota
    kuota_prestasi: 50,
    kuota_reguler: 150,
    kuota_afirmasi: 20,
    // Jadwal Tes
    tanggal_tes_sesi1: "2024-07-05",
    waktu_tes_sesi1: "08:00",
    tanggal_tes_sesi2: "2024-07-05",
    waktu_tes_sesi2: "13:00",
    // Notifikasi
    notif_email: true,
    notif_whatsapp: false,
    // Umum
    nama_sekolah: "SMA Negeri 1 Contoh",
    tahun_ajaran: "2024/2025",
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  const handleSave = () => {
    toast({
      title: "Pengaturan Disimpan",
      description: "Perubahan pengaturan berhasil disimpan",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-primary mx-auto flex items-center justify-center mb-4 animate-pulse">
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </div>
          <p className="text-muted-foreground">Memuat pengaturan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      <AdminSidebar activeNav="settings" />

      {/* Main Content */}
      <main className="flex-1 lg:ml-64">
        <header className="bg-card border-b border-border px-6 py-4 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Pengaturan</h1>
              <p className="text-muted-foreground text-sm">Konfigurasi sistem SPMB</p>
            </div>
            <Button onClick={handleSave} className="gap-2">
              <Save className="w-4 h-4" />
              Simpan Perubahan
            </Button>
          </div>
        </header>

        <div className="p-6">
          <Tabs defaultValue="periode" className="space-y-6">
            <TabsList className="bg-muted/50">
              <TabsTrigger value="periode" className="gap-2">
                <Calendar className="w-4 h-4" />
                Periode
              </TabsTrigger>
              <TabsTrigger value="kuota" className="gap-2">
                <Users className="w-4 h-4" />
                Kuota
              </TabsTrigger>
              <TabsTrigger value="jadwal" className="gap-2">
                <Clock className="w-4 h-4" />
                Jadwal Tes
              </TabsTrigger>
              <TabsTrigger value="notifikasi" className="gap-2">
                <Bell className="w-4 h-4" />
                Notifikasi
              </TabsTrigger>
              <TabsTrigger value="umum" className="gap-2">
                <Settings className="w-4 h-4" />
                Umum
              </TabsTrigger>
            </TabsList>

            <TabsContent value="periode">
              <Card>
                <CardHeader>
                  <CardTitle>Periode Pendaftaran</CardTitle>
                  <CardDescription>Atur jadwal buka dan tutup pendaftaran</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="tanggal_buka">Tanggal Buka Pendaftaran</Label>
                      <Input
                        id="tanggal_buka"
                        type="date"
                        value={settings.tanggal_buka}
                        onChange={(e) => setSettings({ ...settings, tanggal_buka: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tanggal_tutup">Tanggal Tutup Pendaftaran</Label>
                      <Input
                        id="tanggal_tutup"
                        type="date"
                        value={settings.tanggal_tutup}
                        onChange={(e) => setSettings({ ...settings, tanggal_tutup: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tanggal_pengumuman">Tanggal Pengumuman</Label>
                    <Input
                      id="tanggal_pengumuman"
                      type="date"
                      value={settings.tanggal_pengumuman}
                      onChange={(e) => setSettings({ ...settings, tanggal_pengumuman: e.target.value })}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="kuota">
              <Card>
                <CardHeader>
                  <CardTitle>Kuota Penerimaan</CardTitle>
                  <CardDescription>Atur jumlah kuota untuk setiap jalur pendaftaran</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="kuota_prestasi">Kuota Jalur Prestasi</Label>
                      <Input
                        id="kuota_prestasi"
                        type="number"
                        value={settings.kuota_prestasi}
                        onChange={(e) => setSettings({ ...settings, kuota_prestasi: parseInt(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="kuota_reguler">Kuota Jalur Reguler</Label>
                      <Input
                        id="kuota_reguler"
                        type="number"
                        value={settings.kuota_reguler}
                        onChange={(e) => setSettings({ ...settings, kuota_reguler: parseInt(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="kuota_afirmasi">Kuota Jalur Afirmasi</Label>
                      <Input
                        id="kuota_afirmasi"
                        type="number"
                        value={settings.kuota_afirmasi}
                        onChange={(e) => setSettings({ ...settings, kuota_afirmasi: parseInt(e.target.value) })}
                      />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Total Kuota: {settings.kuota_prestasi + settings.kuota_reguler + settings.kuota_afirmasi} siswa
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="jadwal">
              <Card>
                <CardHeader>
                  <CardTitle>Jadwal Tes Seleksi</CardTitle>
                  <CardDescription>Atur jadwal tes untuk jalur reguler (2 sesi)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-3">Sesi 1</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="tanggal_tes_sesi1">Tanggal Tes Sesi 1</Label>
                        <Input
                          id="tanggal_tes_sesi1"
                          type="date"
                          value={settings.tanggal_tes_sesi1}
                          onChange={(e) => setSettings({ ...settings, tanggal_tes_sesi1: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="waktu_tes_sesi1">Waktu Mulai Sesi 1</Label>
                        <Input
                          id="waktu_tes_sesi1"
                          type="time"
                          value={settings.waktu_tes_sesi1}
                          onChange={(e) => setSettings({ ...settings, waktu_tes_sesi1: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="font-medium mb-3">Sesi 2</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="tanggal_tes_sesi2">Tanggal Tes Sesi 2</Label>
                        <Input
                          id="tanggal_tes_sesi2"
                          type="date"
                          value={settings.tanggal_tes_sesi2}
                          onChange={(e) => setSettings({ ...settings, tanggal_tes_sesi2: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="waktu_tes_sesi2">Waktu Mulai Sesi 2</Label>
                        <Input
                          id="waktu_tes_sesi2"
                          type="time"
                          value={settings.waktu_tes_sesi2}
                          onChange={(e) => setSettings({ ...settings, waktu_tes_sesi2: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifikasi">
              <Card>
                <CardHeader>
                  <CardTitle>Pengaturan Notifikasi</CardTitle>
                  <CardDescription>Atur metode notifikasi untuk pendaftar</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Notifikasi Email</Label>
                      <p className="text-sm text-muted-foreground">Kirim notifikasi status via email</p>
                    </div>
                    <Switch
                      checked={settings.notif_email}
                      onCheckedChange={(checked) => setSettings({ ...settings, notif_email: checked })}
                    />
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Notifikasi WhatsApp</Label>
                      <p className="text-sm text-muted-foreground">Kirim notifikasi status via WhatsApp</p>
                    </div>
                    <Switch
                      checked={settings.notif_whatsapp}
                      onCheckedChange={(checked) => setSettings({ ...settings, notif_whatsapp: checked })}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="umum">
              <Card>
                <CardHeader>
                  <CardTitle>Pengaturan Umum</CardTitle>
                  <CardDescription>Informasi dasar sekolah</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="nama_sekolah">Nama Sekolah</Label>
                    <Input
                      id="nama_sekolah"
                      value={settings.nama_sekolah}
                      onChange={(e) => setSettings({ ...settings, nama_sekolah: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tahun_ajaran">Tahun Ajaran</Label>
                    <Input
                      id="tahun_ajaran"
                      value={settings.tahun_ajaran}
                      onChange={(e) => setSettings({ ...settings, tahun_ajaran: e.target.value })}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Pengaturan;
