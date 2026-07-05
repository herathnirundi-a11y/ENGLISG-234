export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  duration: string;
  modules: string[];
  schedule: string;
  price: number;
  originalPrice: number;
  rating: number;
  ageGroup: string;
  audience: string;
  instructor: {
    name: string;
    role: string;
    avatar: string;
  };
}

export interface TestQuestion {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  category: 'Grammar' | 'Vocabulary' | 'Comprehension';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  explanation: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  courseId: string;
  courseTitle: string;
  message: string;
  status: 'Received' | 'Under Review' | 'Admission Confirmed' | 'Contact Scheduled';
  date: string;
  branch: string;
}

export interface TestResult {
  id: string;
  date: string;
  score: number;
  totalQuestions: number;
  level: 'Beginner (A1)' | 'Elementary (A2)' | 'Intermediate (B1)' | 'Upper Intermediate (B2)' | 'Advanced (C1/C2)';
  scoreBreakdown: {
    Grammar: number;
    Vocabulary: number;
    Comprehension: number;
  };
  certifiedName: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Academic' | 'Online' | 'Admission';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  category: 'Classroom' | 'Graduation' | 'Activity' | 'Study Setup';
  title: string;
  description: string;
}

export interface StudentProfile {
  name: string;
  email: string;
  phone: string;
  level: string;
  enrolledCourses: string[];
}
