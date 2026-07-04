"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function FeatureStrip() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = containerRef.current?.querySelectorAll(".reveal-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => {
      elements?.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const features = [
    {
      img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600",
      caption: "Charcoal & Smoke",
    },
    {
      img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=600",
      caption: "Thakali Khana Sets",
    },
    {
      img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600",
      caption: "Sekuwa, Fresh Off the Grill",
    },
    {
      img: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=600",
      caption: "Big Screen, Bigger Cheers",
    },
    {
      img: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?q=80&w=600",
      caption: "Family-Style Sharing",
    },
  ];

  return (
    <section className="py-12 bg-brand-cream border-y border-brand-black/5" ref={containerRef}>
      <div className="reveal-on-scroll">
        {/* Horizontal Scroll Wrapper */}
        <div className="flex overflow-x-auto gap-6 px-4 sm:px-6 lg:px-8 pb-6 no-scrollbar snap-x snap-mandatory">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-72 sm:w-80 snap-start group"
            >
              {/* Image box */}
              <div className="relative h-96 w-full rounded-2xl overflow-hidden border border-brand-black/5 shadow-md">
                <Image
                  src={item.img}
                  alt={item.caption}
                  fill
                  sizes="(max-w-768px) 100vw, 300px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                {/* Visual shadow overlay inside */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/50 via-transparent to-transparent opacity-60" />
              </div>
              {/* Caption */}
              <p className="mt-4 font-serif text-brand-black font-extrabold text-sm sm:text-base italic tracking-wide text-center group-hover:text-brand-gold transition-colors duration-300">
                &ldquo;{item.caption}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
