"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.05 }
    );

    const elements = containerRef.current?.querySelectorAll(".reveal-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => {
      elements?.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const galleryItems = [
    {
      img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600",
      title: "Signature Sekuwa",
      tag: "Grill",
    },
    {
      img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=600",
      title: "Hand-Folded Steam Momo",
      tag: "Nepali Swad",
    },
    {
      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600",
      title: "Oven-Baked Pizza",
      tag: "Continental",
    },
    {
      img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=600",
      title: "Cocktails & Drinks",
      tag: "Bar",
    },
    {
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600",
      title: "Crispy Buff Sekuwa Burger",
      tag: "Burgers",
    },
    {
      img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600",
      title: "Tadka & Curry Dishes",
      tag: "Indian",
    },
    {
      img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600",
      title: "Modern Dining Hall",
      tag: "Ambience",
    },
    {
      img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=600",
      title: "Neighborhood Gathering",
      tag: "Ambience",
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-brand-cream border-t border-brand-black/5" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 reveal-on-scroll">
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-gold block mb-3">
            Visual Feast
          </span>
          <h2 className="font-serif font-extrabold text-brand-black text-4xl sm:text-5xl tracking-tight mb-4">
            Ambience & Culinary Art
          </h2>
          <p className="text-brand-black/70 font-light text-sm sm:text-base leading-relaxed">
            Take a visual tour of Crown Sekuwa: smoky grills, handcrafted platters, modern drinks, and our warm communal dining space.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 reveal-on-scroll">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedImage(item.img)}
              className="group relative h-80 rounded-3xl overflow-hidden border border-brand-black/5 shadow-sm cursor-pointer"
            >
              <Image
                src={item.img}
                alt={item.title}
                fill
                sizes="(max-w-768px) 100vw, 300px"
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-brand-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-brand-gold text-[9px] font-black uppercase tracking-widest mb-1">
                  {item.tag}
                </span>
                <h4 className="font-serif font-extrabold text-white text-md tracking-wide">
                  {item.title}
                </h4>
                <span className="text-[10px] text-brand-cream/60 mt-2 hover:underline">
                  Click to enlarge
                </span>
              </div>

              {/* Static subtle tag on image */}
              <div className="absolute top-4 left-4 bg-brand-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] font-bold text-brand-gold uppercase tracking-wider group-hover:opacity-0 transition-opacity duration-300 border border-brand-gold/20">
                {item.tag}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Zoom Dialog Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[85vh] w-full h-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-50 bg-white/10 hover:bg-white/20 p-2.5 rounded-full text-white transition-all shadow-lg border border-white/20"
              aria-label="Close Lightbox"
            >
              ✕
            </button>
            <div className="relative w-full h-full">
              <Image
                src={selectedImage}
                alt="Enlarged gallery visual"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
