"use client"; 

import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

interface BlogGalleryProps {
  thumbnail: string;
  extraImages: string[];
}

export default function BlogGallery({
  thumbnail,
  extraImages,
}: BlogGalleryProps) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const allImages = [
    { src: thumbnail, title: "รูปปก" },
    ...extraImages.map((url, i) => ({
      src: url,
      title: `รูปเพิ่มเติมที่ ${i + 1}`,
    })),
  ];

  const openLightbox = (imageIndex: number) => {
    setIndex(imageIndex);
    setOpen(true);
  };

  return (
    <>
      <div
        className="relative h-64 md:h-80 w-full overflow-hidden rounded-xl mb-6 shadow-lg cursor-pointer group"
        onClick={() => openLightbox(0)}
      >
        <img
          src={thumbnail}
          alt="รูปปกบทความ"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-white bg-black bg-opacity-60 px-4 py-2 rounded-full text-sm">
            คลิกเพื่อดูภาพขยาย 🔍
          </span>
        </div>
      </div>

      {extraImages.length > 0 && (
        <section className="mb-12 mt-10">
          <h2 className="text-xl font-bold mb-4 border-b pb-2">
            รูปภาพเพิ่มเติม
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {extraImages.map((url, i) => (
              <div
                key={i}
                className="relative aspect-video overflow-hidden rounded-lg shadow-sm border cursor-pointer group"
                onClick={() => openLightbox(i + 1)}
              >
                <img
                  src={url}
                  alt={`ภาพประกอบที่ ${i + 1}`}
                  className="object-cover w-full h-full hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-white text-xs bg-black bg-opacity-50 px-2 py-1 rounded">
                    🔍
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={allImages}
      />
    </>
  );
}
