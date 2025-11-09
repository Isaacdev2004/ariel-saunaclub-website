import { useState } from "react";
import { motion } from "framer-motion";
import GalleryGrid from "@/components/GalleryGrid";
import LightboxModal from "@/components/LightboxModal";
import saunaImage from "@assets/generated_images/Luxury_spa_sauna_interior_de733e92.png";
import barImage from "@assets/generated_images/Upscale_bar_interior_9e820162.png";
import poolImage from "@assets/generated_images/Luxury_pool_at_night_3b29d5ab.png";
import vipImage from "@assets/generated_images/VIP_lounge_interior_a4fde8c9.png";
import entranceImage from "@assets/generated_images/Luxury_reception_entrance_8c93bb08.png";
import restaurantImage from "@assets/generated_images/Upscale_restaurant_interior_45f86961.png";
import spaImage from "@assets/generated_images/Spa_relaxation_area_80cd69e8.png";

export default function Galerie() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const images = [
    { src: saunaImage, alt: "Finnische Sauna", caption: "Finnische Sauna 90°" },
    { src: barImage, alt: "Bar & Lounge", caption: "Bar & Lounge" },
    { src: poolImage, alt: "Whirlpool", caption: "Whirlpool Außenbereich" },
    { src: vipImage, alt: "VIP Lounge", caption: "VIP Lounge" },
    { src: entranceImage, alt: "Eingangsbereich", caption: "Eingangsbereich & Rezeption" },
    { src: restaurantImage, alt: "Restaurant", caption: "Restaurant & Bistro" },
    { src: spaImage, alt: "Wellnessbereich", caption: "Wellnessbereich" },
    { src: poolImage, alt: "Pool", caption: "Außenpool" },
  ];

  const handleImageClick = (index: number) => {
    setLightboxIndex(index);
  };

  const handlePrevious = () => {
    setLightboxIndex((prev) => (prev === null || prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev === null || prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen pt-20">
      <section className="py-12 sm:py-24 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-6xl font-serif font-bold mb-6" data-testid="text-page-title">
              Galerie
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-intro">
              Der Ariel Saunaclub Worms: ein kleiner Einblick in unsere exklusiven Räumlichkeiten und Wellness-Bereiche.
            </p>
          </motion.div>

          <GalleryGrid images={images} onImageClick={handleImageClick} />
        </div>
      </section>

      {lightboxIndex !== null && (
        <LightboxModal
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      )}
    </div>
  );
}
