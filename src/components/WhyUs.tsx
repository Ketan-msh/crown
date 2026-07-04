"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function WhyUs() {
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

  return (
    <section id="why-us" className="bg-brand-cream" ref={containerRef}>
      {/* Block 1: Affordable, Never Compromised (Light Background) */}
      <div className="py-24 border-b border-brand-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Image Left */}
            <div className="lg:col-span-6 reveal-on-scroll">
              <div className="relative h-[350px] sm:h-[450px] w-full rounded-3xl overflow-hidden border border-brand-black/5 shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800"
                  alt="Affordable Premium Food"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            {/* Text Right */}
            <div className="lg:col-span-6 reveal-on-scroll">
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-gold block mb-3">
                Our Commitment
              </span>
              <h3 className="font-serif font-extrabold text-brand-black text-3xl sm:text-4xl tracking-tight leading-tight mb-6">
                Affordable, Never Compromised.
              </h3>
              <p className="text-brand-black/80 font-sans font-light text-base sm:text-lg leading-relaxed mb-4">
                We believe that premium, authentic taste shouldn&rsquo;t carry a premium price tag. At Crown Sekuwa, we serve honest, generous portions of freshly prepared charcoal grills and traditional dishes, with select daily lunch meals starting at just **Rs. 99 flat**.
              </p>
              <p className="text-brand-black/80 font-sans font-light text-base sm:text-lg leading-relaxed">
                By sourcing quality local ingredients and managing our kitchen efficiently, we make sure that our families, college students, and office groups can eat to their heart&rsquo;s content without breaking the bank.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Block 2: A Place to Gather (Dark Background for Visual Shift) */}
      <div className="py-24 bg-brand-black text-white relative overflow-hidden">
        <div className="absolute left-0 bottom-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Text Left */}
            <div className="lg:col-span-6 lg:order-1 reveal-on-scroll">
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-gold block mb-3">
                Communal Dining
              </span>
              <h3 className="font-serif font-extrabold text-white text-3xl sm:text-4xl tracking-tight leading-tight mb-6">
                A True Place to Gather.
              </h3>
              <p className="text-brand-cream/80 font-sans font-light text-base sm:text-lg leading-relaxed mb-4">
                We designed Crown Sekuwa to be a laid-back local center. With a casual no-reservations-needed atmosphere, we welcome everyone to just walk in and claim a spot.
              </p>
              <p className="text-brand-cream/80 font-sans font-light text-base sm:text-lg leading-relaxed">
                Whether you want to catch the big game with live sports screening, enjoy cocktails from our full-service bar, or park easily in our large **free parking** lot, we ensure your group feels comfortable, relaxed, and fully looked after.
              </p>
            </div>
            {/* Image Right */}
            <div className="lg:col-span-6 lg:order-2 reveal-on-scroll">
              <div className="relative h-[350px] sm:h-[450px] w-full rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=800"
                  alt="Sports Screen and Gathering Place"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Block 3: Celebrate With Us (Light Background) */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Image Left */}
            <div className="lg:col-span-6 reveal-on-scroll">
              <div className="relative h-[350px] sm:h-[450px] w-full rounded-3xl overflow-hidden border border-brand-black/5 shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800"
                  alt="Restaurant Celebrations"
                  fill
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            {/* Text Right */}
            <div className="lg:col-span-6 reveal-on-scroll">
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-gold block mb-3">
                Occasions & Events
              </span>
              <h3 className="font-serif font-extrabold text-brand-black text-3xl sm:text-4xl tracking-tight leading-tight mb-6">
                Celebrate With Us.
              </h3>
              <p className="text-brand-black/80 font-sans font-light text-base sm:text-lg leading-relaxed mb-4">
                From festive New Year&rsquo;s Eve specials to local birthday bashes and corporate get-togethers, we serve as the perfect local venue. Let us host your special celebrations with customized set menus, curated drink lists, and attentive table service.
              </p>
              <p className="text-brand-black/80 font-sans font-light text-base sm:text-lg leading-relaxed">
                For groups larger than 15, we can curate custom menus combining signature sekuwa platters, thakali sets, and select drinks. Feel free to contact our manager to discuss options before your next milestone event.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
