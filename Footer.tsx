import React from 'react';
import { School, Facebook, Youtube, Map, PhoneCall, HelpCircle } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="bg-slate-900 text-white pt-20 pb-10 border-t border-slate-800 relative transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Logo and About bio */}
          <div id="footer-bio-col" className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <img
                referrerPolicy="no-referrer"
                className="h-10 w-10 object-contain rounded-xl border border-white/10"
                alt="Let's Talk English Academy Official Logo"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoOwy4G7VjddX4P-a1lP8_g4LE2dPIDLguAaACvMVnETy4FIDrU3sYO44SAwv_YAKmzSSqPtWXQBvhZIr-7CppYFTZ4Q-8kRXnxclXvj3s5Dm22kA6T61Hj1v359iNbP8acWnSU6IvNnLTKqrSno3d4LHD0ZQAei25OTI_VomJ8_McXyzEDoBdggsY72saf1vFM5QVgwv2WCHnVqX0gW3fnWuUG4lrhzdoYKlCqPOeDIhrOrPgGEs3mrDVBF94iDFF3nz9LqAZkg"
              />
              <div className="flex flex-col">
                <span className="font-display font-black text-sm tracking-tight leading-none uppercase text-white">
                  Let's Talk
                </span>
                <span className="font-sans text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none mt-1">
                  English Academy
                </span>
              </div>
            </div>
            
            <p className="font-sans text-xs text-slate-400 leading-relaxed mb-6">
              Empolying world-class standards, interactive speech clinics, and exam preparation programs to empower student communication since 2016.
            </p>

            {/* Social handles */}
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors text-slate-300 hover:text-white border border-slate-700"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-red-600 transition-colors text-slate-300 hover:text-white border border-slate-700"
              >
                <Youtube className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-extrabold text-xs uppercase tracking-widest mb-6 text-slate-300">
              Training Programs
            </h4>
            <ul className="space-y-3 font-sans text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-blue-400 hover:underline underline-offset-4 cursor-pointer text-left">
                  Spoken English Courses
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-blue-400 hover:underline underline-offset-4 cursor-pointer text-left">
                  Syllabus Academic English
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-blue-400 hover:underline underline-offset-4 cursor-pointer text-left">
                  IELTS Band Exam Prep
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-blue-400 hover:underline underline-offset-4 cursor-pointer text-left">
                  Kids English Phonics
                </button>
              </li>
            </ul>
          </div>

          {/* Useful resources */}
          <div>
            <h4 className="font-display font-extrabold text-xs uppercase tracking-widest mb-6 text-slate-300">
              Student Resources
            </h4>
            <ul className="space-y-3 font-sans text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigate('placement')} className="hover:text-blue-400 hover:underline underline-offset-4 cursor-pointer text-left">
                  Placement level test
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('faq')} className="hover:text-blue-400 hover:underline underline-offset-4 cursor-pointer text-left">
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <a href="#about" className="hover:text-blue-400 hover:underline underline-offset-4">
                  Terms of Enrollment
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-blue-400 hover:underline underline-offset-4">
                  Privacy Policy rules
                </a>
              </li>
            </ul>
          </div>

          {/* Locations and Contacts */}
          <div>
            <h4 className="font-display font-extrabold text-xs uppercase tracking-widest mb-6 text-slate-300">
              Central branch
            </h4>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-center h-32 text-center text-slate-400">
              <div className="flex flex-col items-center">
                <Map className="w-6 h-6 text-blue-500 mb-2" />
                <span className="font-sans text-[10px] uppercase font-bold text-slate-400 block tracking-wider leading-none">
                  Colombo, Sri Lanka
                </span>
                <span className="font-sans text-[9px] text-slate-500 block mt-1 leading-none">
                  Primary operations center
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* copyright info bottom */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 border-t border-slate-800 text-center relative z-10">
          <p className="font-sans text-slate-500 text-xs">
            © {currentYear} Let's Talk English Academy. All rights reserved. Registered Educational Institute Sri Lanka.
          </p>
        </div>
      </footer>

      {/* Floating support buttons: WhatsApp */}
      <a
        id="floating-whatsapp-trigger"
        href="https://wa.me/94771234567"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[100] w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all"
        aria-label="Connect via WhatsApp"
      >
        {/* Simple speech chat bubble icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-6 h-6"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </a>
    </>
  );
}
