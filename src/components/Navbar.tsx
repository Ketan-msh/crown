"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone, MessageCircle } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "About", href: "#about" },
    { name: "Gallery", href: "#gallery" },
    { name: "Visit Us", href: "#visit" },
  ];

  const whatsappUrl = "https://wa.me/9779764577497?text=Hi%20Crown%20Sekuwa%2C%20I%27d%20like%20to%20order/reserve...";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-brand-black/95 backdrop-blur-md border-b border-brand-gold/20 py-3 shadow-lg"
            : "bg-gradient-to-b from-brand-black/80 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="#home" className="flex items-center group">
            <div className={`relative transition-all duration-300 group-hover:scale-105 ${
              scrolled ? "w-20 h-20" : "w-24 h-24"
            }`}>
              <Image
                src="/logo.png"
                alt="Crown Sekuwa Logo"
                fill
                className="object-contain"
                priority
                unoptimized
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white/80 hover:text-brand-gold font-medium tracking-wide text-sm transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-brand-gold hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:9764577497"
              className="flex items-center gap-2 text-white/80 hover:text-brand-gold text-sm font-medium transition-colors"
            >
              <Phone size={16} className="text-brand-gold" />
              <span>9764577497</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gold hover:bg-brand-gold-dark text-brand-black px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-2 hover:scale-105 gold-glow"
            >
              <MessageCircle size={15} />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-3 md:hidden">
            <a
              href="tel:9764577497"
              className="p-2 bg-brand-black/50 rounded-full border border-white/10 text-white hover:text-brand-gold transition-colors"
              aria-label="Call Crown Sekuwa"
            >
              <Phone size={18} />
            </a>
            <button
              onClick={toggleMenu}
              className="p-2 bg-brand-black/50 rounded-full border border-white/10 text-white hover:text-brand-gold transition-colors"
              aria-label="Toggle Menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Loro-style full-screen slide-out) */}
      <div
        className={`fixed inset-0 z-50 bg-brand-dark/98 backdrop-blur-md transition-all duration-500 ease-in-out md:hidden ${
          isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full justify-between p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div className="relative w-20 h-20">
              <Image
                src="/logo.png"
                alt="Crown Sekuwa Logo"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <button
              onClick={toggleMenu}
              className="p-2 rounded-full border border-white/10 text-white hover:text-brand-gold transition-colors"
              aria-label="Close Menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col gap-6 my-auto text-center">
            {navLinks.map((link, idx) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-brand-gold text-2xl font-serif font-bold tracking-wide transition-colors"
                style={{
                  animationDelay: `${idx * 100}ms`,
                  animationFillMode: "both",
                }}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Footer CTAs */}
          <div className="flex flex-col gap-4 border-t border-white/10 pt-6">
            <div className="flex justify-center gap-8 text-white/70 text-sm">
              <a href="tel:015925097" className="flex items-center gap-1.5 hover:text-brand-gold transition-colors">
                <Phone size={14} className="text-brand-gold" />
                <span>Landline: 01-5925097</span>
              </a>
              <a href="tel:9764577497" className="flex items-center gap-1.5 hover:text-brand-gold transition-colors">
                <Phone size={14} className="text-brand-gold" />
                <span>Mobile: 9764577497</span>
              </a>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gold hover:bg-brand-gold-dark text-brand-black text-center py-4 rounded-full font-bold uppercase tracking-wider text-xs transition-all duration-300 flex items-center justify-center gap-2"
            >
              <MessageCircle size={16} />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
