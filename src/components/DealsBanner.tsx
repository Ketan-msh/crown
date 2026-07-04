"use client";

import { useEffect, useRef } from "react";
import { Flame, Clock, Sparkles } from "lucide-react";

export default function DealsBanner() {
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

  const deals = [
    {
      price: "99",
      title: "Chowmein / Fried Rice Lunch Meal",
      meta: "12:00 PM – 3:00 PM Daily",
      desc: "Fresh, wok-fired noodles or rice (Vegetarian, Chicken, or Buff options). Served fast & piping hot.",
      popular: true,
    },
    {
      price: "149",
      title: "Margarita Pizza or Buff Smash Burger",
      meta: "Lunch Special Offer",
      desc: "Choose between our oven-baked classic Margarita Pizza or a juicy, grilled Buff Smash Burger.",
      popular: false,
    },
    {
      price: "199",
      title: "Newari Khaja Sets & BBQ Chicken Pizza",
      meta: "Lunch Specials Selection",
      desc: "Pick from Choila Khaja, Newari Khaja, Pangra Khaja sets, or our wood-oven BBQ Chicken Pizza.",
      popular: true,
    },
    {
      price: "349",
      title: "Thakali Set Lunch Offer",
      meta: "10:00 AM – 1:00 PM Daily",
      desc: "Traditional Thakali Thali set with Mutton, Chicken, Pork, or Fish. Complete satisfaction.",
      popular: false,
    },
  ];

  return (
    <section id="deals" className="py-20 bg-brand-black text-white relative overflow-hidden" ref={containerRef}>
      {/* Decorative smoky/fire ambient background */}
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-0 top-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal-on-scroll">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-gold/10 rounded-full border border-brand-gold/30 text-brand-gold text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles size={12} />
            <span>Unbeatable Local Value</span>
          </span>
          <h2 className="font-serif font-extrabold text-4xl sm:text-5xl tracking-tight mb-4">
            Crown Special Lunch Deals
          </h2>
          <p className="text-brand-cream/70 font-light text-sm sm:text-base leading-relaxed">
            Feast like royalty at neighborhood prices. Catch our time-limited daily offers, perfectly sized for lunch breaks and quick eats.
          </p>
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 reveal-on-scroll">
          {deals.map((deal, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col justify-between p-6 rounded-3xl border transition-all duration-300 ${
                deal.popular
                  ? "bg-brand-dark border-brand-gold shadow-[0_10px_30px_rgba(217,162,39,0.15)] scale-102"
                  : "bg-brand-dark/50 border-white/10 hover:border-brand-gold/50"
              }`}
            >
              {deal.popular && (
                <span className="absolute -top-3 right-6 bg-brand-gold text-brand-black text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                  <Flame size={10} fill="currentColor" />
                  <span>Best Deal</span>
                </span>
              )}

              <div>
                {/* Price tag */}
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-brand-gold text-sm font-bold">Rs.</span>
                  <span className="text-5xl font-serif font-black tracking-tight text-white">
                    {deal.price}
                  </span>
                  <span className="text-brand-cream/60 text-xs font-light">/net</span>
                </div>

                <h3 className="font-serif font-extrabold text-white text-lg tracking-wide mb-2">
                  {deal.title}
                </h3>

                <div className="flex items-center gap-1.5 text-brand-gold text-xs mb-4">
                  <Clock size={12} />
                  <span className="font-medium">{deal.meta}</span>
                </div>

                <p className="text-brand-cream/75 text-xs font-light leading-relaxed mb-6">
                  {deal.desc}
                </p>
              </div>

              <a
                href="#menu"
                className={`block text-center py-3 rounded-full font-bold uppercase tracking-wider text-[10px] transition-all duration-300 ${
                  deal.popular
                    ? "bg-brand-gold hover:bg-brand-gold-dark text-brand-black gold-glow-hover"
                    : "bg-white/10 hover:bg-brand-gold hover:text-brand-black text-white"
                }`}
              >
                Order Deal
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
