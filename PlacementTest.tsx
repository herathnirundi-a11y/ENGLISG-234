import React, { useState, useMemo } from 'react';
import { PLACEMENT_QUESTIONS } from '../data';
import { TestResult, TestQuestion } from '../types';
import {
  Play,
  Check,
  X,
  ChevronRight,
  Sparkles,
  Award,
  RotateCcw,
  BookOpen,
  Printer,
  ChevronLeft,
  User,
  Heart
} from 'lucide-react';

interface PlacementTestProps {
  onSaveResult: (result: TestResult) => void;
  onNavigateToCourses: () => void;
}

export default function PlacementTest({ onSaveResult, onNavigateToCourses }: PlacementTestProps) {
  const [testState, setTestState] = useState<'intro' | 'quiz' | 'explanation' | 'result'>('intro');
  const [studentName, setStudentName] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  
  // Track categories scores
  const [categoryCorrect, setCategoryCorrect] = useState<{ Grammar: number; Vocabulary: number; Comprehension: number }>({
    Grammar: 0,
    Vocabulary: 0,
    Comprehension: 0
  });

  const activeQuestion: TestQuestion = useMemo(() => {
    return PLACEMENT_QUESTIONS[currentQuestionIndex];
  }, [currentQuestionIndex]);

  const handleStartTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) return;
    setTestState('quiz');
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCategoryCorrect({ Grammar: 0, Vocabulary: 0, Comprehension: 0 });
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return; // Answer locked
    setSelectedOption(idx);
    setTestState('explanation');
  };

  const handleNext = () => {
    // Process current score
    const isCorrect = selectedOption === activeQuestion.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      setCategoryCorrect((prev) => ({
        ...prev,
        [activeQuestion.category]: prev[activeQuestion.category] + 1
      }));
    }

    // Proceed or end
    if (currentQuestionIndex < PLACEMENT_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setTestState('quiz');
    } else {
      // Finalize result
      const finalScore = score + (isCorrect ? 1 : 0);
      const total = PLACEMENT_QUESTIONS.length;
      
      let finalLevel: TestResult['level'] = 'Beginner (A1)';
      if (finalScore >= 4 && finalScore <= 5) {
        finalLevel = 'Elementary (A2)';
      } else if (finalScore >= 6 && finalScore <= 7) {
        finalLevel = 'Intermediate (B1)';
      } else if (finalScore >= 8 && finalScore <= 9) {
        finalLevel = 'Upper Intermediate (B2)';
      } else if (finalScore === 10) {
        finalLevel = 'Advanced (C1/C2)';
      }

      const resultPayload: TestResult = {
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        score: finalScore,
        totalQuestions: total,
        level: finalLevel,
        scoreBreakdown: {
          Grammar: categoryCorrect.Grammar + (activeQuestion.category === 'Grammar' && isCorrect ? 1 : 0),
          Vocabulary: categoryCorrect.Vocabulary + (activeQuestion.category === 'Vocabulary' && isCorrect ? 1 : 0),
          Comprehension: categoryCorrect.Comprehension + (activeQuestion.category === 'Comprehension' && isCorrect ? 1 : 0)
        },
        certifiedName: studentName
      };

      onSaveResult(resultPayload);
      setTestState('result');
    }
  };

  const handleReset = () => {
    setTestState('intro');
    setStudentName('');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="placement" className="py-24 bg-slate-100 dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        
        {/* Entrance State: Name logger & Intro details */}
        {testState === 'intro' && (
          <div id="test-intro-box" className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-3xl p-8 md:p-12 shadow-sm text-center">
            <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 flex items-center justify-center mx-auto mb-6">
              <Award className="w-8 h-8" />
            </div>
            
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
              English Placement Evaluation
            </h2>
            <p className="font-sans text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-lg mx-auto mb-8 leading-relaxed">
              Find your CEFR English grade (A1 to C2) in 10 minutes. This structured test evaluates grammar syntax, vocabulary usage, and text comprehension.
            </p>

            {/* Form */}
            <form onSubmit={handleStartTest} className="max-w-md mx-auto flex flex-col gap-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  id="placement-name-input"
                  type="text"
                  required
                  placeholder="Enter your full name for the certificate..."
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
                />
              </div>

              <button
                id="start-test-btn"
                type="submit"
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold rounded-xl shadow-md shadow-blue-500/10 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start Evaluation</span>
                <Play className="w-4 h-4 fill-current" />
              </button>
            </form>
          </div>
        )}

        {/* Quiz & Explanation States */}
        {(testState === 'quiz' || testState === 'explanation') && (
          <div id="test-quiz-box" className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-3xl shadow-sm overflow-hidden">
            
            {/* Progress tracker */}
            <div id="quiz-header" className="bg-slate-50 dark:bg-slate-800/40 px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="font-sans text-xs font-bold text-slate-400 uppercase tracking-wider">
                Question {currentQuestionIndex + 1} of {PLACEMENT_QUESTIONS.length}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-sans text-[10px] font-bold uppercase tracking-wider">
                {activeQuestion.category} • {activeQuestion.difficulty}
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5">
              <div
                className="bg-blue-600 h-1.5 transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / PLACEMENT_QUESTIONS.length) * 100}%` }}
              />
            </div>

            {/* Body */}
            <div className="p-8">
              <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg md:text-xl mb-6">
                {activeQuestion.text}
              </h3>

              {/* Options list */}
              <div className="space-y-3">
                {activeQuestion.options.map((option, idx) => {
                  let optionStyle = 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300';
                  let icon = null;

                  if (selectedOption !== null) {
                    if (idx === activeQuestion.correctAnswer) {
                      // Correct option
                      optionStyle = 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-400';
                      icon = <Check className="w-4 h-4 text-emerald-500 shrink-0" />;
                    } else if (idx === selectedOption) {
                      // Selected wrong option
                      optionStyle = 'bg-red-50 dark:bg-red-950/20 border-red-300 dark:border-red-900/50 text-red-800 dark:text-red-400';
                      icon = <X className="w-4 h-4 text-red-500 shrink-0" />;
                    } else {
                      optionStyle = 'opacity-50 border-slate-200 dark:border-slate-800 text-slate-400';
                    }
                  }

                  return (
                    <button
                      id={`opt-btn-${idx}`}
                      key={idx}
                      disabled={selectedOption !== null}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border text-left text-sm font-medium transition-all ${optionStyle}`}
                    >
                      <span>{option}</span>
                      {icon}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Panel */}
              {testState === 'explanation' && (
                <div id="quiz-explanation-panel" className="mt-8 p-6 bg-blue-50/50 dark:bg-slate-800/40 border border-blue-100 dark:border-blue-900/40 rounded-2xl">
                  <div className="flex gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                    <h5 className="font-display font-bold text-slate-800 dark:text-slate-200 text-xs uppercase tracking-wide">
                      Grammar Explanatory Key:
                    </h5>
                  </div>
                  <p className="font-sans text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {activeQuestion.explanation}
                  </p>
                  <button
                    id="next-question-btn"
                    onClick={handleNext}
                    className="ml-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-sans text-xs font-bold rounded-lg flex items-center gap-1.5 shadow active:scale-95 transition-all cursor-pointer"
                  >
                    <span>
                      {currentQuestionIndex === PLACEMENT_QUESTIONS.length - 1
                        ? 'Finish and Score'
                        : 'Next Question'}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

          </div>
        )}

        {/* Results Screen & Dynamic Certificate */}
        {testState === 'result' && (
          <div id="test-results-container" className="space-y-8">
            
            {/* Scorecard Box */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-3xl p-8 shadow-sm">
              <div className="text-center max-w-md mx-auto mb-8">
                <span className="font-sans text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                  Test Completed Successfully
                </span>
                <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white mt-4 mb-2">
                  Excellent Job, {studentName}!
                </h3>
                <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
                  Your answers have been analyzed by our syllabus evaluators to determine your best-fit CEFR English Level.
                </p>
              </div>

              {/* Score highlights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-t border-slate-150 dark:border-slate-800 pt-8">
                {/* Score badge */}
                <div className="flex flex-col items-center bg-slate-50 dark:bg-slate-800/30 p-6 rounded-2xl text-center">
                  <span className="font-sans text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-2">
                    Placement Score
                  </span>
                  <div className="font-display font-black text-5xl text-blue-600 dark:text-blue-400 leading-none">
                    {score}<span className="text-xl text-slate-400 font-medium">/10</span>
                  </div>
                  <span className="font-sans text-xs font-bold text-slate-700 dark:text-slate-200 mt-4 leading-none">
                    Recommended Grade:
                  </span>
                  <span className="font-display font-black text-lg text-emerald-600 dark:text-emerald-400 mt-2 leading-none uppercase tracking-wide">
                    {score >= 8 ? 'Upper Intermediate (B2)' : score >= 6 ? 'Intermediate (B1)' : score >= 4 ? 'Elementary (A2)' : score === 10 ? 'Advanced (C1/C2)' : 'Beginner (A1)'}
                  </span>
                </div>

                {/* Score breakdown bar */}
                <div className="space-y-4">
                  <h5 className="font-display font-bold text-slate-800 dark:text-slate-200 text-xs uppercase tracking-wide">
                    Skill Breakdown Evaluation:
                  </h5>
                  
                  {/* Grammar */}
                  <div>
                    <div className="flex justify-between font-sans text-xs font-semibold mb-1">
                      <span className="text-slate-500">Grammar Syntax</span>
                      <span className="text-slate-800 dark:text-slate-200">
                        {Math.round(((categoryCorrect.Grammar) / 4) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(categoryCorrect.Grammar / 4) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Vocabulary */}
                  <div>
                    <div className="flex justify-between font-sans text-xs font-semibold mb-1">
                      <span className="text-slate-500">Vocabulary Choice</span>
                      <span className="text-slate-800 dark:text-slate-200">
                        {Math.round(((categoryCorrect.Vocabulary) / 4) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-amber-500 h-2 rounded-full"
                        style={{ width: `${(categoryCorrect.Vocabulary / 4) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Comprehension */}
                  <div>
                    <div className="flex justify-between font-sans text-xs font-semibold mb-1">
                      <span className="text-slate-500">Comprehension Reading</span>
                      <span className="text-slate-800 dark:text-slate-200">
                        {Math.round(((categoryCorrect.Comprehension) / 2) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-500 h-2 rounded-full"
                        style={{ width: `${(categoryCorrect.Comprehension / 2) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Certificate of Level Placement */}
            <div
              id="certificate-frame"
              className="bg-stone-50 text-stone-900 border-[12px] border-double border-amber-800 rounded-2xl p-8 md:p-12 shadow-md relative overflow-hidden"
              style={{ fontFamily: "'Cinzel', 'Times New Roman', serif" }}
            >
              {/* Background watermark icon */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
                <Award className="w-96 h-96 text-amber-900" />
              </div>

              {/* Certificate content */}
              <div className="border border-amber-800/20 p-6 flex flex-col items-center text-center relative z-10">
                <span className="text-amber-800 text-xs font-bold tracking-widest uppercase mb-4 leading-none">
                  Let's Talk English Academy
                </span>
                
                <h4 className="text-stone-800 text-2xl md:text-3xl font-extrabold tracking-wide mb-2 uppercase leading-tight">
                  Certificate of English Placement
                </h4>
                
                <p className="text-stone-500 text-[10px] italic mb-6">
                  This document serves to authenticate English linguistic proficiency level matching CEFR international scales.
                </p>

                <span className="text-stone-400 text-xs uppercase leading-none">
                  This certifies that
                </span>

                <h2 className="text-stone-950 font-display font-extrabold text-2xl md:text-3xl border-b-2 border-stone-300 px-8 py-2 my-4 leading-none italic">
                  {studentName}
                </h2>

                <p className="text-stone-600 text-xs max-w-md mx-auto leading-relaxed mb-6">
                  Has successfully completed the structural Placement Examination including testing categories in syntax, semantics, and literary comprehension and is graded at CEFR English level:
                </p>

                <div className="bg-amber-900/5 border border-amber-800/30 px-6 py-3 rounded-lg mb-6">
                  <span className="text-amber-800 text-lg font-bold tracking-wider uppercase leading-none">
                    {score >= 8 ? 'Upper Intermediate (B2)' : score >= 6 ? 'Intermediate (B1)' : score >= 4 ? 'Elementary (A2)' : score === 10 ? 'Advanced (C1/C2)' : 'Beginner (A1)'}
                  </span>
                </div>

                {/* Footer signatures */}
                <div className="grid grid-cols-2 gap-12 w-full max-w-sm mt-4 border-t border-stone-200 pt-6">
                  <div className="flex flex-col items-center">
                    <span className="text-stone-400 text-[9px] leading-none mb-1">Registrar</span>
                    <span className="text-stone-700 font-sans font-bold text-[10px] leading-none italic">Dr. Sarah Jenkins</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-stone-400 text-[9px] leading-none mb-1">Date Issued</span>
                    <span className="text-stone-700 font-sans font-semibold text-[10px] leading-none">
                      {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div id="results-action-row" className="flex flex-wrap gap-4 items-center justify-between bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
              <button
                id="print-cert-btn"
                onClick={handlePrint}
                className="px-6 py-3 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-sans text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Certificate</span>
              </button>

              <div className="flex gap-3">
                <button
                  id="cert-restart-btn"
                  onClick={handleReset}
                  className="px-5 py-3 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-sans text-xs font-bold active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Restart Test</span>
                </button>
                <button
                  id="cert-courses-cta-btn"
                  onClick={onNavigateToCourses}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-sans text-xs font-bold rounded-xl shadow-md active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>See Level Courses</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
