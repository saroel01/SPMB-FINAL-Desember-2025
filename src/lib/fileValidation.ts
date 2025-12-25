// File validation utilities

export interface FileValidationResult {
  valid: boolean;
  error?: string;
  warning?: string;
}

export const MAX_FILE_SIZE_MB = 2; // 2MB max per file
export const MAX_TOTAL_SIZE_MB = 10; // 10MB total localStorage budget
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const ALLOWED_DOC_TYPES = ["application/pdf", ...ALLOWED_IMAGE_TYPES];

export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export const validateImageFile = (file: File): FileValidationResult => {
  // Check file type
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: `Format file tidak didukung. Gunakan JPG, PNG, atau WebP.`,
    };
  }

  // Check file size
  const maxBytes = MAX_FILE_SIZE_MB * 1024 * 1024;
  if (file.size > maxBytes) {
    return {
      valid: false,
      error: `Ukuran file terlalu besar (${formatFileSize(file.size)}). Maksimal ${MAX_FILE_SIZE_MB}MB.`,
    };
  }

  // Warn if file is large (>1MB)
  if (file.size > 1 * 1024 * 1024) {
    return {
      valid: true,
      warning: `File cukup besar (${formatFileSize(file.size)}). Disarankan menggunakan file yang lebih kecil.`,
    };
  }

  return { valid: true };
};

export const validateDocumentFile = (file: File): FileValidationResult => {
  // Check file type
  if (!ALLOWED_DOC_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: `Format file tidak didukung. Gunakan PDF, JPG, PNG, atau WebP.`,
    };
  }

  // Check file size
  const maxBytes = MAX_FILE_SIZE_MB * 1024 * 1024;
  if (file.size > maxBytes) {
    return {
      valid: false,
      error: `Ukuran file terlalu besar (${formatFileSize(file.size)}). Maksimal ${MAX_FILE_SIZE_MB}MB.`,
    };
  }

  return { valid: true };
};

export const getEstimatedLocalStorageUsage = (): { used: number; available: number; percentage: number } => {
  let used = 0;
  
  try {
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        used += localStorage[key].length * 2; // UTF-16 = 2 bytes per char
      }
    }
  } catch {
    used = 0;
  }

  const estimatedTotal = 5 * 1024 * 1024; // ~5MB typical localStorage limit
  const available = Math.max(0, estimatedTotal - used);
  const percentage = (used / estimatedTotal) * 100;

  return { used, available, percentage };
};

export const checkStorageCapacity = (additionalBytes: number): FileValidationResult => {
  const storage = getEstimatedLocalStorageUsage();
  
  if (storage.percentage > 90) {
    return {
      valid: false,
      error: "Penyimpanan lokal hampir penuh. Tidak dapat menyimpan file tambahan.",
    };
  }

  if (additionalBytes > storage.available * 0.8) {
    return {
      valid: false,
      error: "File terlalu besar untuk penyimpanan yang tersedia.",
    };
  }

  if (storage.percentage > 70) {
    return {
      valid: true,
      warning: `Penyimpanan lokal sudah ${storage.percentage.toFixed(0)}% terpakai.`,
    };
  }

  return { valid: true };
};

// Compress image before storing
export const compressImage = (
  file: File,
  maxWidth: number = 800,
  quality: number = 0.7
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        // Scale down if larger than maxWidth
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas context not available"));
          return;
        }
        
        ctx.drawImage(img, 0, 0, width, height);
        
        // Output as JPEG for better compression
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(dataUrl);
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};
