"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { Search, Flame, AlertOctagon, HelpCircle, Star } from "lucide-react";
import { menuCategories, MenuItem, MenuCategory } from "@/data/menuData";

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState("sekuwa"); // Default to signature Sekuwa tab
  const [searchQuery, setSearchQuery] = useState("");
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
      { threshold: 0.05 }
    );

    const elements = containerRef.current?.querySelectorAll(".reveal-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => {
      elements?.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Filter items across all categories if search query exists
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    const results: { categoryTitle: string; items: MenuItem[] }[] = [];
    
    menuCategories.forEach((category) => {
      const matchedItems: MenuItem[] = [];
      
      // Check items
      category.items.forEach((item) => {
        if (item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
            (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()))) {
          matchedItems.push(item);
        }
      });
      
      // Check subcategories
      if (category.subCategories) {
        category.subCategories.forEach((sub) => {
          sub.items.forEach((item) => {
            if (item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()))) {
              matchedItems.push(item);
            }
          });
        });
      }
      
      if (matchedItems.length > 0) {
        results.push({
          categoryTitle: category.title,
          items: matchedItems
        });
      }
    });
    
    return results;
  }, [searchQuery]);

  const activeCategory = useMemo(() => {
    return menuCategories.find((cat) => cat.id === activeTab);
  }, [activeTab]);

  return (
    <section id="menu" className="py-24 bg-brand-cream" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 reveal-on-scroll">
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-gold block mb-3">
            Royal Flavours
          </span>
          <h2 className="font-serif font-extrabold text-brand-black text-4xl sm:text-5xl tracking-tight mb-4">
            Explore Our Multi-Cuisine Menu
          </h2>
          <p className="text-brand-black/70 font-light text-sm sm:text-base leading-relaxed">
            From skewered grills to traditional Thakali platters, breakfast sets, and refreshing spirits—our extensive menu is crafted for royalty.
          </p>
        </div>

        {/* Search & Tabs Navigation */}
        <div className="mb-12 reveal-on-scroll">
          {/* Search bar */}
          <div className="relative max-w-md mx-auto mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-black/40" size={18} />
            <input
              type="text"
              placeholder="Search food, cocktails, combos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 bg-white border border-brand-black/10 focus:border-brand-gold focus:outline-none rounded-full text-brand-black placeholder-brand-black/45 text-sm shadow-sm transition-all gold-glow-hover"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-brand-gold hover:text-brand-gold-dark"
              >
                Clear
              </button>
            )}
          </div>

          {/* Tab buttons - scrolling container */}
          {!searchQuery && (
            <div className="flex overflow-x-auto gap-2 pb-4 no-scrollbar border-b border-brand-black/10">
              {menuCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`flex-shrink-0 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    activeTab === category.id
                      ? "bg-brand-black text-brand-gold border border-brand-gold/30 shadow-md scale-102"
                      : "bg-white text-brand-black/70 hover:bg-brand-black/5 border border-brand-black/5"
                  } ${category.isSignature ? "border-brand-gold/50" : ""}`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Results Display */}
        {searchQuery ? (
          <div className="reveal-on-scroll">
            <h3 className="font-serif text-2xl text-brand-black font-extrabold mb-8 border-b border-brand-black/10 pb-3 flex items-center gap-2">
              <span>Search Results for</span>
              <span className="text-brand-gold">&ldquo;{searchQuery}&rdquo;</span>
            </h3>
            
            {searchResults.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-brand-black/5">
                <HelpCircle size={48} className="text-brand-black/20 mx-auto mb-4" />
                <h4 className="font-serif text-lg font-bold mb-1">No items found</h4>
                <p className="text-brand-black/60 text-sm">Try typing another keyword like &ldquo;sekuwa&rdquo; or &ldquo;choila&rdquo;.</p>
              </div>
            ) : (
              <div className="space-y-12">
                {searchResults.map((group, idx) => (
                  <div key={idx} className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-black/5 shadow-sm">
                    <span className="text-brand-gold text-[10px] uppercase font-bold tracking-widest block mb-4">
                      Category: {group.categoryTitle}
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                      {group.items.map((item, itemIdx) => (
                        <div key={itemIdx} className="group">
                          <div className="flex justify-between items-baseline mb-1">
                            <span className="font-serif font-extrabold text-brand-black group-hover:text-brand-gold transition-colors duration-200">
                              {item.name}
                            </span>
                            <div className="menu-dot-leader" />
                            {item.price ? (
                              <span className="font-bold text-brand-gold flex-shrink-0">
                                Rs. {item.price}
                              </span>
                            ) : item.prices ? (
                              <span className="text-xs font-bold text-brand-gold">
                                {Object.entries(item.prices)
                                  .map(([k, v]) => `${k}: Rs.${v}`)
                                  .join(" / ")}
                              </span>
                            ) : null}
                          </div>
                          {item.description && (
                            <p className="text-xs text-brand-black/60 font-light italic leading-relaxed">
                              {item.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Normal Tab Display */
          <div className="reveal-on-scroll">
            {activeCategory && (
              <div
                className={`rounded-3xl p-6 sm:p-10 transition-all duration-500 shadow-xl ${
                  activeTab === "bar"
                    ? "bg-brand-dark text-white border border-brand-gold/30"
                    : "bg-white text-brand-black border border-brand-black/5"
                }`}
              >
                {/* Category Header */}
                <div className="mb-10 pb-6 border-b border-brand-black/10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    {activeCategory.tagline && (
                      <span className={`text-[10px] uppercase font-bold tracking-widest block mb-2 ${activeTab === 'bar' ? 'text-brand-gold' : 'text-brand-gold'}`}>
                        {activeCategory.tagline}
                      </span>
                    )}
                    <h3 className="font-serif text-3xl sm:text-4xl font-black flex items-center gap-2">
                      {activeCategory.isSignature ? <Flame size={24} className="text-brand-gold" /> : null}
                      <span>{activeCategory.title}</span>
                    </h3>
                  </div>
                  {activeCategory.note && (
                    <div className={`text-xs px-4 py-2 rounded-xl flex items-center gap-2 border font-medium ${
                      activeTab === "bar" 
                        ? "bg-brand-black/40 border-brand-gold/20 text-brand-gold" 
                        : "bg-brand-cream border-brand-gold/20 text-brand-black"
                    }`}>
                      {activeTab === "bar" ? <AlertOctagon size={14} className="text-brand-gold animate-pulse" /> : <Flame size={14} className="text-brand-gold" />}
                      <span>{activeCategory.note}</span>
                    </div>
                  )}
                </div>

                {/* --- BAR & BEVERAGES TAB SPECIAL MOODY DENSE LAYOUT --- */}
                {activeTab === "bar" ? (
                  <div className="space-y-12">
                    {/* 18+ Warning Label */}
                    <div className="bg-brand-gold/10 border border-brand-gold/30 p-4 rounded-2xl flex items-center gap-3">
                      <AlertOctagon size={24} className="text-brand-gold flex-shrink-0 animate-pulse" />
                      <div className="text-xs">
                        <p className="font-bold text-brand-gold uppercase tracking-wider">18+ Age Restriction & Bar Policy</p>
                        <p className="text-brand-cream/80 font-light mt-0.5">All liquor prices are inclusive of an 8% carrying charge on MRP. Strictly no discount, no credit. Underage drinking is prohibited.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                      {activeCategory.subCategories?.map((sub, idx) => (
                        <div key={idx} className="bg-brand-black/40 p-6 rounded-2xl border border-white/5">
                          <h4 className="font-serif text-brand-gold font-bold text-lg border-b border-white/10 pb-2 mb-4 tracking-wide">
                            {sub.title}
                          </h4>
                          {sub.note && (
                            <p className="text-[10px] text-brand-cream/60 italic mb-4 font-light">{sub.note}</p>
                          )}
                          <div className="space-y-4">
                            {sub.items.map((item, itemIdx) => (
                              <div key={itemIdx} className="group">
                                <div className="flex justify-between items-baseline mb-1">
                                  <span className="font-sans text-brand-cream font-medium group-hover:text-brand-gold transition-colors duration-200 text-sm">
                                    {item.name}
                                  </span>
                                  <div className="dark-menu-dot-leader" />
                                  {item.price ? (
                                    <span className="font-bold text-brand-gold text-sm flex-shrink-0">
                                      Rs. {item.price}
                                    </span>
                                  ) : item.prices ? (
                                    <span className="text-xs font-bold text-brand-gold flex-shrink-0">
                                      {Object.entries(item.prices)
                                        .map(([k, v]) => `${k}:${v}`)
                                        .join(" / ")}
                                    </span>
                                  ) : null}
                                </div>
                                {item.description && (
                                  <p className="text-[11px] text-brand-cream/55 font-light leading-relaxed">
                                    {item.description}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : 
                
                /* --- SEKUWA & GRILL TAB SPECIAL VISUAL LAYOUT --- */
                activeTab === "sekuwa" ? (
                  <div className="space-y-12">
                    <p className="text-brand-black/70 font-light text-sm sm:text-base italic max-w-3xl leading-relaxed">
                      &ldquo;Our signature skewered meats are seasoned with secret royal spices and slow-cooked over active wood charcoal fires for that distinct, smoky, rich flavor you won&rsquo;t find anywhere else.&rdquo;
                    </p>
                    
                    <div className="space-y-10">
                      {activeCategory.subCategories?.map((sub, idx) => (
                        <div key={idx} className="bg-brand-cream/40 p-6 sm:p-8 rounded-3xl border border-brand-black/5 shadow-inner">
                          <h4 className="font-serif text-brand-black font-extrabold text-xl mb-6 flex items-center gap-2 border-b border-brand-black/10 pb-3">
                            <Flame size={20} className="text-brand-gold" />
                            <span>{sub.title}</span>
                          </h4>
                          {sub.note && (
                            <p className="text-xs text-brand-black/60 italic mb-6 font-light">{sub.note}</p>
                          )}
                          
                          {/* Grid items */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {sub.items.map((item, itemIdx) => (
                              <div
                                key={itemIdx}
                                className={`p-5 rounded-2xl border transition-all duration-300 ${
                                  item.isSignature 
                                    ? "bg-white border-brand-gold shadow-md hover:shadow-lg" 
                                    : "bg-white/80 hover:bg-white border-brand-black/5"
                                }`}
                              >
                                <div className="flex justify-between items-baseline mb-2">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-serif font-black text-brand-black text-md">
                                      {item.name}
                                    </span>
                                    {item.isSignature && (
                                      <span className="bg-brand-gold/10 text-brand-gold text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full flex items-center gap-0.5">
                                        <Star size={8} fill="currentColor" />
                                        <span>Signature</span>
                                      </span>
                                    )}
                                  </div>
                                  
                                  {item.price && (
                                    <span className="font-bold text-brand-gold text-md flex-shrink-0">
                                      Rs. {item.price}
                                    </span>
                                  )}
                                </div>
                                
                                {item.prices && (
                                  <div className="flex gap-4 mt-2">
                                    {Object.entries(item.prices).map(([k, v]) => (
                                      <div key={k} className="bg-brand-cream px-3 py-1.5 rounded-lg border border-brand-black/5 flex flex-col items-center">
                                        <span className="text-[10px] text-brand-black/50 font-bold uppercase">{k}</span>
                                        <span className="text-xs font-bold text-brand-gold">Rs. {v}</span>
                                      </div>
                                    ))}
                                  </div>
                                )}
                                
                                {item.description && (
                                  <p className="text-xs text-brand-black/60 font-light mt-2 italic leading-relaxed">
                                    {item.description}
                                  </p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : 
                
                /* --- REGULAR MULTI-CUISINE CATEGORIES LAYOUT --- */
                (
                  <div className="space-y-10">
                    {/* Handle simple item array list */}
                    {activeCategory.items && activeCategory.items.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                        {activeCategory.items.map((item, idx) => (
                          <div key={idx} className="group">
                            <div className="flex justify-between items-baseline mb-1">
                              <span className="font-serif font-extrabold text-brand-black group-hover:text-brand-gold transition-colors duration-200">
                                {item.name}
                              </span>
                              <div className="menu-dot-leader" />
                              <span className="font-bold text-brand-gold flex-shrink-0">
                                Rs. {item.price}
                              </span>
                            </div>
                            {item.description && (
                              <p className="text-xs text-brand-black/60 font-light italic leading-relaxed">
                                {item.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Handle subcategories lists */}
                    {activeCategory.subCategories?.map((sub, idx) => (
                      <div key={idx} className="space-y-6">
                        <h4 className="font-serif text-brand-black font-extrabold text-lg border-b border-brand-black/10 pb-2 mb-4 tracking-wide">
                          {sub.title}
                        </h4>
                        {sub.note && (
                          <p className="text-xs text-brand-black/60 italic mb-4 font-light">{sub.note}</p>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                          {sub.items.map((item, itemIdx) => (
                            <div key={itemIdx} className="group">
                              <div className="flex justify-between items-baseline mb-1">
                                <span className="font-serif font-extrabold text-brand-black group-hover:text-brand-gold transition-colors duration-200">
                                  {item.name}
                                </span>
                                <div className="menu-dot-leader" />
                                {item.price ? (
                                  <span className="font-bold text-brand-gold flex-shrink-0">
                                    Rs. {item.price}
                                  </span>
                                ) : item.prices ? (
                                  <span className="text-xs font-bold text-brand-gold flex-shrink-0">
                                    {Object.entries(item.prices)
                                      .map(([k, v]) => `${k}: Rs.${v}`)
                                      .join(" / ")}
                                  </span>
                                ) : null}
                              </div>
                              {item.description && (
                                <p className="text-xs text-brand-black/60 font-light italic leading-relaxed">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
