import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  ArrowRight,
  User,
  Users,
  BookOpen,
  Upload,
  CheckCircle,
  Camera,
  LogOut,
  Save,
  Clock,
  Award,
  Plus,
  Trash2,
  Eye,
  FileText,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useRegistrationStore, Prestasi, NilaiSemester } from "@/store/registrationStore";
import { useAllRegistrationsStore } from "@/store/allRegistrationsStore";
import { 
  validateImageFile, 
  validateDocumentFile, 
  compressImage, 
  formatFileSize,
  getEstimatedLocalStorageUsage 
} from "@/lib/fileValidation";

type StepStatus = "pending" | "active" | "completed";

interface Step {
  id: number;
  title: string;
  icon: React.ElementType;
  status: StepStatus;
}

const Pendaftaran = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { 
    auth, 
    registration, 
    updateRegistration, 
    setCurrentStep, 
    submitRegistration, 
    logout,
    addPrestasi,
    updatePrestasi,
    removePrestasi,
    updateNilaiSemester,
    getRataRata
  } = useRegistrationStore();
  
  const { addRegistration } = useAllRegistrationsStore();

  const [fotoPreview, setFotoPreview] = useState<string | null>(registration.foto_url);
  const [isUploading, setIsUploading] = useState(false);
  const [newPrestasi, setNewPrestasi] = useState<Partial<Prestasi>>({
    nama_prestasi: "",
    tingkat: "kabupaten",
    tahun: new Date().getFullYear().toString(),
    sertifikat_url: null,
  });

  // Check if form should be read-only (already submitted)
  const isReadOnly = registration.status !== "draft";

  // Redirect if not logged in
  useEffect(() => {
    if (!auth.isLoggedIn || auth.userType !== "siswa") {
      navigate("/login");
    }
  }, [auth, navigate]);

  const currentStep = registration.currentStep;

  const steps: Step[] = [
    { id: 1, title: "Data Diri", icon: User, status: currentStep === 1 ? "active" : currentStep > 1 ? "completed" : "pending" },
    { id: 2, title: "Data Orang Tua", icon: Users, status: currentStep === 2 ? "active" : currentStep > 2 ? "completed" : "pending" },
    { id: 3, title: "Nilai Rapor", icon: BookOpen, status: currentStep === 3 ? "active" : currentStep > 3 ? "completed" : "pending" },
    { id: 4, title: "Prestasi & Dokumen", icon: Award, status: currentStep === 4 ? "active" : currentStep > 4 ? "completed" : "pending" },
    { id: 5, title: "Review", icon: CheckCircle, status: currentStep === 5 ? "active" : "pending" },
  ];

  const handleInputChange = (field: string, value: string | boolean) => {
    if (isReadOnly) return;
    updateRegistration({ [field]: value });
  };

  const handleFotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isReadOnly) return;
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file
    const validation = validateImageFile(file);
    if (!validation.valid) {
      toast({ title: "Error", description: validation.error, variant: "destructive" });
      return;
    }
    if (validation.warning) {
      toast({ title: "Peringatan", description: validation.warning });
    }

    setIsUploading(true);
    try {
      // Compress image before storing
      const compressedImage = await compressImage(file, 600, 0.8);
      setFotoPreview(compressedImage);
      updateRegistration({ foto_url: compressedImage });
      toast({ title: "Berhasil", description: `Foto berhasil diupload (${formatFileSize(compressedImage.length)})` });
    } catch (error) {
      toast({ title: "Error", description: "Gagal memproses foto", variant: "destructive" });
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddPrestasi = () => {
    if (!newPrestasi.nama_prestasi?.trim()) {
      toast({ title: "Error", description: "Nama prestasi wajib diisi", variant: "destructive" });
      return;
    }
    
    const prestasi: Prestasi = {
      id: Date.now().toString(),
      nama_prestasi: newPrestasi.nama_prestasi || "",
      tingkat: newPrestasi.tingkat as Prestasi["tingkat"] || "kabupaten",
      tahun: newPrestasi.tahun || new Date().getFullYear().toString(),
      sertifikat_url: newPrestasi.sertifikat_url || null,
    };
    
    addPrestasi(prestasi);
    setNewPrestasi({
      nama_prestasi: "",
      tingkat: "kabupaten",
      tahun: new Date().getFullYear().toString(),
      sertifikat_url: null,
    });
    toast({ title: "Berhasil", description: "Prestasi berhasil ditambahkan" });
  };

  const handleSertifikatChange = async (e: React.ChangeEvent<HTMLInputElement>, prestasiId?: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file
    const validation = validateDocumentFile(file);
    if (!validation.valid) {
      toast({ title: "Error", description: validation.error, variant: "destructive" });
      return;
    }

    setIsUploading(true);
    try {
      // If it's an image, compress it
      let result: string;
      if (file.type.startsWith("image/")) {
        result = await compressImage(file, 800, 0.7);
      } else {
        // For PDFs, read as is (with size check already done)
        result = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      }

      if (prestasiId) {
        updatePrestasi(prestasiId, { sertifikat_url: result });
      } else {
        setNewPrestasi(prev => ({ ...prev, sertifikat_url: result }));
      }
      toast({ title: "Berhasil", description: "Sertifikat berhasil diupload" });
    } catch (error) {
      toast({ title: "Error", description: "Gagal memproses file", variant: "destructive" });
    } finally {
      setIsUploading(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
      if (!isReadOnly) {
        toast({ title: "Data Tersimpan", description: "Progress Anda telah disimpan otomatis." });
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSaveDraft = () => {
    if (isReadOnly) return;
    toast({ title: "Draft Tersimpan", description: "Data Anda telah disimpan. Anda bisa melanjutkan kapan saja." });
  };

  const handleSubmit = () => {
    if (isReadOnly) return;
    
    // Submit to local store
    submitRegistration();
    
    // Also add to centralized store for admin access
    const updatedRegistration = { ...registration, status: "submitted" as const };
    const entry = addRegistration(updatedRegistration);
    
    toast({
      title: "Pendaftaran Berhasil!",
      description: `Nomor Pendaftaran: ${entry.noPendaftaran}. Silakan cek status pendaftaran secara berkala.`,
    });
    navigate("/siswa/dashboard");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getTingkatLabel = (tingkat: string) => {
    const labels: Record<string, string> = {
      sekolah: "Sekolah",
      kecamatan: "Kecamatan",
      kabupaten: "Kabupaten/Kota",
      provinsi: "Provinsi",
      nasional: "Nasional",
      internasional: "Internasional",
    };
    return labels[tingkat] || tingkat;
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">Data Diri Calon Siswa</h2>
              <p className="text-muted-foreground mt-2">
                {isReadOnly ? "Data pendaftaran Anda (hanya baca)" : "Lengkapi informasi pribadi sesuai dokumen resmi"}
              </p>
              {isReadOnly && (
                <div className="inline-flex items-center gap-2 px-4 py-2 mt-4 rounded-full bg-info/10 text-info text-sm">
                  <Eye className="w-4 h-4" />
                  Mode Lihat - Data tidak dapat diubah
                </div>
              )}
            </div>

            {/* Foto Upload */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-32 h-40 rounded-2xl bg-secondary border-2 border-dashed border-border overflow-hidden flex items-center justify-center">
                  {fotoPreview ? (
                    <img src={fotoPreview} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center p-4">
                      <Camera className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                      <span className="text-xs text-muted-foreground">Pas Foto 3x4</span>
                    </div>
                  )}
                </div>
                {!isReadOnly && (
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFotoChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label>NISN *</Label>
                <Input value={registration.nisn} disabled className="h-12 bg-secondary" />
              </div>
              <div className="space-y-2">
                <Label>Nama Lengkap *</Label>
                <Input
                  placeholder="Sesuai Ijazah/Akta"
                  value={registration.nama_lengkap}
                  onChange={(e) => handleInputChange("nama_lengkap", e.target.value)}
                  className="h-12"
                  disabled={isReadOnly}
                />
              </div>
              <div className="space-y-2">
                <Label>Tempat Lahir *</Label>
                <Input
                  placeholder="Kota kelahiran"
                  value={registration.tempat_lahir}
                  onChange={(e) => handleInputChange("tempat_lahir", e.target.value)}
                  className="h-12"
                  disabled={isReadOnly}
                />
              </div>
              <div className="space-y-2">
                <Label>Tanggal Lahir *</Label>
                <Input
                  type="date"
                  value={registration.tanggal_lahir}
                  onChange={(e) => handleInputChange("tanggal_lahir", e.target.value)}
                  className="h-12"
                  disabled={isReadOnly}
                />
              </div>
              <div className="space-y-2">
                <Label>Jenis Kelamin *</Label>
                <Select 
                  value={registration.jenis_kelamin} 
                  onValueChange={(v) => handleInputChange("jenis_kelamin", v)}
                  disabled={isReadOnly}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Pilih jenis kelamin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="L">Laki-laki</SelectItem>
                    <SelectItem value="P">Perempuan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Agama *</Label>
                <Select 
                  value={registration.agama} 
                  onValueChange={(v) => handleInputChange("agama", v)}
                  disabled={isReadOnly}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Pilih agama" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Islam">Islam</SelectItem>
                    <SelectItem value="Kristen">Kristen</SelectItem>
                    <SelectItem value="Katolik">Katolik</SelectItem>
                    <SelectItem value="Hindu">Hindu</SelectItem>
                    <SelectItem value="Buddha">Buddha</SelectItem>
                    <SelectItem value="Konghucu">Konghucu</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>No. HP *</Label>
                <Input
                  placeholder="+62..."
                  value={registration.no_hp}
                  onChange={(e) => handleInputChange("no_hp", e.target.value)}
                  className="h-12"
                  disabled={isReadOnly}
                />
              </div>
              <div className="space-y-2">
                <Label>Email *</Label>
                <Input
                  type="email"
                  value={registration.email}
                  disabled
                  className="h-12 bg-secondary"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Asal Sekolah *</Label>
                <Input
                  placeholder="Nama SMP/MTs"
                  value={registration.asal_sekolah}
                  onChange={(e) => handleInputChange("asal_sekolah", e.target.value)}
                  className="h-12"
                  disabled={isReadOnly}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Alamat Lengkap *</Label>
              <Textarea
                placeholder="Alamat lengkap sesuai KK"
                value={registration.alamat}
                onChange={(e) => handleInputChange("alamat", e.target.value)}
                rows={3}
                disabled={isReadOnly}
              />
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">Data Orang Tua / Wali</h2>
              <p className="text-muted-foreground mt-2">Informasi orang tua atau wali calon siswa</p>
            </div>

            <div className="bg-primary/5 rounded-2xl p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-4">Data Ayah</h3>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label>Nama Ayah *</Label>
                  <Input
                    placeholder="Nama lengkap ayah"
                    value={registration.nama_ayah}
                    onChange={(e) => handleInputChange("nama_ayah", e.target.value)}
                    className="h-12"
                    disabled={isReadOnly}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Pekerjaan *</Label>
                  <Input
                    placeholder="Pekerjaan ayah"
                    value={registration.pekerjaan_ayah}
                    onChange={(e) => handleInputChange("pekerjaan_ayah", e.target.value)}
                    className="h-12"
                    disabled={isReadOnly}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>No. HP Ayah *</Label>
                  <Input
                    placeholder="+62..."
                    value={registration.no_hp_ayah}
                    onChange={(e) => handleInputChange("no_hp_ayah", e.target.value)}
                    className="h-12"
                    disabled={isReadOnly}
                  />
                </div>
              </div>
            </div>

            <div className="bg-accent/10 rounded-2xl p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-4">Data Ibu</h3>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label>Nama Ibu *</Label>
                  <Input
                    placeholder="Nama lengkap ibu"
                    value={registration.nama_ibu}
                    onChange={(e) => handleInputChange("nama_ibu", e.target.value)}
                    className="h-12"
                    disabled={isReadOnly}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Pekerjaan *</Label>
                  <Input
                    placeholder="Pekerjaan ibu"
                    value={registration.pekerjaan_ibu}
                    onChange={(e) => handleInputChange("pekerjaan_ibu", e.target.value)}
                    className="h-12"
                    disabled={isReadOnly}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>No. HP Ibu *</Label>
                  <Input
                    placeholder="+62..."
                    value={registration.no_hp_ibu}
                    onChange={(e) => handleInputChange("no_hp_ibu", e.target.value)}
                    className="h-12"
                    disabled={isReadOnly}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Alamat Orang Tua *</Label>
              <Textarea
                placeholder="Alamat lengkap orang tua"
                value={registration.alamat_ortu}
                onChange={(e) => handleInputChange("alamat_ortu", e.target.value)}
                rows={3}
                disabled={isReadOnly}
              />
            </div>
          </motion.div>
        );

      case 3:
        const rataRata = getRataRata();
        const mapelLabels: Record<string, string> = {
          mtk: "Matematika",
          ipa: "IPA",
          ips: "IPS",
          bind: "Bahasa Indonesia",
          bing: "Bahasa Inggris",
        };
        
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">Nilai Rapor</h2>
              <p className="text-muted-foreground mt-2">Masukkan nilai rapor semester 3, 4, dan 5</p>
            </div>

            {/* Semester 3, 4, 5 */}
            {([3, 4, 5] as const).map((semester) => {
              const nilaiKey = `nilai_semester_${semester}` as keyof typeof registration;
              const nilaiData = registration[nilaiKey] as NilaiSemester;
              
              return (
                <div key={semester} className="bg-secondary/30 rounded-2xl p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    Semester {semester}
                  </h3>
                  <div className="grid grid-cols-5 gap-3">
                    {(["mtk", "ipa", "ips", "bind", "bing"] as const).map((mapel) => (
                      <div key={mapel} className="space-y-1">
                        <Label className="text-xs">{mapelLabels[mapel]}</Label>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          placeholder="0-100"
                          value={nilaiData[mapel]}
                          onChange={(e) => updateNilaiSemester(semester, { [mapel]: e.target.value })}
                          className="h-10 text-center font-medium"
                          disabled={isReadOnly}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Rata-rata otomatis */}
            <div className="bg-primary rounded-2xl p-6 mt-8">
              <div className="text-center mb-4">
                <p className="text-primary-foreground/70 mb-1">Rata-rata Keseluruhan</p>
                <p className="text-4xl font-bold text-primary-foreground">
                  {rataRata.total > 0 ? rataRata.total.toFixed(2) : "-"}
                </p>
              </div>
              
              {rataRata.total > 0 && (
                <div className="grid grid-cols-5 gap-2 mt-4">
                  {(["mtk", "ipa", "ips", "bind", "bing"] as const).map((mapel) => (
                    <div key={mapel} className="text-center bg-primary-foreground/10 rounded-lg p-2">
                      <p className="text-xs text-primary-foreground/70">{mapelLabels[mapel]}</p>
                      <p className="font-bold text-primary-foreground">
                        {rataRata.perMapel[mapel] > 0 ? rataRata.perMapel[mapel].toFixed(1) : "-"}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">Prestasi & Dokumen</h2>
              <p className="text-muted-foreground mt-2">Masukkan prestasi dan unggah dokumen pendukung</p>
            </div>

            {/* Prestasi Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg text-foreground flex items-center gap-2">
                  <Award className="w-5 h-5 text-accent" />
                  Data Prestasi
                </h3>
                <span className="text-sm text-muted-foreground">
                  {(registration.prestasi || []).length}/3 prestasi
                </span>
              </div>

              <p className="text-sm text-muted-foreground bg-info/10 border border-info/20 rounded-xl p-3">
                Masukkan maksimal 3 prestasi. Isi data prestasi terlebih dahulu, kemudian upload sertifikat/bukti.
              </p>

              {/* Existing Prestasi List */}
              {(registration.prestasi || []).length > 0 && (
                <div className="space-y-3">
                  {(registration.prestasi || []).map((p) => (
                    <div
                      key={p.id}
                      className="bg-accent/5 border border-accent/20 rounded-xl p-4"
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{p.nama_prestasi}</p>
                          <p className="text-sm text-muted-foreground">
                            {getTingkatLabel(p.tingkat)} • {p.tahun}
                          </p>
                        </div>
                        {!isReadOnly && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removePrestasi(p.id)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                      
                      {/* Upload sertifikat untuk prestasi yang sudah ditambahkan */}
                      <div className="border-t border-accent/20 pt-3">
                        {p.sertifikat_url ? (
                          <div className="flex items-center gap-2 text-sm text-accent">
                            <CheckCircle className="w-4 h-4" />
                            <span>Sertifikat sudah diupload</span>
                          </div>
                        ) : !isReadOnly ? (
                          <div className="flex items-center gap-3">
                            <Label className="text-sm text-muted-foreground">Upload Sertifikat:</Label>
                            <Input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png"
                              onChange={(e) => handleSertifikatChange(e, p.id)}
                              className="h-9 flex-1 text-sm"
                            />
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">Sertifikat belum diupload</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add New Prestasi Form - hanya tampil jika belum 3 prestasi */}
              {!isReadOnly && (registration.prestasi || []).length < 3 && (
                <div className="bg-secondary/50 rounded-2xl p-6 space-y-4">
                  <h4 className="font-medium text-foreground flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Tambah Prestasi Baru
                  </h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="space-y-2 md:col-span-3">
                      <Label>Nama Prestasi *</Label>
                      <Input
                        placeholder="Contoh: Juara 1 Lomba Matematika Tingkat Kabupaten"
                        value={newPrestasi.nama_prestasi}
                        onChange={(e) => setNewPrestasi(prev => ({ ...prev, nama_prestasi: e.target.value }))}
                        className="h-12"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Tingkat *</Label>
                      <Select
                        value={newPrestasi.tingkat}
                        onValueChange={(v) => setNewPrestasi(prev => ({ ...prev, tingkat: v as Prestasi["tingkat"] }))}
                      >
                        <SelectTrigger className="h-12">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sekolah">Sekolah</SelectItem>
                          <SelectItem value="kecamatan">Kecamatan</SelectItem>
                          <SelectItem value="kabupaten">Kabupaten/Kota</SelectItem>
                          <SelectItem value="provinsi">Provinsi</SelectItem>
                          <SelectItem value="nasional">Nasional</SelectItem>
                          <SelectItem value="internasional">Internasional</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Tahun *</Label>
                      <Input
                        type="number"
                        min="2015"
                        max={new Date().getFullYear()}
                        placeholder="2024"
                        value={newPrestasi.tahun}
                        onChange={(e) => setNewPrestasi(prev => ({ ...prev, tahun: e.target.value }))}
                        className="h-12"
                      />
                    </div>
                    <div className="flex items-end">
                      <Button
                        onClick={handleAddPrestasi}
                        className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2 h-12 w-full"
                      >
                        <Plus className="w-4 h-4" /> Tambah
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    * Setelah menambahkan prestasi, Anda dapat mengupload sertifikat/bukti di atas.
                  </p>
                </div>
              )}

              {!isReadOnly && (registration.prestasi || []).length >= 3 && (
                <div className="bg-warning/10 border border-warning/30 rounded-xl p-4 text-center">
                  <p className="text-sm text-warning-foreground">
                    Anda sudah mencapai batas maksimal 3 prestasi.
                  </p>
                </div>
              )}
            </div>

            {/* Dokumen Section */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg text-foreground flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Upload Dokumen Pendukung
              </h3>
              
              <p className="text-sm text-muted-foreground bg-info/10 border border-info/20 rounded-xl p-3">
                Semua dokumen bersifat opsional. Upload dokumen yang tersedia untuk memperkuat pendaftaran Anda.
              </p>
              
              <div className="grid md:grid-cols-3 gap-5">
                {[
                  { id: "dokumen_ijazah", label: "Ijazah / SKL" },
                  { id: "dokumen_akta", label: "Akta Kelahiran" },
                  { id: "dokumen_kk", label: "Kartu Keluarga" },
                ].map((doc) => {
                  const docValue = registration[doc.id as keyof typeof registration];
                  const isUploaded = typeof docValue === "string" && docValue !== null && docValue.length > 0;
                  
                  const handleDocUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
                    const file = e.target.files?.[0];
                    if (!file) return;

                    // Validate file
                    const validation = validateDocumentFile(file);
                    if (!validation.valid) {
                      toast({ title: "Error", description: validation.error, variant: "destructive" });
                      return;
                    }

                    try {
                      let result: string;
                      if (file.type.startsWith("image/")) {
                        result = await compressImage(file, 800, 0.7);
                      } else {
                        result = await new Promise((resolve, reject) => {
                          const reader = new FileReader();
                          reader.onloadend = () => resolve(reader.result as string);
                          reader.onerror = reject;
                          reader.readAsDataURL(file);
                        });
                      }
                      handleInputChange(doc.id, result);
                      toast({ title: "Berhasil", description: `${doc.label} berhasil diupload` });
                    } catch (error) {
                      toast({ title: "Error", description: "Gagal memproses file", variant: "destructive" });
                    }
                  };
                  
                  return (
                    <div
                      key={doc.id}
                      className={`border-2 border-dashed rounded-2xl p-6 transition-colors ${
                        isUploaded ? "border-accent bg-accent/5" : "border-border hover:border-primary/50"
                      } ${isReadOnly ? "" : "cursor-pointer group"}`}
                    >
                      {!isReadOnly && (
                        <input
                          type="file"
                          id={doc.id}
                          className="hidden"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={handleDocUpload}
                        />
                      )}
                      <label htmlFor={isReadOnly ? undefined : doc.id} className={`block text-center ${isReadOnly ? "" : "cursor-pointer"}`}>
                        <div
                          className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-4 transition-colors ${
                            isUploaded ? "bg-accent" : "bg-secondary group-hover:bg-primary/10"
                          }`}
                        >
                          {isUploaded ? (
                            <CheckCircle className="w-6 h-6 text-accent-foreground" />
                          ) : (
                            <Upload className="w-6 h-6 text-muted-foreground group-hover:text-primary" />
                          )}
                        </div>
                        <p className="font-medium text-foreground mb-1">
                          {doc.label}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {isUploaded ? "Berhasil diupload" : "Opsional"}
                        </p>
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        );

      case 5:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <div className="w-20 h-20 rounded-full bg-accent/10 mx-auto flex items-center justify-center mb-4">
                <CheckCircle className="w-10 h-10 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Review Data</h2>
              <p className="text-muted-foreground mt-2">
                {isReadOnly ? "Data pendaftaran Anda" : "Pastikan semua data sudah benar sebelum mengirim"}
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" /> Data Diri
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div><span className="text-muted-foreground">NISN:</span> <span className="font-medium">{registration.nisn || "-"}</span></div>
                  <div><span className="text-muted-foreground">Nama:</span> <span className="font-medium">{registration.nama_lengkap || "-"}</span></div>
                  <div><span className="text-muted-foreground">TTL:</span> <span className="font-medium">{registration.tempat_lahir}, {registration.tanggal_lahir || "-"}</span></div>
                  <div><span className="text-muted-foreground">Jenis Kelamin:</span> <span className="font-medium">{registration.jenis_kelamin === "L" ? "Laki-laki" : registration.jenis_kelamin === "P" ? "Perempuan" : "-"}</span></div>
                  <div><span className="text-muted-foreground">Asal Sekolah:</span> <span className="font-medium">{registration.asal_sekolah || "-"}</span></div>
                  <div><span className="text-muted-foreground">No. HP:</span> <span className="font-medium">{registration.no_hp || "-"}</span></div>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" /> Data Orang Tua
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div><span className="text-muted-foreground">Nama Ayah:</span> <span className="font-medium">{registration.nama_ayah || "-"}</span></div>
                  <div><span className="text-muted-foreground">Nama Ibu:</span> <span className="font-medium">{registration.nama_ibu || "-"}</span></div>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" /> Nilai Rapor (Rata-rata Semester 3-5)
                </h3>
                <div className="grid grid-cols-5 gap-4 text-center">
                  {(() => {
                    const avg = getRataRata();
                    return [
                      { label: "MTK", value: avg.perMapel.mtk },
                      { label: "IPA", value: avg.perMapel.ipa },
                      { label: "IPS", value: avg.perMapel.ips },
                      { label: "B.Indo", value: avg.perMapel.bind },
                      { label: "B.Ing", value: avg.perMapel.bing },
                    ].map((item) => (
                      <div key={item.label} className="p-3 bg-secondary rounded-xl">
                        <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                        <p className="font-bold text-foreground">{item.value > 0 ? item.value.toFixed(1) : "-"}</p>
                      </div>
                    ));
                  })()}
                </div>
                <div className="mt-4 text-center">
                  <span className="text-muted-foreground">Total Rata-rata: </span>
                  <span className="font-bold text-accent">{getRataRata().total > 0 ? getRataRata().total.toFixed(2) : "-"}</span>
                </div>
              </div>

              {(registration.prestasi || []).length > 0 && (
                <div className="bg-card rounded-2xl border border-border p-6">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-accent" /> Prestasi ({(registration.prestasi || []).length})
                  </h3>
                  <div className="space-y-2">
                    {(registration.prestasi || []).map((p) => (
                      <div key={p.id} className="flex items-center justify-between text-sm py-2 border-b border-border last:border-0">
                        <span className="font-medium">{p.nama_prestasi}</span>
                        <span className="text-muted-foreground">{getTingkatLabel(p.tingkat)} • {p.tahun}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  if (!auth.isLoggedIn) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg text-foreground">SPMB</span>
            </Link>

            <div className="flex items-center gap-4">
              {registration.lastSavedAt && (
                <span className="text-xs text-muted-foreground hidden sm:flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Tersimpan: {new Date(registration.lastSavedAt).toLocaleTimeString("id-ID")}
                </span>
              )}
              {!isReadOnly && (
                <Button variant="ghost" size="sm" onClick={handleSaveDraft} className="gap-2">
                  <Save className="w-4 h-4" /> Simpan Draft
                </Button>
              )}
              {isReadOnly && (
                <Link to="/siswa/dashboard">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <ArrowLeft className="w-4 h-4" /> Kembali ke Dashboard
                  </Button>
                </Link>
              )}
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
                <LogOut className="w-4 h-4" /> Keluar
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Status Banner for Read-Only */}
        {isReadOnly && (
          <div className="mb-6 bg-info/10 border border-info/30 rounded-2xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-info/20 flex items-center justify-center">
              <Eye className="w-5 h-5 text-info" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Mode Lihat Data</h3>
              <p className="text-sm text-muted-foreground">
                Pendaftaran Anda sudah dikirim. Data tidak dapat diubah lagi.
              </p>
            </div>
          </div>
        )}

        {/* Stepper */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => setCurrentStep(step.id)}
                    className={`stepper-circle ${
                      step.status === "active"
                        ? "stepper-circle-active"
                        : step.status === "completed"
                        ? "stepper-circle-completed cursor-pointer"
                        : "stepper-circle-pending cursor-pointer"
                    }`}
                  >
                    {step.status === "completed" ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </button>
                  <span
                    className={`text-xs mt-2 font-medium hidden sm:block ${
                      step.status === "active" ? "text-accent" : "text-muted-foreground"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-12 sm:w-24 h-1 mx-2 rounded-full ${
                      step.status === "completed" ? "bg-accent" : "bg-border"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-card rounded-3xl border border-border p-6 sm:p-10 shadow-lg">
            <AnimatePresence mode="wait">{renderStepContent()}</AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-border">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Sebelumnya
              </Button>

              {currentStep < 5 ? (
                <Button onClick={nextStep} className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                  Selanjutnya <ArrowRight className="w-4 h-4" />
                </Button>
              ) : !isReadOnly ? (
                <Button onClick={handleSubmit} className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
                  <CheckCircle className="w-4 h-4" /> Kirim Pendaftaran
                </Button>
              ) : (
                <Link to="/siswa/dashboard">
                  <Button className="bg-primary hover:bg-primary/90 gap-2">
                    Kembali ke Dashboard <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pendaftaran;
