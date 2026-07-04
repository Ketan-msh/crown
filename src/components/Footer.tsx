"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Phone, Flame } from "lucide-react";

export default function Footer() {
  const whatsappUrl = "https://wa.me/9779764577497?text=Hi%20Crown%20Sekuwa%2C%20I%27d%20like%20to%20order/reserve...";

  return (
    <footer className="bg-brand-black text-white pt-16 pb-8 border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-6">
            <Link href="#home" className="relative w-28 h-28 block group">
              <Image
                src="/logo.png"
                alt="Crown Sekuwa Logo"
                fill
                className="object-contain group-hover:scale-105 transition-transform duration-300"
                unoptimized
              />
            </Link>

            <p className="text-brand-cream/70 font-sans font-light text-sm sm:text-base leading-relaxed max-w-sm">
              &ldquo;Feast Like Royalty, Taste Like Never Before&rdquo;
            </p>
            
            <p className="text-brand-cream/60 font-sans font-light text-xs sm:text-sm leading-relaxed max-w-sm">
              Bringing authentic wood charcoal-grilled Nepalese sekuwa and a rich selection of multi-cuisine delicacies to Harisiddhi, Lalitpur.
            </p>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-brand-gold font-bold text-sm tracking-widest uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { name: "Home", href: "#home" },
                { name: "Menu", href: "#menu" },
                { name: "About", href: "#about" },
                { name: "Gallery", href: "#gallery" },
                { name: "Visit Us", href: "#visit" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-brand-cream/70 hover:text-brand-gold text-sm transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Orders Col */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="font-serif text-brand-gold font-bold text-sm tracking-widest uppercase">
              Get in Touch
            </h4>
            
            <div className="space-y-2">
              <a
                href="tel:9764577497"
                className="flex items-center gap-2 text-brand-cream/80 hover:text-brand-gold text-sm transition-colors"
              >
                <Phone size={14} className="text-brand-gold" />
                <span>Mobile: 9764577497</span>
              </a>
              <a
                href="tel:015925097"
                className="flex items-center gap-2 text-brand-cream/80 hover:text-brand-gold text-sm transition-colors"
              >
                <Phone size={14} className="text-brand-gold" />
                <span>Landline: 01-5925097</span>
              </a>
            </div>

            {/* Social icons */}
            <div className="flex gap-4">
              <a
                href="https://instagram.com/crownsekuwa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-brand-dark rounded-full border border-white/10 hover:border-brand-gold text-white hover:text-brand-gold transition-colors"
                aria-label="Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-instagram"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com/crownsekuwa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-brand-dark rounded-full border border-white/10 hover:border-brand-gold text-white hover:text-brand-gold transition-colors"
                aria-label="Facebook"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-facebook"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://tiktok.com/@crownsekuwa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-brand-dark rounded-full border border-white/10 hover:border-brand-gold text-white hover:text-brand-gold transition-colors"
                aria-label="TikTok"
              >
                {/* Custom Tik Tok visual text since Lucide doesn't have tiktok standard */}
                <span className="text-xs font-bold leading-none select-none tracking-tighter">TikTok</span>
              </a>
            </div>

            {/* Primary CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gold hover:bg-brand-gold-dark text-brand-black w-full text-center py-3.5 rounded-full font-bold uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:scale-102 gold-glow"
            >
              <MessageCircle size={15} />
              <span>Order on WhatsApp</span>
            </a>
          </div>

        </div>

        {/* Bottom row */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-cream/50">
          <p>© {new Date().getFullYear()} Crown Sekuwa & Bar. All Rights Reserved.</p>
          <div className="flex items-center gap-1.5 font-light">
            <span>Smoked over charcoal with</span>
            <Flame size={12} className="text-brand-gold animate-pulse" />
            <span>in Harisiddhi, Lalitpur</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
