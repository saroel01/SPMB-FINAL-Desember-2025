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
import { useRegistrationStore } from "@/store/registrationStore";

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
  const { auth, registration, updateRegistration, setCurrentStep, submitRegistration, logout } = useRegistrationStore();

  const [fotoPreview, setFotoPreview] = useState<string | null>(registration.foto_url);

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
    { id: 4, title: "Upload Dokumen", icon: Upload, status: currentStep === 4 ? "active" : currentStep > 4 ? "completed" : "pending" },
    { id: 5, title: "Review", icon: CheckCircle, status: currentStep === 5 ? "active" : "pending" },
  ];

  const handleInputChange = (field: string, value: string | boolean) => {
    updateRegistration({ [field]: value });
  };

  const handleFotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setFotoPreview(result);
        updateRegistration({ foto_url: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
      toast({ title: "Data Tersimpan", description: "Progress Anda telah disimpan otomatis." });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSaveDraft = () => {
    toast({ title: "Draft Tersimpan", description: "Data Anda telah disimpan. Anda bisa melanjutkan kapan saja." });
  };

  const handleSubmit = () => {
    submitRegistration();
    toast({
      title: "Pendaftaran Berhasil!",
      description: "Data Anda telah dikirim. Silakan cek status pendaftaran secara berkala.",
    });
    navigate("/siswa/dashboard");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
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
              <p className="text-muted-foreground mt-2">Lengkapi informasi pribadi sesuai dokumen resmi</p>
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
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFotoChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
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
                />
              </div>
              <div className="space-y-2">
                <Label>Tempat Lahir *</Label>
                <Input
                  placeholder="Kota kelahiran"
                  value={registration.tempat_lahir}
                  onChange={(e) => handleInputChange("tempat_lahir", e.target.value)}
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label>Tanggal Lahir *</Label>
                <Input
                  type="date"
                  value={registration.tanggal_lahir}
                  onChange={(e) => handleInputChange("tanggal_lahir", e.target.value)}
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label>Jenis Kelamin *</Label>
                <Select value={registration.jenis_kelamin} onValueChange={(v) => handleInputChange("jenis_kelamin", v)}>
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
                <Select value={registration.agama} onValueChange={(v) => handleInputChange("agama", v)}>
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
                  />
                </div>
                <div className="space-y-2">
                  <Label>Pekerjaan *</Label>
                  <Input
                    placeholder="Pekerjaan ayah"
                    value={registration.pekerjaan_ayah}
                    onChange={(e) => handleInputChange("pekerjaan_ayah", e.target.value)}
                    className="h-12"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>No. HP Ayah *</Label>
                  <Input
                    placeholder="+62..."
                    value={registration.no_hp_ayah}
                    onChange={(e) => handleInputChange("no_hp_ayah", e.target.value)}
                    className="h-12"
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
                  />
                </div>
                <div className="space-y-2">
                  <Label>Pekerjaan *</Label>
                  <Input
                    placeholder="Pekerjaan ibu"
                    value={registration.pekerjaan_ibu}
                    onChange={(e) => handleInputChange("pekerjaan_ibu", e.target.value)}
                    className="h-12"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>No. HP Ibu *</Label>
                  <Input
                    placeholder="+62..."
                    value={registration.no_hp_ibu}
                    onChange={(e) => handleInputChange("no_hp_ibu", e.target.value)}
                    className="h-12"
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
              />
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">Nilai Rapor</h2>
              <p className="text-muted-foreground mt-2">Masukkan rata-rata nilai rapor semester 1-5</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { key: "nilai_mtk", label: "Matematika" },
                { key: "nilai_ipa", label: "IPA" },
                { key: "nilai_ips", label: "IPS" },
                { key: "nilai_bind", label: "Bahasa Indonesia" },
                { key: "nilai_bing", label: "Bahasa Inggris" },
              ].map((field) => (
                <div key={field.key} className="space-y-2">
                  <Label>{field.label} *</Label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="0-100"
                    value={registration[field.key as keyof typeof registration] as string}
                    onChange={(e) => handleInputChange(field.key, e.target.value)}
                    className="h-12 text-center text-lg font-semibold"
                  />
                </div>
              ))}
            </div>

            {(registration.nilai_mtk || registration.nilai_ipa) && (
              <div className="bg-gradient-primary rounded-2xl p-6 text-center mt-8">
                <p className="text-primary-foreground/80 mb-2">Rata-rata Nilai</p>
                <p className="text-4xl font-bold text-primary-foreground">
                  {(
                    (Number(registration.nilai_mtk || 0) +
                      Number(registration.nilai_ipa || 0) +
                      Number(registration.nilai_ips || 0) +
                      Number(registration.nilai_bind || 0) +
                      Number(registration.nilai_bing || 0)) /
                    5
                  ).toFixed(1)}
                </p>
              </div>
            )}
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">Upload Dokumen</h2>
              <p className="text-muted-foreground mt-2">Unggah dokumen pendukung dalam format PDF/JPG</p>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {[
                { id: "dokumen_ijazah", label: "Ijazah / SKL", required: true },
                { id: "dokumen_akta", label: "Akta Kelahiran", required: true },
                { id: "dokumen_kk", label: "Kartu Keluarga", required: true },
                { id: "dokumen_rapor", label: "Scan Rapor", required: true },
                { id: "dokumen_sertifikat", label: "Sertifikat Prestasi", required: false },
              ].map((doc) => {
                const isUploaded = registration[doc.id as keyof typeof registration] as boolean;
                return (
                  <div
                    key={doc.id}
                    className={`border-2 border-dashed rounded-2xl p-6 transition-colors cursor-pointer group ${
                      isUploaded ? "border-success bg-success/5" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <input
                      type="file"
                      id={doc.id}
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={() => handleInputChange(doc.id, true)}
                    />
                    <label htmlFor={doc.id} className="cursor-pointer block text-center">
                      <div
                        className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-4 transition-colors ${
                          isUploaded ? "bg-success" : "bg-secondary group-hover:bg-primary/10"
                        }`}
                      >
                        {isUploaded ? (
                          <CheckCircle className="w-6 h-6 text-success-foreground" />
                        ) : (
                          <Upload className="w-6 h-6 text-muted-foreground group-hover:text-primary" />
                        )}
                      </div>
                      <p className="font-medium text-foreground mb-1">
                        {doc.label} {doc.required && <span className="text-destructive">*</span>}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {isUploaded ? "Berhasil diupload" : "Klik untuk upload"}
                      </p>
                    </label>
                  </div>
                );
              })}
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
              <div className="w-20 h-20 rounded-full bg-success/10 mx-auto flex items-center justify-center mb-4">
                <CheckCircle className="w-10 h-10 text-success" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Review Data</h2>
              <p className="text-muted-foreground mt-2">Pastikan semua data sudah benar sebelum mengirim</p>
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
                  <BookOpen className="w-5 h-5 text-primary" /> Nilai Rapor
                </h3>
                <div className="grid grid-cols-5 gap-4 text-center">
                  {[
                    { label: "MTK", value: registration.nilai_mtk },
                    { label: "IPA", value: registration.nilai_ipa },
                    { label: "IPS", value: registration.nilai_ips },
                    { label: "B.Indo", value: registration.nilai_bind },
                    { label: "B.Ing", value: registration.nilai_bing },
                  ].map((item) => (
                    <div key={item.label} className="p-3 bg-secondary rounded-xl">
                      <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                      <p className="font-bold text-foreground">{item.value || "-"}</p>
                    </div>
                  ))}
                </div>
              </div>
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
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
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
              <Button variant="ghost" size="sm" onClick={handleSaveDraft} className="gap-2">
                <Save className="w-4 h-4" /> Simpan Draft
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
                <LogOut className="w-4 h-4" /> Keluar
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Stepper */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => step.status !== "pending" && setCurrentStep(step.id)}
                    disabled={step.status === "pending"}
                    className={`stepper-circle ${
                      step.status === "active"
                        ? "stepper-circle-active"
                        : step.status === "completed"
                        ? "stepper-circle-completed cursor-pointer"
                        : "stepper-circle-pending cursor-not-allowed"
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
                      step.status === "active" ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-12 sm:w-24 h-1 mx-2 rounded-full ${
                      step.status === "completed" ? "bg-success" : "bg-border"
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
                <Button onClick={nextStep} className="bg-gradient-primary hover:opacity-90 gap-2">
                  Selanjutnya <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} className="bg-success hover:bg-success/90 gap-2">
                  <CheckCircle className="w-4 h-4" /> Kirim Pendaftaran
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pendaftaran;
