"use client";

import { useEffect, useRef } from "react";
import { Phone, MapPin, Clock, Navigation, ShieldCheck } from "lucide-react";

export default function VisitUs() {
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

  const googleMapsUrl = "https://maps.google.com/?q=Crown+Sekuwa,+Harisiddhi,+Lalitpur,+Nepal";
  const embedUrl = "https://maps.google.com/maps?q=Crown%20Sekuwa,%20Harisiddhi,%20Lalitpur&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <section id="visit" className="py-24 bg-brand-cream border-t border-brand-black/5" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between reveal-on-scroll">
            <div>
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-gold block mb-3">
                Visit Us
              </span>
              <h2 className="font-serif font-extrabold text-brand-black text-4xl sm:text-5xl tracking-tight leading-tight mb-8">
                Crown Sekuwa & Bar
              </h2>
              
              <div className="space-y-8">
                {/* Location */}
                <div className="flex gap-4">
                  <div className="p-3 bg-brand-black text-brand-gold rounded-2xl h-fit border border-brand-gold/15">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h3 className="font-serif font-extrabold text-brand-black text-md mb-1">
                      Our Location
                    </h3>
                    <p className="text-brand-black/75 font-sans font-light text-sm sm:text-base leading-relaxed">
                      Harisiddhi, Lalitpur, Nepal<br />
                      <span className="text-xs text-brand-black/50">Near the main Harisiddhi road</span>
                    </p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex gap-4">
                  <div className="p-3 bg-brand-black text-brand-gold rounded-2xl h-fit border border-brand-gold/15">
                    <Clock size={22} />
                  </div>
                  <div>
                    <h3 className="font-serif font-extrabold text-brand-black text-md mb-1">
                      Hours of Operation
                    </h3>
                    <p className="text-brand-black/75 font-sans font-light text-sm sm:text-base leading-relaxed">
                      Open Every Day<br />
                      <span className="font-bold text-brand-gold text-sm">10:00 AM – 10:00 PM</span>
                    </p>
                  </div>
                </div>

                {/* Call-to-actions (Phone numbers) */}
                <div className="flex gap-4">
                  <div className="p-3 bg-brand-black text-brand-gold rounded-2xl h-fit border border-brand-gold/15">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h3 className="font-serif font-extrabold text-brand-black text-md mb-1">
                      Contact Numbers
                    </h3>
                    <div className="flex flex-col gap-1 text-sm sm:text-base">
                      <a href="tel:9764577497" className="text-brand-black hover:text-brand-gold font-bold transition-colors">
                        Mobile / WhatsApp: 9764577497
                      </a>
                      <a href="tel:015925097" className="text-brand-black/75 hover:text-brand-gold font-medium transition-colors">
                        Landline: 01-5925097
                      </a>
                    </div>
                  </div>
                </div>

                {/* Parking note */}
                <div className="flex gap-4">
                  <div className="p-3 bg-brand-black text-brand-gold rounded-2xl h-fit border border-brand-gold/15">
                    <ShieldCheck size={22} />
                  </div>
                  <div>
                    <h3 className="font-serif font-extrabold text-brand-black text-md mb-1">
                      Facilities
                    </h3>
                    <p className="text-brand-black/75 font-sans font-light text-sm sm:text-base leading-relaxed">
                      Free parking for cars and motorcycles. Fully secure parking space.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-brand-black/10 flex flex-col sm:flex-row gap-4">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-dark text-brand-black font-bold uppercase tracking-wider text-xs px-8 py-4.5 rounded-full transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 gold-glow text-center"
              >
                <Navigation size={14} />
                <span>Get Directions</span>
              </a>
              <a
                href="tel:9764577497"
                className="w-full sm:w-auto bg-white hover:bg-brand-black/5 text-brand-black font-bold uppercase tracking-wider text-xs px-8 py-4.5 rounded-full border border-brand-black/10 transition-all duration-300 flex items-center justify-center gap-2 text-center"
              >
                <span>Call to Order</span>
              </a>
            </div>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-7 h-96 lg:h-auto min-h-[350px] rounded-3xl overflow-hidden border border-brand-black/10 shadow-lg reveal-on-scroll relative">
            <iframe
              src={embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Crown Sekuwa Harisiddhi Lalitpur Map Location"
              className="absolute inset-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
