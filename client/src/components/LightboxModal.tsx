import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LightboxModalProps {
  images: { src: string; alt: string }[];
  currentIndex: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export default function LightboxModal({
  images,
  currentIndex,
  onClose,
  onPrevious,
  onNext,
}: LightboxModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrevious();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onPrevious, onNext]);

  const currentImage = images[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center"
      onClick={onClose}
      data-testid="lightbox-modal"
    >
      <Button
        size="icon"
        variant="ghost"
        className="absolute top-4 right-4 z-50"
        onClick={onClose}
        data-testid="button-close-lightbox"
      >
        <X className="h-6 w-6" />
      </Button>

      <Button
        size="icon"
        variant="ghost"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-50"
        onClick={(e) => {
          e.stopPropagation();
          onPrevious();
        }}
        data-testid="button-previous"
      >
        <ChevronLeft className="h-8 w-8" />
      </Button>

      <Button
        size="icon"
        variant="ghost"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-50"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        data-testid="button-next"
      >
        <ChevronRight className="h-8 w-8" />
      </Button>

      <div
        className="max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          className="max-w-full max-h-full object-contain rounded-md"
          data-testid="lightbox-image"
        />
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-muted-foreground" data-testid="text-counter">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
}
