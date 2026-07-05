import React, { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const activeTest = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative quotes graphic behind */}
      <div className="absolute right-12 top-12 text-slate-200/50 dark:text-slate-800/10 pointer-events-none">
        <Quote className="w-48 h-48" />
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="font-sans text-xs font-bold text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-3 block">
            Alumni Success Stories
          </span>
          <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
            What Our Students Say
          </h2>
        </div>

        {/* Carousel Container */}
        <div id="testimonial-slider-card" className="glass-card rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200/50 dark:border-slate-800/50 relative">
          
          <div className="flex flex-col items-center text-center">
            {/* Avatar icon */}
            <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-slate-800 flex items-center justify-center text-3xl shadow-sm mb-6 border-2 border-white dark:border-slate-700">
              {activeTest.image}
            </div>

            {/* Stars rating */}
            <div className="flex items-center gap-1 mb-6">
              {[...Array(activeTest.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
              ))}
            </div>

            {/* Quote comment */}
            <blockquote className="font-sans text-slate-700 dark:text-slate-300 text-sm md:text-base leading-relaxed italic mb-8 max-w-2xl">
              " {activeTest.text} "
            </blockquote>

            {/* Student bio details */}
            <h4 className="font-display font-extrabold text-slate-900 dark:text-white text-sm">
              {activeTest.name}
            </h4>
            <p className="font-sans text-[11px] text-slate-400 mt-1 leading-none uppercase tracking-wider">
              {activeTest.role}
            </p>
          </div>

          {/* Slider Controllers */}
          <div className="flex items-center justify-between absolute top-1/2 -translate-y-1/2 left-4 right-4 md:-left-6 md:-right-6 pointer-events-none">
            <button
              id="testimonial-prev-btn"
              onClick={handlePrev}
              className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 shadow-md transition-all active:scale-90 pointer-events-auto cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              id="testimonial-next-btn"
              onClick={handleNext}
              className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 shadow-md transition-all active:scale-90 pointer-events-auto cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dot paginations indicator */}
          <div className="flex items-center justify-center gap-1.5 mt-8">
            {TESTIMONIALS.map((_, idx) => (
              <button
                id={`testimonial-dot-${idx}`}
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx ? 'w-4 bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
