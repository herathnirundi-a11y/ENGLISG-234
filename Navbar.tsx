import React, { useState, useEffect } from 'react';
import { School, Menu, X, Moon, Sun, User, UserCheck } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  studentName: string | null;
  onOpenPortal: () => void;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  darkMode,
  setDarkMode,
  studentName,
  onOpenPortal
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'courses', label: 'Courses' },
    { id: 'placement', label: 'Placement Test' },
    { id: 'gallery', label: 'Life at Academy' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    setIsMobileOpen(false);
    
    // Smooth scroll to element if we are on the home view
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'h-16 bg-white/90 dark:bg-slate-900/90 shadow-md border-b border-slate-200/50 dark:border-slate-800/50 backdrop-blur-md'
            : 'h-20 bg-slate-50/50 dark:bg-slate-950/50 border-b border-transparent backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <div
            id="nav-logo"
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <School className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-sm md:text-base font-extrabold tracking-tight text-blue-600 dark:text-blue-400 uppercase leading-none">
                Let's Talk
              </span>
              <span className="font-sans text-[10px] md:text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase leading-none mt-1">
                English Academy
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div id="desktop-links" className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                id={`nav-link-${item.id}`}
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-1 py-2 font-sans text-sm font-semibold transition-colors ${
                  currentTab === item.id
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                {item.label}
                {currentTab === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Controls & Portal Link */}
          <div id="navbar-controls" className="hidden lg:flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>

            {/* Student Dashboard Portal Button */}
            <button
              id="student-portal-btn"
              onClick={onOpenPortal}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm transition-all hover:shadow hover:scale-[1.02] active:scale-95 ${
                studentName
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/50'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-500/10'
              }`}
            >
              {studentName ? (
                <>
                  <UserCheck className="w-4 h-4 animate-pulse" />
                  <span>Dashboard ({studentName.split(' ')[0]})</span>
                </>
              ) : (
                <>
                  <User className="w-4 h-4" />
                  <span>Student Portal</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div id="mobile-controls-row" className="flex items-center gap-2 lg:hidden">
            {/* Theme Toggle */}
            <button
              id="theme-toggle-mobile"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Dashboard shortcut for mobile */}
            <button
              id="mobile-portal-shortcut"
              onClick={onOpenPortal}
              className="p-2 rounded-xl bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Hamburger menu */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsMobileOpen(true)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-300"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer-overlay"
        className={`fixed inset-0 z-50 transition-all duration-300 bg-black/60 backdrop-blur-sm lg:hidden ${
          isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileOpen(false)}
      >
        <div
          id="mobile-drawer-body"
          className={`fixed inset-y-0 left-0 w-80 bg-white dark:bg-slate-900 shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 ease-out ${
            isMobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            {/* Drawer Header */}
            <div id="drawer-header" className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                  <School className="w-4 h-4" />
                </div>
                <span className="font-display font-extrabold text-slate-900 dark:text-white uppercase text-sm tracking-tight">
                  LET'S TALK ENGLISH
                </span>
              </div>
              <button
                id="close-drawer-btn"
                onClick={() => setIsMobileOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation links inside mobile drawer */}
            <div id="drawer-links" className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  id={`drawer-link-${item.id}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-sans text-sm font-semibold transition-all ${
                    currentTab === item.id
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Drawer Footer with Portal shortcut */}
          <div id="drawer-footer" className="mt-auto border-t border-slate-100 dark:border-slate-800 pt-6">
            <button
              id="drawer-portal-action-btn"
              onClick={() => {
                setIsMobileOpen(false);
                onOpenPortal();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-md shadow-blue-500/10 hover:bg-blue-700"
            >
              <User className="w-4 h-4" />
              <span>{studentName ? 'View Dashboard' : 'Open Student Portal'}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
