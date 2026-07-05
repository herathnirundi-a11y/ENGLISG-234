import React, { useState, useMemo } from 'react';
import { COURSES } from '../data';
import { Course } from '../types';
import {
  BookOpen,
  GraduationCap,
  MessageSquare,
  Award,
  Sparkles,
  Briefcase,
  Calendar,
  Clock,
  DollarSign,
  Filter,
  Search,
  ChevronRight,
  Calculator,
  Percent,
  CheckCircle2,
  X
} from 'lucide-react';

interface CourseExplorerProps {
  onEnroll: (course: Course) => void;
}

export default function CourseExplorer({ onEnroll }: CourseExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedAge, setSelectedAge] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Installment Calculator States
  const [calcCourseId, setCalcCourseId] = useState<string>(COURSES[0].id);
  const [calcPlan, setCalcPlan] = useState<'full' | 'installments'>('full');

  // Find selected course for the calculator
  const calcCourse = useMemo(() => {
    return COURSES.find(c => c.id === calcCourseId) || COURSES[0];
  }, [calcCourseId]);

  // Installment calculations
  const calculatorResults = useMemo(() => {
    const basePrice = calcCourse.price;
    if (calcPlan === 'full') {
      const discount = basePrice * 0.10; // 10% discount for full payment
      const finalPrice = basePrice - discount;
      return {
        original: basePrice,
        discount,
        final: finalPrice,
        monthly: finalPrice,
        installmentsCount: 1,
        frequency: 'One-time'
      };
    } else {
      // 3 Monthly installments (no discount, slight administrative addition of $5 total)
      const finalPrice = basePrice + 6;
      const monthly = finalPrice / 3;
      return {
        original: basePrice,
        discount: 0,
        final: finalPrice,
        monthly,
        installmentsCount: 3,
        frequency: 'Per Month'
      };
    }
  }, [calcCourse, calcPlan]);

  const categories = ['All', 'School Support', 'General English', 'Core English', 'International Exams'];
  const ageGroups = ['All', 'Kids', 'Teens', 'Adults'];

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
      
      let matchesAge = true;
      if (selectedAge !== 'All') {
        const lowerAudience = course.audience.toLowerCase();
        if (selectedAge === 'Kids') {
          matchesAge = lowerAudience.includes('kid') || lowerAudience.includes('children');
        } else if (selectedAge === 'Teens') {
          matchesAge = lowerAudience.includes('teen');
        } else if (selectedAge === 'Adults') {
          matchesAge = lowerAudience.includes('adult') || lowerAudience.includes('professional');
        }
      }

      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.modules.some(mod => mod.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesAge && matchesSearch;
    });
  }, [selectedCategory, selectedAge, searchQuery]);

  const getCourseIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare':
        return <MessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      case 'Award':
        return <Award className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      case 'Briefcase':
        return <Briefcase className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
      default:
        return <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />;
    }
  };

  return (
    <section id="courses" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Course Header */}
        <div id="courses-header" className="text-center mb-16">
          <span className="font-sans text-xs font-bold text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-3 block">
            Specialized English Programs
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Our Interactive Curriculums
          </h2>
          <p className="font-sans text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-sm md:text-base">
            Find the perfect learning pathway designed specifically for your academic grades, fluency confidence, or international immigration goals.
          </p>
        </div>

        {/* Filters and Search Bar Container */}
        <div id="courses-filters-row" className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-200/50 dark:border-slate-800/50 mb-12 flex flex-col gap-6">
          
          {/* Top filter row: Search and category */}
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div id="search-input-wrapper" className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                id="course-search-field"
                type="text"
                placeholder="Search subjects, syllables, keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-800 dark:text-slate-100"
              />
              {searchQuery && (
                <button
                  id="clear-search-btn"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Age Group Badges */}
            <div id="age-filters" className="flex items-center gap-2 flex-wrap">
              <span className="font-sans text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Age:</span>
              {ageGroups.map((age) => (
                <button
                  id={`age-btn-${age}`}
                  key={age}
                  onClick={() => setSelectedAge(age)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedAge === age
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/10'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {age}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div id="category-filters" className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none flex-wrap">
            <span className="font-sans text-xs font-bold text-slate-400 uppercase tracking-wider mr-2 hidden sm:inline">Category:</span>
            {categories.map((cat) => (
              <button
                id={`cat-btn-${cat.replace(/\s+/g, '-')}`}
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Course Catalog Grid */}
        <div id="courses-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredCourses.map((course) => (
            <div
              id={`course-card-${course.id}`}
              key={course.id}
              className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/40 dark:border-slate-800/20 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Header Box */}
              <div className="p-6 pb-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center">
                    {getCourseIcon(course.icon)}
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 font-sans text-[10px] font-bold uppercase tracking-wider">
                    {course.category}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-slate-900 dark:text-white text-lg mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {course.title}
                </h3>

                <p className="font-sans text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4">
                  {course.description}
                </p>

                {/* Meta list */}
                <div className="space-y-2 border-y border-slate-100 dark:border-slate-800 py-3 mb-4">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-blue-500" />
                    <span className="font-sans text-[11px] font-medium">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                    <span className="font-sans text-[11px] font-medium line-clamp-1">{course.schedule}</span>
                  </div>
                </div>

                {/* Syllabus Modules Breakdown Accordion preview */}
                <div className="mb-6">
                  <h5 className="font-display font-bold text-slate-700 dark:text-slate-300 text-xs mb-2 uppercase tracking-wide">
                    Syllabus Highlights:
                  </h5>
                  <ul className="space-y-1.5">
                    {course.modules.slice(0, 3).map((mod, index) => (
                      <li key={index} className="flex items-start gap-1.5 text-slate-600 dark:text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                        <span className="font-sans text-[11px] leading-tight line-clamp-1">{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Box */}
              <div className="p-6 pt-0 bg-slate-50/50 dark:bg-slate-800/20 border-t border-slate-100 dark:border-slate-800/50 mt-auto">
                <div className="flex items-center justify-between mb-4 mt-4">
                  <div className="flex flex-col">
                    <span className="font-sans text-[10px] text-slate-400 line-through">
                      ${course.originalPrice}
                    </span>
                    <span className="font-display font-black text-slate-900 dark:text-white text-xl">
                      ${course.price}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-sans text-[10px] bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      {course.ageGroup}
                    </span>
                  </div>
                </div>

                <button
                  id={`enroll-btn-${course.id}`}
                  onClick={() => onEnroll(course)}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md shadow-blue-500/10 active:scale-95 transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Apply & Enroll</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}

          {filteredCourses.length === 0 && (
            <div id="no-courses-found" className="col-span-full bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-150 dark:border-slate-800">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4 animate-bounce" />
              <h4 className="font-display font-extrabold text-slate-800 dark:text-slate-100 text-lg mb-2">No Courses Found</h4>
              <p className="font-sans text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Try clearing your keywords search query or adjusting your filters to find suitable training pathways.
              </p>
            </div>
          )}
        </div>

        {/* Installment Planner Bento Calculator Widget */}
        <div id="installment-calculator-section" className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
          {/* Decorative gradients */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Calculator Left Details */}
            <div className="flex flex-col">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 text-blue-300 rounded-lg text-xs font-bold uppercase tracking-wider mb-4 w-fit border border-blue-500/30">
                <Calculator className="w-3.5 h-3.5" />
                <span>Smart Fee Estimator</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-extrabold mb-4 leading-tight">
                Plan Your Education Budget
              </h3>
              <p className="font-sans text-slate-400 text-sm leading-relaxed mb-6">
                Calculate installment plans, early-bird discounts, and course bundles dynamically. At Let's Talk Academy, we make premium educational coaching highly affordable.
              </p>

              {/* Trust markers */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="font-sans text-xs text-slate-300">0% Interest rates on all monthly installments</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="font-sans text-xs text-slate-300">Extra 10% Cash Discount for single up-front settlement</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="font-sans text-xs text-slate-300">No hidden library deposits or admission taxes</span>
                </div>
              </div>
            </div>

            {/* Calculator Control Panel (Right) */}
            <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-6 md:p-8 flex flex-col shadow-inner">
              
              {/* Select course drop down */}
              <div className="mb-6">
                <label className="block font-sans text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Select Desired Program:
                </label>
                <select
                  id="calc-course-selector"
                  value={calcCourseId}
                  onChange={(e) => setCalcCourseId(e.target.value)}
                  className="w-full p-3.5 bg-slate-900 border border-slate-700 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-200"
                >
                  {COURSES.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.title} (${c.price})
                    </option>
                  ))}
                </select>
              </div>

              {/* Payment plan toggler */}
              <div className="mb-8">
                <label className="block font-sans text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Choose Payment Structure:
                </label>
                <div className="grid grid-cols-2 gap-3 bg-slate-900 p-1 rounded-xl border border-slate-700">
                  <button
                    id="calc-plan-full"
                    type="button"
                    onClick={() => setCalcPlan('full')}
                    className={`py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      calcPlan === 'full'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Full Upfront (-10%)
                  </button>
                  <button
                    id="calc-plan-installments"
                    type="button"
                    onClick={() => setCalcPlan('installments')}
                    className={`py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      calcPlan === 'installments'
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    3 Inst. Plan
                  </button>
                </div>
              </div>

              {/* Display Calculations */}
              <div className="border-t border-slate-700/80 pt-6 space-y-4">
                {calcPlan === 'full' ? (
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Base Course Price</span>
                    <span className="font-semibold text-slate-300">${calculatorResults.original}</span>
                  </div>
                ) : null}

                {calculatorResults.discount > 0 && (
                  <div className="flex items-center justify-between text-xs text-emerald-400">
                    <span className="flex items-center gap-1">
                      <Percent className="w-3.5 h-3.5" />
                      10% Upfront Discount
                    </span>
                    <span className="font-bold">-${calculatorResults.discount.toFixed(0)}</span>
                  </div>
                )}

                {calcPlan === 'installments' && (
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Total Bill (with administrative cap)</span>
                    <span className="font-semibold text-slate-300">${calculatorResults.final}</span>
                  </div>
                )}

                <div className="flex items-end justify-between border-t border-slate-700/50 pt-4">
                  <div className="flex flex-col">
                    <span className="font-sans text-xs text-slate-400">
                      {calculatorResults.installmentsCount > 1
                        ? `Each Installment (x${calculatorResults.installmentsCount})`
                        : 'One-time Payment'}
                    </span>
                    <span className="font-display font-black text-3xl text-white mt-1">
                      ${calculatorResults.monthly.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-sans text-[10px] bg-blue-500/10 text-blue-300 px-3 py-1 rounded-full font-bold uppercase tracking-wider border border-blue-500/20">
                      {calculatorResults.frequency}
                    </span>
                  </div>
                </div>

                <button
                  id="calc-apply-cta"
                  onClick={() => onEnroll(calcCourse)}
                  className="w-full mt-6 py-3.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-blue-500/10 transition-all active:scale-95 cursor-pointer"
                >
                  Apply with this Plan
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
