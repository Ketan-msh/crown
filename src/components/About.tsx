"use client";

import { useEffect, useRef } from "react";
import { Flame, Utensils, GlassWater, SquareParking, Tv } from "lucide-react";

export default function About() {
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
      icon: <Flame className="text-brand-gold" size={28} />,
      title: "Charcoal Sekuwa",
      description: "Signature skewered meats slow-cooked over wood charcoal fires.",
    },
    {
      icon: <Utensils className="text-brand-gold" size={28} />,
      title: "Thakali & Newari Sets",
      description: "Hearty traditional Thakali meals and spiced Newari khaja sets.",
    },
    {
      icon: <GlassWater className="text-brand-gold" size={28} />,
      title: "Full-Service Bar",
      description: "An array of mocktails, craft cocktails, beers, and premium spirits.",
    },
    {
      icon: <SquareParking className="text-brand-gold" size={28} />,
      title: "Free Parking",
      description: "Ample hassle-free parking spaces for cars and two-wheelers.",
    },
    {
      icon: <Tv className="text-brand-gold" size={28} />,
      title: "Live Sports Screen",
      description: "Watch live matches on a giant screen with cold drinks and smoky grills.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-brand-cream border-t border-brand-black/5" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Text Content Block */}
          <div className="lg:col-span-7 reveal-on-scroll">
            <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-gold block mb-3">
              About Crown Sekuwa
            </span>
            <h2 className="font-serif font-extrabold text-brand-black text-4xl sm:text-5xl tracking-tight leading-tight mb-8">
              A Neighbourhood Gathering Place Built on Fire & Custom.
            </h2>
            <p className="text-brand-black/80 font-sans font-light text-lg sm:text-xl leading-relaxed mb-6">
              Located in the heart of Harisiddhi, Lalitpur, **CROWN Sekuwa** is a full-service multi-cuisine restaurant & bar dedicated to celebrating communal dining. While our signature wood charcoal-grilled sekuwa defines our fiery identity, our culinary horizons stretch much further.
            </p>
            <p className="text-brand-black/80 font-sans font-light text-lg sm:text-xl leading-relaxed">
              From rich Thakali khana sets and fiery Newari khaja platters to classic Indian curries, Continental favorites, and a fully stocked modern bar—we are the neighborhood favorite for everyday family meals, big group hangouts, and sports-viewing celebrations.
            </p>
          </div>

          {/* Visual Grid Badge Block */}
          <div className="lg:col-span-5 reveal-on-scroll relative">
            <div className="bg-brand-black p-8 sm:p-12 rounded-3xl border border-brand-gold/15 shadow-2xl relative z-10 flex flex-col justify-center">
              <h3 className="font-serif text-2xl text-white font-bold tracking-wide mb-4">
                Feast Like Royalty
              </h3>
              <p className="text-brand-cream/80 text-sm font-light leading-relaxed mb-6">
                Our name reflects our commitment: serving premium quality traditional food at humble neighborhood rates, making sure every guest leaves feeling like royalty.
              </p>
              <div className="h-px bg-white/10 w-full mb-6" />
              <div className="flex flex-col gap-2">
                <span className="text-brand-gold font-bold text-xs tracking-wider uppercase">Opening Hours</span>
                <span className="text-white text-sm">Every day: 10:00 AM – 10:00 PM</span>
              </div>
            </div>
            {/* Background design elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-brand-gold/30 rounded-tr-3xl" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-brand-gold/30 rounded-bl-3xl" />
          </div>
        </div>

        {/* Feature Row Icons */}
        <div className="mt-20 border-t border-brand-black/10 pt-16 reveal-on-scroll">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-4 hover:bg-brand-black/5 hover:-translate-y-1 transition-all duration-300 rounded-2xl"
              >
                <div className="mb-4 p-3 bg-brand-black/5 rounded-full">
                  {feature.icon}
                </div>
                <h4 className="font-serif text-brand-black font-extrabold text-sm mb-2">
                  {feature.title}
                </h4>
                <p className="text-brand-black/70 text-xs font-light leading-relaxed max-w-[150px]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
