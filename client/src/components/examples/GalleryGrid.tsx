import GalleryGrid from "../GalleryGrid";
import saunaImage from "@assets/generated_images/Luxury_spa_sauna_interior_de733e92.png";
import barImage from "@assets/generated_images/Upscale_bar_interior_9e820162.png";
import poolImage from "@assets/generated_images/Luxury_pool_at_night_3b29d5ab.png";

export default function GalleryGridExample() {
  const images = [
    { src: saunaImage, alt: "Sauna", caption: "Finnische Sauna" },
    { src: barImage, alt: "Bar", caption: "Bar & Lounge" },
    { src: poolImage, alt: "Pool", caption: "Whirlpool" },
    { src: saunaImage, alt: "Wellness", caption: "Wellnessbereich" },
  ];

  return (
    <div className="p-8 bg-background">
      <GalleryGrid images={images} onImageClick={(index) => console.log(`Image ${index} clicked`)} />
    </div>
  );
}
