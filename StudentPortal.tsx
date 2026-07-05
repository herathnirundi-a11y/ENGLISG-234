import React, { useState } from 'react';
import { TestResult, Inquiry, StudentProfile } from '../types';
import { DAILY_WORDS } from '../data';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle,
  Clock,
  Sparkles,
  User,
  GraduationCap,
  Bookmark,
  Check,
  RotateCcw,
  AlertCircle
} from 'lucide-react';

interface StudentPortalProps {
  placementResults: TestResult[];
  inquiries: Inquiry[];
  studentProfile: StudentProfile | null;
  onSetProfile: (profile: StudentProfile) => void;
  onClose: () => void;
}

export default function StudentPortal({
  placementResults,
  inquiries,
  studentProfile,
  onSetProfile,
  onClose
}: StudentPortalProps) {
  const [profileName, setProfileName] = useState('');
  const [profileEmail, setProfileEmail] = useState('');
  
  // Daily Word Spelling states
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userSpellingGuess, setUserSpellingGuess] = useState('');
  const [spellingStatus, setSpellingStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [streak, setStreak] = useState(0);

  const activeWord = DAILY_WORDS[currentWordIndex];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName.trim() || !profileEmail.trim()) return;

    onSetProfile({
      name: profileName,
      email: profileEmail,
      phone: '',
      level: placementResults[0]?.level || 'Undetermined (A1)',
      enrolledCourses: []
    });
  };

  const handleCheckSpelling = (e: React.FormEvent) => {
    e.preventDefault();
    const correctWord = activeWord.word.toLowerCase().trim();
    const guess = userSpellingGuess.toLowerCase().trim();

    if (guess === correctWord) {
      setSpellingStatus('correct');
      setStreak(prev => prev + 1);
    } else {
      setSpellingStatus('incorrect');
    }
  };

  const handleNextWord = () => {
    setUserSpellingGuess('');
    setSpellingStatus('idle');
    setCurrentWordIndex((prev) => (prev + 1) % DAILY_WORDS.length);
  };

  const getStatusColor = (status: Inquiry['status']) => {
    switch (status) {
      case 'Received':
        return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30';
      case 'Under Review':
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30';
      case 'Admission Confirmed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30';
      case 'Contact Scheduled':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/20 dark:text-indigo-400 dark:border-indigo-900/30';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div id="student-portal-overlay" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div
        id="student-portal-dialog"
        className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-portal-modal-btn"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors z-20 cursor-pointer"
        >
          <span className="font-sans text-xs font-bold uppercase tracking-wider">Close ×</span>
        </button>

        {/* Portal Cover Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-slate-800 dark:to-indigo-950 p-8 text-white relative">
          <div className="absolute inset-0 bg-grid-white/[0.05] pointer-events-none" />
          <div className="relative z-10">
            <span className="font-sans text-[10px] bg-white/20 text-white px-2.5 py-1 rounded-full font-bold uppercase tracking-wider border border-white/10">
              Student Information & Support
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold mt-3">
              Academy Student Portal
            </h2>
            <p className="font-sans text-xs text-blue-100 dark:text-slate-400 max-w-md mt-1">
              Access your placement test scores, track course registration inquiries, and improve your vocabulary daily.
            </p>
          </div>
        </div>

        {/* Guest Logging State */}
        {!studentProfile ? (
          <div id="portal-login-form" className="p-8 md:p-12 text-center max-w-md mx-auto">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <User className="w-6 h-6" />
            </div>
            
            <h3 className="font-display text-xl font-extrabold text-slate-900 dark:text-white mb-2">
              Access Your Profile Dashboard
            </h3>
            <p className="font-sans text-xs text-slate-500 dark:text-slate-400 mb-8">
              Type your basic student credentials to sync inquiries, print placements, and save vocabulary scores.
            </p>

            <form onSubmit={handleRegister} className="space-y-4 text-left">
              <div>
                <label className="block font-sans text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Full Student Name
                </label>
                <input
                  id="portal-login-name"
                  type="text"
                  required
                  placeholder="Enter your name..."
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block font-sans text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  id="portal-login-email"
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
                />
              </div>

              <button
                id="portal-signin-btn"
                type="submit"
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-sans text-xs font-bold uppercase tracking-wider rounded-xl shadow-md cursor-pointer"
              >
                Enter Dashboard
              </button>
            </form>
          </div>
        ) : (
          /* Active Student Dashboard Panel */
          <div id="student-portal-dashboard" className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Student Bio & Levels */}
            <div className="lg:col-span-1 space-y-6">
              
              {/* Profile Card */}
              <div id="portal-profile-bio-card" className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 dark:bg-slate-800 flex items-center justify-center text-2xl font-bold border-2 border-white dark:border-slate-700 shadow-md">
                  🎓
                </div>
                <h4 className="font-display font-extrabold text-slate-900 dark:text-white text-base mt-4 leading-none">
                  {studentProfile.name}
                </h4>
                <p className="font-sans text-[11px] text-slate-400 mt-1 leading-none">
                  {studentProfile.email}
                </p>

                <div className="w-full border-t border-slate-200/50 dark:border-slate-800/50 my-4 pt-4 flex flex-col items-center">
                  <span className="font-sans text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    Assessed Level
                  </span>
                  <span className="font-display font-black text-xs text-emerald-600 dark:text-emerald-400 uppercase tracking-wide mt-2 block bg-emerald-50 dark:bg-slate-950 px-3 py-1 rounded-lg">
                    {placementResults[0] ? placementResults[0].level : 'Level Pending'}
                  </span>
                </div>
              </div>

              {/* Placement History list */}
              <div id="portal-certifications-panel" className="border border-slate-150 dark:border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-2 text-slate-800 dark:text-slate-100 mb-2">
                  <Award className="w-4 h-4 text-amber-500" />
                  <h5 className="font-display font-bold text-xs uppercase tracking-wider">
                    My Certifications
                  </h5>
                </div>

                {placementResults.length > 0 ? (
                  placementResults.map((res, idx) => (
                    <div id={`res-badge-${res.id}`} key={idx} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800 text-xs">
                      <div className="flex flex-col">
                        <span className="font-bold">{res.level}</span>
                        <span className="text-[10px] text-slate-400 mt-0.5">Score: {res.score}/10 • {res.date}</span>
                      </div>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                        Passed
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6">
                    <span className="font-sans text-[11px] text-slate-400 block mb-3">No test taken yet.</span>
                    <a href="#placement" onClick={onClose} className="text-xs text-blue-600 hover:underline font-bold">
                      Start Placement Test
                    </a>
                  </div>
                )}
              </div>

            </div>

            {/* Right Columns: Spelling Challenge & Applied inquiries */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Daily Interactive Vocabulary Game */}
              <div id="spelling-game-box" className="bg-blue-50/40 dark:bg-slate-800/20 border border-blue-100/60 dark:border-slate-800 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400 animate-spin" />
                    <h5 className="font-display font-bold text-xs uppercase tracking-wider text-slate-800 dark:text-slate-200">
                      Vocabulary spelling challenger
                    </h5>
                  </div>
                  <span className="font-sans text-[10px] bg-blue-100 text-blue-700 dark:bg-slate-950 px-2.5 py-0.5 rounded-full font-extrabold">
                    Streak: {streak} 🔥
                  </span>
                </div>

                {/* Display active daily word detail */}
                <div className="mb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-black text-xl text-blue-700 dark:text-blue-400 uppercase tracking-tight">
                      {activeWord.word.replace(/[a-zA-Z]/g, (char, index) => (index % 3 === 1 ? '_' : char))}
                    </span>
                    <span className="font-sans text-[10px] text-slate-400 italic">({activeWord.type})</span>
                  </div>
                  <p className="font-sans text-xs text-slate-500 mt-1">{activeWord.pronunciation}</p>
                  
                  <blockquote className="border-l-2 border-slate-300 dark:border-slate-700 pl-3 my-3 font-sans text-xs italic text-slate-600 dark:text-slate-300">
                    " {activeWord.definition} "
                  </blockquote>
                </div>

                {/* Spell checking block */}
                <form onSubmit={handleCheckSpelling} className="flex gap-2">
                  <input
                    id="spelling-guess-input"
                    type="text"
                    required
                    placeholder="Solve vocabulary spelling..."
                    value={userSpellingGuess}
                    onChange={(e) => setUserSpellingGuess(e.target.value)}
                    className="flex-1 p-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
                  />
                  <button
                    id="submit-spelling-btn"
                    type="submit"
                    className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-blue-700 cursor-pointer"
                  >
                    Check
                  </button>
                </form>

                {/* Spelling validation messages */}
                {spellingStatus === 'correct' && (
                  <div className="mt-3 flex items-center gap-1.5 text-emerald-600 text-xs font-semibold">
                    <Check className="w-4 h-4" />
                    <span>Bingo! Correct. The word is indeed "{activeWord.word}".</span>
                    <button type="button" onClick={handleNextWord} className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-bold ml-auto">
                      Next Word →
                    </button>
                  </div>
                )}
                {spellingStatus === 'incorrect' && (
                  <div className="mt-3 flex items-center gap-1.5 text-red-600 text-xs font-semibold">
                    <AlertCircle className="w-4 h-4" />
                    <span>Oops! Incorrect. Try analyzing the structure and try again.</span>
                    <button type="button" onClick={() => { setSpellingStatus('idle'); setUserSpellingGuess(''); }} className="text-xs text-blue-600 hover:underline font-bold ml-auto">
                      Retry
                    </button>
                  </div>
                )}
              </div>

              {/* Inquiry list tracker */}
              <div id="applied-admissions-panel" className="space-y-4">
                <div className="flex items-center gap-2 text-slate-800 dark:text-slate-100">
                  <GraduationCap className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h5 className="font-display font-bold text-xs uppercase tracking-wider">
                    My Course Application Inquiries ({inquiries.length})
                  </h5>
                </div>

                {inquiries.length > 0 ? (
                  <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                    {inquiries.map((inq) => (
                      <div
                        id={`inq-track-${inq.id}`}
                        key={inq.id}
                        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="flex flex-col">
                          <span className="font-display font-bold text-slate-800 dark:text-slate-200 text-xs">
                            {inq.courseTitle}
                          </span>
                          <span className="font-sans text-[10px] text-slate-400 mt-0.5">
                            Branch: {inq.branch} • Date: {inq.date}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <span className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold uppercase tracking-wider ${getStatusColor(inq.status)}`}>
                            {inq.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 bg-slate-50 dark:bg-slate-800/20 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                    <Bookmark className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <span className="font-sans text-xs text-slate-400 block mb-2">No active inquiries found.</span>
                    <a href="#courses" onClick={onClose} className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-bold">
                      Browse programs & Apply
                    </a>
                  </div>
                )}
              </div>

              {/* Academy schedule timetable preview */}
              <div id="academy-calendar" className="border border-slate-150 dark:border-slate-800 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-slate-800 dark:text-slate-100 mb-3">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <h5 className="font-display font-bold text-xs uppercase tracking-wider">
                    Next Batch Intakes (Colombo & Online)
                  </h5>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/30 rounded-xl flex items-center gap-3 border border-slate-100 dark:border-slate-800">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="font-bold">IELTS Academic</p>
                      <p className="text-[10px] text-slate-400">Batch #48 • Commences July 18th</p>
                    </div>
                  </div>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800/30 rounded-xl flex items-center gap-3 border border-slate-100 dark:border-slate-800">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <div>
                      <p className="font-bold">Spoken English adults</p>
                      <p className="text-[10px] text-slate-400">Batch #52 • Commences July 25th</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
