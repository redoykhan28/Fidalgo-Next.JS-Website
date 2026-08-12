"use client";
import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ images, title, category }) {
  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative aspect-square overflow-hidden bg-[#16261A] border border-[#8d7356]/30 group">
        <Image
          src={mainImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority
        />
        <div className="absolute top-4 left-4 z-10">
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#bba179] border border-[#bba179]/50 px-2 py-1 bg-[#1A2D1F]/80 backdrop-blur-sm">
            {category}
          </span>
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-4">
          {images.map((img, index) => (
            <div
              key={index}
              onClick={() => setMainImage(img)}
              className={`relative w-24 h-24 overflow-hidden border cursor-pointer transition-all ${
                mainImage === img
                  ? "border-[#bba179] opacity-100"
                  : "border-[#8d7356]/30 opacity-60 hover:opacity-100 hover:border-[#8d7356]"
              }`}
            >
              <Image src={img} alt={`${title} gallery ${index + 1}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
