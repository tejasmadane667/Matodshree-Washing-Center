import React from 'react';

const galleryImages = [
  '/images/gallary1.avif',
  '/images/gallary2.avif',
  '/images/gallary3.avif',
  '/images/gallary4.avif',
  '/images/gallary5.avif',
  '/images/gallary6.avif',
  '/images/gallary7.avif',
  '/images/gallary8.avif',
  '/images/gallary9.avif',
];

export default function GalleryPage() {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold text-center mb-8 text-primary">Gallery</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {galleryImages.map((src, idx) => (
          <div key={idx} className="rounded-lg overflow-hidden shadow-lg bg-white">
            <img src={src} alt={`Gallery ${idx + 1}`} className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300" />
          </div>
        ))}
      </div>
    </div>
  );
}
