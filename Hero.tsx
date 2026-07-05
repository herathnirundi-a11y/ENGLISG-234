import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, PlayCircle, Star } from 'lucide-react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="home"
      className="relative pt-32 pb-24 overflow-hidden min-h-[90vh] flex items-center bg-slate-50 dark:bg-slate-950 transition-colors duration-300"
    >
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 dark:bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-amber-400/5 dark:bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left text block */}
        <motion.div
          id="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col items-start"
        >
          {/* Badge */}
          <div
            id="hero-badge"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 font-sans text-xs font-bold tracking-wider uppercase mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Premium Language Academy</span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight mb-6">
            Master English with <span className="text-blue-600 dark:text-blue-400 italic">Confidence</span>
          </h1>

          {/* Slogan details */}
          <p className="font-sans text-base md:text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-xl leading-relaxed">
            Develop your speaking fluency, advanced grammar, and professional communication skills in a student-centered environment designed for academic and corporate success.
          </p>

          {/* Core metrics floating inside Hero */}
          <div id="hero-metrics-grid" className="flex items-center gap-6 mb-8 flex-wrap">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span className="font-sans text-xs font-semibold text-slate-700 dark:text-slate-300">ISO 9001 Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              <span className="font-sans text-xs font-semibold text-slate-700 dark:text-slate-300">4.9/5 Rating (1,000+ Alumni)</span>
            </div>
          </div>

          {/* CTAs */}
          <div id="hero-cta-group" className="flex flex-wrap gap-4 w-full sm:w-auto">
            <button
              id="hero-test-cta"
              onClick={() => onNavigate('placement')}
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold rounded-xl shadow-lg shadow-blue-500/20 active:scale-98 transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Take Level Test</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              id="hero-courses-cta"
              onClick={() => onNavigate('courses')}
              className="w-full sm:w-auto px-8 py-4 border-2 border-slate-300 hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:hover:border-blue-400 dark:hover:text-blue-400 text-slate-700 dark:text-slate-200 font-sans font-bold rounded-xl active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore Programs</span>
            </button>
          </div>
        </motion.div>

        {/* Right Illustration card */}
        <motion.div
          id="hero-illustration-wrapper"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="relative lg:ml-auto w-full max-w-lg"
        >
          {/* Frosted card container */}
          <div className="glass-card rounded-3xl p-4 relative overflow-hidden shadow-2xl border border-slate-200/40 dark:border-slate-800/20">
            <img
              referrerPolicy="no-referrer"
              className="w-full h-auto rounded-2xl object-cover"
              alt="Diverse group of student scholars with a teacher holding interactive English lessons"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9vo5yho_tVCFf4E_npuoknRCPTzmr06wzhnj3NHlQQtQQC9YcCXH-h-KquJDdx8vOa3Bzi33clewrdEiaXO_NubXNVQt0Lm1xgTNLyvrgkLSccmRnyCAhwwujLjQHZtwl76713eutbc_S81Bm91xc60mLM4OL0Z_7LMQ8JwT8Z7iKeQ_pFPe3Jjr9mnMt7m45HAlN-Z4DShKd_nMiaW3uCXWBJC6u42eT5P8-XDwEQks3FEvAPPgUqprHp0W5VQuHza32SuGa2Q"
            />
          </div>

          {/* Floating interactive achievement chip */}
          <motion.div
            id="floating-chip-1"
            initial={{ y: 15 }}
            animate={{ y: -15 }}
            transition={{ duration: 4, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-4 shadow-xl flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold">
              CEFR
            </div>
            <div>
              <p className="font-sans text-[10px] text-slate-500 dark:text-slate-400 leading-none">Suggested Course Pathways</p>
              <h4 className="font-display font-extrabold text-slate-800 dark:text-slate-100 text-sm mt-1">A1 to C2 Curriculums</h4>
            </div>
          </motion.div>

          {/* Floating interactive enrollment statistics */}
          <motion.div
            id="floating-chip-2"
            initial={{ y: -10 }}
            animate={{ y: 10 }}
            transition={{ duration: 3.5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            className="absolute -top-6 -right-6 bg-blue-600 text-white rounded-2xl p-4 shadow-xl flex items-center gap-3 border border-blue-500/30"
          >
            <div className="flex flex-col text-right">
              <span className="font-sans text-[10px] opacity-80 leading-none">Active Admissions</span>
              <span className="font-display font-extrabold text-sm mt-1">Intake Open</span>
            </div>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
