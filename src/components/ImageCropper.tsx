import { useState, useRef, useCallback } from "react";
import ReactCrop, { Crop, PixelCrop, centerCrop, makeAspectCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Camera, RotateCw, Check, X } from "lucide-react";

interface ImageCropperProps {
  onImageCropped: (croppedImage: string) => void;
  currentImage?: string | null;
}

function centerAspectCrop(
  mediaWidth: number,
  mediaHeight: number,
  aspect: number
) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: "%",
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight
    ),
    mediaWidth,
    mediaHeight
  );
}

export function ImageCropper({ onImageCropped, currentImage }: ImageCropperProps) {
  const [imgSrc, setImgSrc] = useState<string>("");
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [isOpen, setIsOpen] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const aspect = 3 / 4; // Rasio 3:4 untuk pas foto

  const onSelectFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const reader = new FileReader();
      reader.addEventListener("load", () => {
        setImgSrc(reader.result?.toString() || "");
        setIsOpen(true);
      });
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const onImageLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      const { width, height } = e.currentTarget;
      setCrop(centerAspectCrop(width, height, aspect));
    },
    [aspect]
  );

  const getCroppedImg = useCallback(() => {
    if (!completedCrop || !imgRef.current) return;

    const image = imgRef.current;
    const canvas = document.createElement("canvas");
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    // Output size for passport photo (300x400 pixels)
    canvas.width = 300;
    canvas.height = 400;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(
      image,
      completedCrop.x * scaleX,
      completedCrop.y * scaleY,
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
      0,
      0,
      300,
      400
    );

    const croppedImageUrl = canvas.toDataURL("image/jpeg", 0.9);
    onImageCropped(croppedImageUrl);
    setIsOpen(false);
    setImgSrc("");
  }, [completedCrop, onImageCropped]);

  const handleCancel = () => {
    setIsOpen(false);
    setImgSrc("");
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <>
      <div className="relative">
        <div className="w-32 h-40 rounded-2xl bg-secondary border-2 border-dashed border-border overflow-hidden flex items-center justify-center cursor-pointer hover:border-primary/50 transition-colors group">
          {currentImage ? (
            <img
              src={currentImage}
              alt="Pas Foto"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center p-4">
              <Camera className="w-8 h-8 mx-auto text-muted-foreground mb-2 group-hover:text-primary transition-colors" />
              <span className="text-xs text-muted-foreground">Pas Foto 3x4</span>
            </div>
          )}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={onSelectFile}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
        </div>
        {currentImage && (
          <button
            onClick={() => inputRef.current?.click()}
            className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:opacity-90"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        )}
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Crop Pas Foto (3:4)</DialogTitle>
          </DialogHeader>

          <div className="flex flex-col items-center gap-4">
            {imgSrc && (
              <ReactCrop
                crop={crop}
                onChange={(_, percentCrop) => setCrop(percentCrop)}
                onComplete={(c) => setCompletedCrop(c)}
                aspect={aspect}
                className="max-h-[400px]"
              >
                <img
                  ref={imgRef}
                  alt="Crop preview"
                  src={imgSrc}
                  onLoad={onImageLoad}
                  className="max-h-[400px]"
                />
              </ReactCrop>
            )}

            <p className="text-sm text-muted-foreground text-center">
              Sesuaikan area foto dengan menarik kotak crop. Pastikan wajah terlihat jelas.
            </p>

            <div className="flex gap-3 w-full">
              <Button variant="outline" onClick={handleCancel} className="flex-1 gap-2">
                <X className="w-4 h-4" /> Batal
              </Button>
              <Button onClick={getCroppedImg} className="flex-1 gap-2 bg-gradient-primary">
                <Check className="w-4 h-4" /> Gunakan Foto
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
