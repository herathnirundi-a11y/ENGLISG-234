import React, { useState, useMemo } from 'react';
import { FAQS } from '../data';
import { FAQItem } from '../types';
import { HelpCircle, ChevronDown, ChevronUp, Search, X } from 'lucide-react';

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const categories = ['All', 'General', 'Academic', 'Online', 'Admission'];

  const filteredFaqs = useMemo(() => {
    return FAQS.filter((faq) => {
      const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
      const matchesSearch =
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div id="faq-header" className="text-center mb-12">
          <span className="font-sans text-xs font-bold text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-3 block">
            Common Inquiries
          </span>
          <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-xs md:text-sm text-slate-500 dark:text-slate-400">
            Find immediate answers regarding course admissions, hybrid setups, or installment options.
          </p>
        </div>

        {/* Controls block */}
        <div id="faq-controls" className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-200/50 dark:border-slate-800/50 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Category Tabs */}
          <div id="faq-category-row" className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                id={`faq-cat-${cat}`}
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Mini Search */}
          <div id="faq-search-wrapper" className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
            <input
              id="faq-search-field"
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-8 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
            />
            {searchQuery && (
              <button
                id="clear-faq-search"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>

        {/* FAQ Accordions Grid */}
        <div id="faq-accordion-list" className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                id={`faq-accordion-${faq.id}`}
                key={faq.id}
                className="bg-white dark:bg-slate-900 border border-slate-200/55 dark:border-slate-800/40 rounded-2xl overflow-hidden shadow-sm transition-all"
              >
                <button
                  id={`faq-btn-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50/50 dark:hover:bg-slate-850/20 transition-colors"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <HelpCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                    <span className="font-display font-bold text-slate-800 dark:text-slate-200 text-sm">
                      {faq.question}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div id={`faq-panel-${faq.id}`} className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800/50">
                    <p className="font-sans text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {faq.answer}
                    </p>
                    <span className="font-sans text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider mt-4 inline-block">
                      Category: {faq.category}
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div id="faq-no-results" className="bg-white dark:bg-slate-900 rounded-2xl p-12 text-center border border-slate-150">
              <span className="font-sans text-xs text-slate-400">
                No matching queries found. Try broadening your keywords.
              </span>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
