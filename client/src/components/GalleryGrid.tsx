import { useState } from "react";
import { motion } from "framer-motion";

interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

interface GalleryGridProps {
  images: GalleryImage[];
  onImageClick: (index: number) => void;
}

export default function GalleryGrid({ images, onImageClick }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
      {images.map((image, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="group relative aspect-[4/3] overflow-hidden rounded-md cursor-pointer hover-elevate active-elevate-2"
          onClick={() => onImageClick(index)}
          data-testid={`gallery-image-${index}`}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {image.caption && (
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-foreground font-medium" data-testid={`caption-${index}`}>
                  {image.caption}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
