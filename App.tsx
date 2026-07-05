import React, { useState, useEffect } from 'react';
import { Course, Inquiry, TestResult, StudentProfile } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import CourseExplorer from './components/CourseExplorer';
import PlacementTest from './components/PlacementTest';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import TestimonialCarousel from './components/TestimonialCarousel';
import Footer from './components/Footer';
import StudentPortal from './components/StudentPortal';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [darkMode, setDarkMode] = useState(false);
  
  // Student Portal states
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);
  const [placementResults, setPlacementResults] = useState<TestResult[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  
  // Dynamic enrollment states
  const [selectedCourseForEnroll, setSelectedCourseForEnroll] = useState<Course | null>(null);

  // Sync dark mode style attribute with HTML root element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Load persistence states from LocalStorage on mount
  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem('lte_student_profile');
      const storedResults = localStorage.getItem('lte_placement_results');
      const storedInquiries = localStorage.getItem('lte_inquiries');

      if (storedProfile) setStudentProfile(JSON.parse(storedProfile));
      if (storedResults) setPlacementResults(JSON.parse(storedResults));
      if (storedInquiries) setInquiries(JSON.parse(storedInquiries));
    } catch (e) {
      console.error('Failed to load storage state:', e);
    }
  }, []);

  const handleSavePlacementResult = (result: TestResult) => {
    const updatedResults = [result, ...placementResults];
    setPlacementResults(updatedResults);
    localStorage.setItem('lte_placement_results', JSON.stringify(updatedResults));

    // If profile exists, also link it
    if (studentProfile) {
      const updatedProfile = { ...studentProfile, level: result.level };
      setStudentProfile(updatedProfile);
      localStorage.setItem('lte_student_profile', JSON.stringify(updatedProfile));
    } else {
      // Create guest profile automatically if not signed in to preserve certificate path
      const autoProfile: StudentProfile = {
        name: result.certifiedName,
        email: 'guest@letstalkacademy.com',
        phone: '',
        level: result.level,
        enrolledCourses: []
      };
      setStudentProfile(autoProfile);
      localStorage.setItem('lte_student_profile', JSON.stringify(autoProfile));
    }
  };

  const handleAddInquiry = (newInquiry: Inquiry) => {
    const updatedInquiries = [newInquiry, ...inquiries];
    setInquiries(updatedInquiries);
    localStorage.setItem('lte_inquiries', JSON.stringify(updatedInquiries));

    // Link profile automatically if none exists yet
    if (!studentProfile) {
      const autoProfile: StudentProfile = {
        name: newInquiry.name,
        email: newInquiry.email,
        phone: newInquiry.phone,
        level: 'Pending Evaluation',
        enrolledCourses: []
      };
      setStudentProfile(autoProfile);
      localStorage.setItem('lte_student_profile', JSON.stringify(autoProfile));
    }
  };

  const handleSetProfile = (profile: StudentProfile) => {
    setStudentProfile(profile);
    localStorage.setItem('lte_student_profile', JSON.stringify(profile));
  };

  const handleEnrollCourse = (course: Course) => {
    setSelectedCourseForEnroll(course);
    // Route to contact section
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (sectionId: string) => {
    setCurrentTab(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans antialiased overflow-x-hidden">
      
      {/* Navigation header */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        studentName={studentProfile ? studentProfile.name : null}
        onOpenPortal={() => setIsPortalOpen(true)}
      />

      {/* Primary landing components */}
      <main id="main-content-flow" className="relative">
        <Hero onNavigate={handleNavigate} />
        
        <AboutUs />
        
        <CourseExplorer onEnroll={handleEnrollCourse} />
        
        <PlacementTest
          onSaveResult={handleSavePlacementResult}
          onNavigateToCourses={() => handleNavigate('courses')}
        />
        
        <Gallery />
        
        <TestimonialCarousel />
        
        <FAQ />
        
        <ContactForm
          initialSelectedCourse={selectedCourseForEnroll}
          onAddInquiry={handleAddInquiry}
        />
      </main>

      {/* Footer copyright */}
      <Footer onNavigate={handleNavigate} />

      {/* Student Portal Dashboard Popup */}
      {isPortalOpen && (
        <StudentPortal
          placementResults={placementResults}
          inquiries={inquiries}
          studentProfile={studentProfile}
          onSetProfile={handleSetProfile}
          onClose={() => setIsPortalOpen(false)}
        />
      )}

    </div>
  );
}
