"use client";

import Image from "next/image";
import { MessageCircle, ChevronDown } from "lucide-react";

export default function Hero() {
  const whatsappUrl = "https://wa.me/9779764577497?text=Hi%20Crown%20Sekuwa%2C%20I%27d%20like%20to%20order/reserve...";

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-dark"
    >
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-[url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974')] transition-transform duration-10000 ease-out scale-105"
        style={{
          backgroundImage: "linear-gradient(to bottom, rgba(5, 5, 5, 0.6) 0%, rgba(5, 5, 5, 0.85) 100%), url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974')"
        }}
      />

      {/* Smoky overlay effect */}
      <div className="absolute inset-0 bg-brand-dark/20 mix-blend-overlay pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 animate-fade-in-up">
        {/* Crown Image Visual Anchor */}
        <div className="inline-flex items-center justify-center p-4 mb-6 bg-brand-black/40 rounded-full border border-brand-gold/30 backdrop-blur-sm">
          <div className="relative w-16 h-16">
            <Image
              src="/silver-crown.png"
              alt="Crown Icon"
              fill
              className="object-contain animate-pulse"
            />
          </div>
        </div>

        <h1 className="font-serif font-extrabold text-white text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-tight mb-6">
          Smoky Sekuwa.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-brand-gold-light to-brand-gold font-black">
            Royal Flavor.
          </span>
        </h1>

        <p className="text-brand-cream/90 text-lg sm:text-2xl font-light tracking-wide max-w-2xl mx-auto mb-10 leading-relaxed italic">
          &ldquo;Feast Like Royalty, Taste Like Never Before&rdquo;
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#menu"
            className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-dark text-brand-black font-bold uppercase tracking-wider text-xs px-8 py-4.5 rounded-full transition-all duration-300 transform hover:scale-105 gold-glow text-center"
          >
            View Our Menu
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-brand-black/60 hover:bg-brand-black text-brand-cream font-bold uppercase tracking-wider text-xs px-8 py-4.5 rounded-full border border-brand-gold/40 hover:border-brand-gold transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 text-center"
          >
            <MessageCircle size={16} className="text-brand-gold" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 opacity-70 animate-bounce">
        <span className="text-[10px] text-brand-cream tracking-widest uppercase font-light">Scroll Down</span>
        <ChevronDown className="text-brand-gold" size={18} />
      </div>
    </section>
  );
}
