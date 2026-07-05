import React, { useState, useMemo } from 'react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';
import { Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = ['All', 'Classroom', 'Graduation', 'Activity', 'Study Setup'];

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const handleOpenLightbox = (item: GalleryItem) => {
    const originalIndex = GALLERY_ITEMS.findIndex(g => g.id === item.id);
    if (originalIndex !== -1) {
      setLightboxIndex(originalIndex);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! === 0 ? GALLERY_ITEMS.length - 1 : prev! - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! === GALLERY_ITEMS.length - 1 ? 0 : prev! + 1));
  };

  return (
    <section id="gallery" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div id="gallery-header" className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="flex flex-col">
            <span className="font-sans text-xs font-bold text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-3 block">
              Life at Academy
            </span>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              Vibrant Academic Culture
            </h2>
            <p className="font-sans text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1">
              A glimpse into our classrooms, annual graduation stages, and student presentations.
            </p>
          </div>

          {/* Filter Pills */}
          <div id="gallery-filters" className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {filters.map((f) => (
              <button
                id={`gal-filter-${f.replace(/\s+/g, '-')}`}
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeFilter === f
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Columns Layout */}
        <div id="gallery-masonry" className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <div
              id={`gal-card-${item.id}`}
              key={item.id}
              onClick={() => handleOpenLightbox(item)}
              className="break-inside-avoid bg-slate-50 dark:bg-slate-800 rounded-3xl overflow-hidden group shadow-md border border-slate-100 dark:border-slate-850 cursor-pointer relative"
            >
              <img
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                alt={item.title}
                src={item.image}
              />
              {/* Eye hover overlay */}
              <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-350">
                <div className="p-3 bg-white/20 text-white rounded-full border border-white/20">
                  <Eye className="w-5 h-5" />
                </div>
              </div>

              {/* Title Card Overlay bottom */}
              <div className="absolute bottom-0 left-0 w-full p-5 bg-gradient-to-t from-slate-950/80 to-slate-950/0 text-white translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <span className="font-sans text-[9px] bg-blue-500/80 text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider mb-2 inline-block">
                  {item.category}
                </span>
                <h4 className="font-display font-bold text-sm">{item.title}</h4>
                <p className="font-sans text-[10px] text-slate-300 mt-1 line-clamp-1 leading-normal">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxIndex !== null && (
          <div
            id="lightbox-backdrop"
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col justify-between p-6"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Header info */}
            <div className="flex items-center justify-between text-white relative z-10">
              <div className="flex flex-col">
                <span className="font-sans text-[9px] bg-blue-600 px-3 py-1 rounded-full font-bold uppercase tracking-wider w-fit">
                  {GALLERY_ITEMS[lightboxIndex].category}
                </span>
                <h3 className="font-display font-extrabold text-base md:text-lg mt-2">
                  {GALLERY_ITEMS[lightboxIndex].title}
                </h3>
              </div>
              <button
                id="close-lightbox-btn"
                onClick={() => setLightboxIndex(null)}
                className="p-3 rounded-full hover:bg-white/10 text-white transition-all cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Core Image slider container */}
            <div className="relative flex-1 flex items-center justify-center py-6">
              <button
                id="lightbox-prev-btn"
                onClick={handlePrev}
                className="absolute left-4 p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 text-white cursor-pointer z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <img
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[70vh] rounded-2xl object-contain shadow-2xl border border-white/10"
                alt={GALLERY_ITEMS[lightboxIndex].title}
                src={GALLERY_ITEMS[lightboxIndex].image}
              />

              <button
                id="lightbox-next-btn"
                onClick={handleNext}
                className="absolute right-4 p-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 text-white cursor-pointer z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom details description */}
            <div className="text-center text-slate-400 max-w-md mx-auto mb-4 relative z-10">
              <p className="font-sans text-xs md:text-sm leading-relaxed">
                {GALLERY_ITEMS[lightboxIndex].description}
              </p>
              <span className="font-sans text-[10px] text-slate-500 mt-2 block">
                Image {lightboxIndex + 1} of {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
