"use client";

import { useEffect, useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";

export default function Reviews() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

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

  const placeholders = [
    {
      author: "Local Guide",
      date: "Recent Review",
      text: "[Insert 5-star Google review here: e.g. 'Best mutton sekuwa in Lalitpur! The smoky charcoal flavor is unmatched. The free parking and big screen sports make it our go-to restaurant.']",
    },
    {
      author: "Thakali Enthusiast",
      date: "Recent Review",
      text: "[Insert 5-star Google review here: e.g. 'Their Thakali Khana set is amazing. The ghee, lentil soup, and pickles are served fresh. Worth every rupee, and the lunch offer at Rs.349 is a steal.']",
    },
    {
      author: "Group Diners",
      date: "Recent Review",
      text: "[Insert 5-star Google review here: e.g. 'Great place for college gatherings. Very affordable prices. We ordered the Newari Khaja Sets and Buff Smash Burgers. Highly recommend.']",
    },
    {
      author: "Neighborhood Resident",
      date: "Recent Review",
      text: "[Insert 5-star Google review here: e.g. 'Clean bar area, delicious momo (especially Sadeko momo), and friendly service. The parking is secure. A solid neighborhood favorite.']",
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % placeholders.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + placeholders.length) % placeholders.length);
  };

  return (
    <section id="reviews" className="py-24 bg-brand-black text-white relative overflow-hidden" ref={containerRef}>
      {/* Subtle smoky light in background */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 reveal-on-scroll">
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-gold block mb-3">
            Best. Guests. Ever.
          </span>
          <h2 className="font-serif font-extrabold text-4xl sm:text-5xl tracking-tight mb-4">
            Loved by the Neighborhood
          </h2>
          <p className="text-brand-cream/70 font-light text-sm sm:text-base leading-relaxed">
            Here is what our guests say about our charcoal grills, Thakali sets, value pricing, and friendly dining experience.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="reveal-on-scroll relative bg-brand-dark p-8 sm:p-14 rounded-3xl border border-brand-gold/20 shadow-2xl gold-glow">
          
          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6 text-brand-gold">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={22} fill="currentColor" />
            ))}
          </div>

          {/* Active Review Quote */}
          <div className="text-center min-h-[140px] flex flex-col justify-center">
            <blockquote className="font-serif italic text-lg sm:text-xl text-brand-cream/90 leading-relaxed font-light mb-6">
              &ldquo;{placeholders[currentIndex].text}&rdquo;
            </blockquote>
            <cite className="not-italic flex flex-col items-center">
              <span className="font-bold text-brand-gold text-sm tracking-wider uppercase">
                {placeholders[currentIndex].author}
              </span>
              <span className="text-[10px] text-brand-cream/50 tracking-widest uppercase font-light mt-1">
                {placeholders[currentIndex].date}
              </span>
            </cite>
          </div>

          {/* Carousel Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3.5 bg-brand-black/60 rounded-full border border-white/10 hover:border-brand-gold hover:text-brand-gold text-white transition-all duration-200"
              aria-label="Previous Review"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={handleNext}
              className="p-3.5 bg-brand-black/60 rounded-full border border-white/10 hover:border-brand-gold hover:text-brand-gold text-white transition-all duration-200"
              aria-label="Next Review"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Google Reviews Redirection */}
        <div className="text-center mt-12 reveal-on-scroll">
          <a
            href="https://maps.google.com/?q=Crown+Sekuwa,+Harisiddhi,+Lalitpur,+Nepal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-brand-gold hover:text-brand-gold-light font-bold uppercase tracking-widest text-xs transition-colors duration-200"
          >
            <MessageSquare size={14} />
            <span>Read more reviews or leave yours on Google Maps</span>
          </a>
        </div>
      </div>
    </section>
  );
}
