import React, { useState } from 'react';
import { CheckCircle2, Award, ShieldAlert, HeartHandshake, Smile, BookOpenCheck } from 'lucide-react';

export default function AboutUs() {
  const [activeFeature, setActiveFeature] = useState<number | null>(null);

  const pillars = [
    {
      title: 'Qualified Teachers',
      desc: 'Native speakers and British Council-certified tutors with over a decade of teaching expertise.',
      icon: <Award className="w-5 h-5 text-blue-600 dark:text-blue-400" />
    },
    {
      title: 'Interactive Methods',
      desc: 'No dry lectures. We employ immersive dialogues, game-based learning, and speaking clubs.',
      icon: <Smile className="w-5 h-5 text-blue-600 dark:text-blue-400" />
    },
    {
      title: 'Small Class Sizes',
      desc: 'Strictly limited to 15 students per batch to guarantee individualized essay feedback and voice checks.',
      icon: <BookOpenCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
    },
    {
      title: 'Affordable Payments',
      desc: 'Transparent, budget-friendly structures with flexible interest-free monthly installment plans.',
      icon: <HeartHandshake className="w-5 h-5 text-blue-600 dark:text-blue-400" />
    }
  ];

  const stats = [
    { number: '1,000+', label: 'Successful Graduates' },
    { number: '12+', label: 'Specialized Courses' },
    { number: '95%', label: 'First-Attempt Exam Pass Rate' },
    { number: '8+ Years', label: 'Dedicated Pedagogy' }
  ];

  return (
    <div id="about-group-container">
      {/* About Main Section */}
      <section id="about" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left info panel */}
          <div id="about-info-col" className="flex flex-col">
            <span className="font-sans text-xs font-bold text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-3">
              The Trusted English Institute
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
              Empowering Students for Over 8 Academic Years
            </h2>
            <p className="font-sans text-slate-600 dark:text-slate-300 mb-10 leading-relaxed text-sm md:text-base">
              At Let's Talk English Academy, we don't just teach grammar rules—we cultivate the courage to speak. By blending traditional structural integrity with interactive speech clinics, we provide a welcoming pathway for students, teenagers, and senior working executives to express themselves globally.
            </p>

            {/* Pillars Interactive List */}
            <div id="about-pillars-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((pillar, idx) => (
                <div
                  id={`pillar-card-${idx}`}
                  key={idx}
                  onMouseEnter={() => setActiveFeature(idx)}
                  onMouseLeave={() => setActiveFeature(null)}
                  className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    activeFeature === idx
                      ? 'bg-blue-50/50 border-blue-200 shadow-sm dark:bg-blue-950/10 dark:border-blue-900/30'
                      : 'bg-transparent border-slate-100 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-100/50 dark:bg-slate-800 rounded-xl">
                      {pillar.icon}
                    </div>
                    <h4 className="font-display font-bold text-slate-800 dark:text-slate-200 text-sm">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-normal">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Bento Gallery Block */}
          <div id="about-bento-gallery" className="grid grid-cols-2 gap-4">
            
            {/* Column 1 */}
            <div className="space-y-4 pt-12">
              {/* Photo Box */}
              <div className="h-64 rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800 group relative">
                <img
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="Dynamic discussion between English learners"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJ_ebqPrJj2oyvhgC9OuYboPeX2Xr1p0iclzLzEhduXGvA68I4jUD1tUogNeTHaDTixdKmbD7P-EHoVdm_edc_vlHdtjsE3ymSct51W7xvG5U77r0byXcnmeUoGSmZk9qSXfWilBf2Xnusmvc7PPNPyfY2pIyywWWJalT_1cz4NYLKOY9ZJckA0CC0lmzWbQ11z4ihxoEF-vro_EZBX-YCVE0qkMQKAyTPIX2_7qKWbZuA5aeD_Mdo7qRBQreqc3ViOxEcM66Q"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Stat Support Counter Card */}
              <div className="h-44 bg-blue-600 dark:bg-blue-800 rounded-2xl flex flex-col items-center justify-center text-white p-6 text-center shadow-md shadow-blue-500/10">
                <span className="font-display text-4xl font-extrabold tracking-tight">100%</span>
                <p className="font-sans text-xs font-bold uppercase tracking-wider mt-2 opacity-90 leading-none">
                  Student Support
                </p>
                <p className="font-sans text-[10px] opacity-75 mt-2 leading-normal">
                  Dedicated counseling & daily feedback loops
                </p>
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-4">
              {/* Rating Card */}
              <div className="h-44 bg-amber-500 text-slate-950 rounded-2xl flex flex-col items-center justify-center p-6 text-center shadow-md shadow-amber-500/10">
                <span className="font-display text-4xl font-extrabold tracking-tight">A+</span>
                <p className="font-sans text-xs font-extrabold uppercase tracking-wider mt-2 leading-none">
                  Academic Rating
                </p>
                <p className="font-sans text-[10px] font-medium opacity-80 mt-2 leading-normal text-slate-900">
                  Accredited CEFR aligned syllabus
                </p>
              </div>

              {/* Photo Box */}
              <div className="h-64 rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800 group relative">
                <img
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt="Student study notebook area close up"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJySdWYoxmor43ShwgwRXLx2-qFMcOXTcsZXp-G8tpxCtcf88MKlb6tGChDc-LfVsr1rhyOFR0ElbMDAHPE8WQ1eG73wQY9X-mx4-DQ0ph6Pj6Y_sKq6QL9PZ5ltuJY7tGt-pDjOsRJ-gGc8AhCYsf21ttxmrn2FWFbSc_UvZMf3YUj0t7ttg5Wd71o1LKgE1KnULFmsED7vK41TPeRg7uI6QNzjnr9WqOO89RyNCSgv_xncEwWXaixybx_Ne1my2Ian4_gvfxPw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Stats Banner Section */}
      <section id="stats" className="py-16 bg-blue-700 dark:bg-slate-950 border-y border-blue-800 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div id="stats-inner-grid" className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, idx) => (
              <div id={`stat-box-${idx}`} key={idx} className="flex flex-col items-center">
                <span className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white">
                  {stat.number}
                </span>
                <span className="font-sans text-xs md:text-sm font-semibold text-blue-100 dark:text-slate-400 mt-2">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
