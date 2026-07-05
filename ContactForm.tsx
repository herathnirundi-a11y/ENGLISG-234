import React, { useState } from 'react';
import { Course, Inquiry } from '../types';
import { COURSES } from '../data';
import {
  Phone,
  Mail,
  MessageSquare,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Building,
  Map
} from 'lucide-react';

interface ContactFormProps {
  initialSelectedCourse: Course | null;
  onAddInquiry: (inquiry: Inquiry) => void;
}

export default function ContactForm({ initialSelectedCourse, onAddInquiry }: ContactFormProps) {
  const [activeBranch, setActiveBranch] = useState<'Colombo' | 'Kandy' | 'Galle'>('Colombo');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState(initialSelectedCourse?.id || COURSES[0].id);
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync initial selected course if updated
  React.useEffect(() => {
    if (initialSelectedCourse) {
      setSelectedCourseId(initialSelectedCourse.id);
      // Smooth scroll to contact section when course is selected
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [initialSelectedCourse]);

  const branches = {
    Colombo: {
      address: 'No. 45, Galle Road, Colombo 03, Sri Lanka',
      phone: '+94 11 234 5678',
      hours: 'Mon - Sat: 8:00 AM - 6:30 PM | Sun: 8:00 AM - 5:00 PM',
      coordinates: 'lat: 6.9123, lng: 79.8492'
    },
    Kandy: {
      address: 'No. 112, Peradeniya Road, Kandy, Sri Lanka',
      phone: '+94 81 456 7890',
      hours: 'Mon - Sat: 8:30 AM - 6:00 PM | Sun: Closed',
      coordinates: 'lat: 7.2906, lng: 80.6337'
    },
    Galle: {
      address: 'No. 18, Wackwella Road, Galle, Sri Lanka',
      phone: '+94 91 789 1234',
      hours: 'Mon - Fri: 8:30 AM - 5:30 PM | Sat: 8:30 AM - 2:00 PM',
      coordinates: 'lat: 6.0535, lng: 80.2210'
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;

    const matchedCourse = COURSES.find(c => c.id === selectedCourseId) || COURSES[0];

    const newInquiry: Inquiry = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      phone,
      courseId: selectedCourseId,
      courseTitle: matchedCourse.title,
      message,
      status: 'Received',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      branch: activeBranch
    };

    onAddInquiry(newInquiry);
    setIsSubmitted(true);

    // Reset fields
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');

    // Clear success message after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Direct info & branch selector */}
          <div id="contact-info-panel" className="flex flex-col">
            <span className="font-sans text-xs font-bold text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-3 block">
              Connect With Us
            </span>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
              Get in Touch Today
            </h2>
            <p className="font-sans text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed mb-10">
              Have a question about class times, sibling discounts, or speaking sessions? Drop us a message, and our admissions counselor will coordinate a scheduled callback within 24 hours.
            </p>

            {/* Direct hotline list */}
            <div id="hotline-cards" className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 dark:bg-slate-800 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-sans text-[10px] text-slate-400 block leading-none">Counselor Hotline</span>
                  <span className="font-display font-extrabold text-sm text-slate-800 dark:text-slate-100 block mt-1">+94 77 123 4567</span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 dark:bg-slate-800 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <span className="font-sans text-[10px] text-slate-400 block leading-none">Live WhatsApp Chat</span>
                  <span className="font-display font-extrabold text-sm text-slate-800 dark:text-slate-100 block mt-1">+94 77 987 6543</span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 dark:bg-slate-800 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <span className="font-sans text-[10px] text-slate-400 block leading-none">Official Support Email</span>
                  <span className="font-display font-extrabold text-sm text-slate-800 dark:text-slate-100 block mt-1">admissions@letstalkenglish.lk</span>
                </div>
              </div>
            </div>

            {/* Branch Details Accordion Tab panel */}
            <div id="branch-tab-panel" className="border border-slate-150 dark:border-slate-800 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Building className="w-4 h-4 text-blue-500" />
                <h4 className="font-display font-bold text-xs uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  Physical Branch Map Guides
                </h4>
              </div>

              {/* Tabs list */}
              <div id="branch-selectors-row" className="grid grid-cols-3 gap-2 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl mb-4 border border-slate-200/40 dark:border-slate-800/40">
                {(['Colombo', 'Kandy', 'Galle'] as const).map((b) => (
                  <button
                    id={`branch-btn-${b}`}
                    key={b}
                    onClick={() => setActiveBranch(b)}
                    className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeBranch === b
                        ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>

              {/* Display selected branch data */}
              <div className="space-y-2 text-xs font-sans">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{branches[activeBranch].address}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-400 leading-normal">{branches[activeBranch].hours}</span>
                </div>

                {/* Mock Map canvas box */}
                <div className="mt-4 h-24 bg-slate-100 dark:bg-slate-950 rounded-xl flex items-center justify-center text-slate-400 border border-slate-200/50 dark:border-slate-800/50">
                  <Map className="w-5 h-5 text-slate-300 mr-2" />
                  <span className="font-sans text-[10px] tracking-wider font-bold text-slate-400 uppercase">
                    Map Coordinate Loaded: {branches[activeBranch].coordinates}
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Inquiry application submission form */}
          <div className="glass-card p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 relative overflow-hidden">
            <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white mb-6">
              Syllabus Admission Inquiry
            </h3>

            {isSubmitted ? (
              <div id="contact-success-banner" className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 rounded-2xl p-6 text-center animate-pulse">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
                <h4 className="font-display font-bold text-emerald-800 dark:text-emerald-400 text-base mb-2">
                  Inquiry Logged Successfully!
                </h4>
                <p className="font-sans text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm mx-auto">
                  Your inquiry has been successfully recorded in your **Student Dashboard**. Go to your Student Portal dashboard at the top right anytime to track its admission review status!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-sans text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Your Full Name:
                  </label>
                  <input
                    id="inq-name-field"
                    type="text"
                    required
                    placeholder="Enter your name..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Email Address:
                    </label>
                    <input
                      id="inq-email-field"
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      WhatsApp/Phone Number:
                    </label>
                    <input
                      id="inq-phone-field"
                      type="tel"
                      required
                      placeholder="+94 77 123 4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Desired English Program:
                    </label>
                    <select
                      id="inq-course-selector"
                      value={selectedCourseId}
                      onChange={(e) => setSelectedCourseId(e.target.value)}
                      className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
                    >
                      {COURSES.map(c => (
                        <option key={c.id} value={c.id}>{c.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Nearest Physical Branch:
                    </label>
                    <select
                      id="inq-branch-selector"
                      value={activeBranch}
                      onChange={(e) => setActiveBranch(e.target.value as any)}
                      className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
                    >
                      <option value="Colombo">Colombo Branch</option>
                      <option value="Kandy">Kandy Branch</option>
                      <option value="Galle">Galle Branch</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Message / Special Requests:
                  </label>
                  <textarea
                    id="inq-message-field"
                    rows={4}
                    placeholder="How can we help you? Describe your current English goals..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
                  />
                </div>

                <button
                  id="send-inquiry-btn"
                  type="submit"
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-md shadow-blue-500/15 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
