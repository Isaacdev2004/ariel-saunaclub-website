import { useState } from "react";
import LightboxModal from "../LightboxModal";
import { Button } from "@/components/ui/button";
import saunaImage from "@assets/generated_images/Luxury_spa_sauna_interior_de733e92.png";
import barImage from "@assets/generated_images/Upscale_bar_interior_9e820162.png";

export default function LightboxModalExample() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const images = [
    { src: saunaImage, alt: "Sauna" },
    { src: barImage, alt: "Bar" },
  ];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (!isOpen) {
    return (
      <div className="p-8 flex items-center justify-center">
        <Button onClick={() => setIsOpen(true)}>Open Lightbox</Button>
      </div>
    );
  }

  return (
    <LightboxModal
      images={images}
      currentIndex={currentIndex}
      onClose={() => setIsOpen(false)}
      onPrevious={handlePrevious}
      onNext={handleNext}
    />
  );
}
