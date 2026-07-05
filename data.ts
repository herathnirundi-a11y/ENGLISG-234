import { Course, TestQuestion, FAQItem, Testimonial, GalleryItem } from './types';

export const COURSES: Course[] = [
  {
    id: 'spoken-english',
    title: 'Spoken English for Fluency',
    category: 'General English',
    description: 'Break your fear of speaking. This immersive course focuses entirely on active conversations, presentation skills, social interaction, pronunciation drills, and vocabulary development.',
    icon: 'MessageSquare',
    duration: '4 Months (64 Hours)',
    schedule: 'Saturdays 9:00 AM - 1:00 PM OR Tuesdays & Thursdays 6:00 PM - 8:00 PM',
    price: 150,
    originalPrice: 200,
    rating: 4.9,
    ageGroup: '16+ Years',
    audience: 'Teens, Adults, Professionals',
    modules: [
      'Overcoming speaking anxiety & stage fear',
      'Daily conversational topics and roleplay',
      'Accent training and speech rhythm',
      'Debates, public speaking, and impromptu talks',
      'Professional networking & social etiquette'
    ],
    instructor: {
      name: 'Dr. Sarah Jenkins',
      role: 'Senior ESL Consultant (12+ years experience)',
      avatar: '👩‍🏫'
    }
  },
  {
    id: 'academic-english',
    title: 'Academic English (Grades 1-11)',
    category: 'School Support',
    description: 'Syllabus-aligned comprehensive grammar, literature, and composition coaching following both national and international curriculums.',
    icon: 'GraduationCap',
    duration: '6 Months (96 Hours)',
    schedule: 'Sundays 8:30 AM - 12:30 PM OR Wednesdays & Fridays 4:30 PM - 6:30 PM',
    price: 120,
    originalPrice: 160,
    rating: 4.8,
    ageGroup: '6 - 16 Years',
    audience: 'School-going children and teenagers',
    modules: [
      'Comprehensive textbook & syllabus guide',
      'Advanced essay and creative writing',
      'Poetry & prose comprehension',
      'Interactive syntax and voice coaching',
      'Mock exam paper discussions and score maximization'
    ],
    instructor: {
      name: 'Ms. Priyanthi Perera',
      role: 'Head of Academic English (8+ years experience)',
      avatar: '👩‍🏫'
    }
  },
  {
    id: 'grammar-master',
    title: 'Grammar Masterclass',
    category: 'Core English',
    description: 'Demystify English syntax. A highly structural approach to verbs, tenses, active/passive voice, conditional clauses, and writing composition with rigorous error analysis.',
    icon: 'BookOpen',
    duration: '3 Months (48 Hours)',
    schedule: 'Saturdays 2:00 PM - 6:00 PM OR Mondays & Wednesdays 6:00 PM - 8:00 PM',
    price: 90,
    originalPrice: 120,
    rating: 4.7,
    ageGroup: '14+ Years',
    audience: 'Students, Writers, Job Seekers',
    modules: [
      'Deep dive into parts of speech & sentence patterns',
      'Tense systems & verbal structures',
      'Direct/indirect speech and sentence transformations',
      'Common writing error detection & rectification',
      'Formal punctuation and editorial writing rules'
    ],
    instructor: {
      name: 'Mr. David Vance',
      role: 'English Philology Expert (10+ years experience)',
      avatar: '👨‍🏫'
    }
  },
  {
    id: 'ielts-prep',
    title: 'IELTS Academic & General Prep',
    category: 'International Exams',
    description: 'Achieve your target Band 7.5+ score. Intensive training covering all four IELTS components: Listening, Reading, Writing, and Speaking, packed with weekly simulated mock trials.',
    icon: 'Award',
    duration: '3 Months (72 Hours)',
    schedule: 'Sundays 1:30 PM - 6:30 PM OR Mondays, Wednesdays, Fridays 6:00 PM - 8:00 PM',
    price: 220,
    originalPrice: 280,
    rating: 4.95,
    ageGroup: '17+ Years',
    audience: 'Global migration, university, and employment seekers',
    modules: [
      'Listening: Comprehending varied global accents',
      'Reading: Speed reading and scanning techniques',
      'Writing Task 1 & 2: Structured essays & graph descriptions',
      'Speaking: One-on-one simulated interviews',
      'Time-management strategies and official examiner secrets'
    ],
    instructor: {
      name: 'Prof. Arthur Sterling',
      role: 'Certified British Council IELTS Trainer (15+ years experience)',
      avatar: '👨‍🏫'
    }
  },
  {
    id: 'kids-english',
    title: 'Junior Linguists (Grades 1-5)',
    category: 'School Support',
    description: 'A vibrant, activity-based introduction to spoken phonics, spelling structures, elementary reading, and handwriting designed specifically for active children.',
    icon: 'Sparkles',
    duration: '6 Months (48 Hours)',
    schedule: 'Saturdays 8:30 AM - 10:30 AM OR Tuesdays 4:00 PM - 6:00 PM',
    price: 100,
    originalPrice: 140,
    rating: 4.9,
    ageGroup: '6 - 10 Years',
    audience: 'Early primary school students',
    modules: [
      'Phonics & sound-symbol connections',
      'Sight-word games & conversational vocabulary',
      'Storytelling, puppetry & educational songs',
      'Interactive handwriting and penmanship drills',
      'Simple spoken sentences and peer communication'
    ],
    instructor: {
      name: 'Mrs. Linda Alwis',
      role: 'Child Psychology & Early Education Specialist',
      avatar: '👩‍🏫'
    }
  },
  {
    id: 'business-comm',
    title: 'Business Communication & Presentation',
    category: 'General English',
    description: 'Perfect your corporate image. Learn to design professional emails, lead international meetings, deliver pitch decks, and participate in salary negotiations with supreme confidence.',
    icon: 'Briefcase',
    duration: '3 Months (36 Hours)',
    schedule: 'Fridays 6:00 PM - 9:00 PM (Online Zoom Interactive)',
    price: 180,
    originalPrice: 240,
    rating: 4.85,
    ageGroup: '21+ Years',
    audience: 'Corporate professionals, leaders, startup founders',
    modules: [
      'Persuasive business writing (emails, proposals, memos)',
      'High-impact presentation delivery & slide designs',
      'Assertiveness in negotiating and public forums',
      'Cross-cultural client correspondence skills',
      'Resume optimization and executive interviewer skills'
    ],
    instructor: {
      name: 'Mr. Richard Thorne',
      role: 'Corporate Communication Lead (14+ years experience)',
      avatar: '👨‍🏫'
    }
  }
];

export const PLACEMENT_QUESTIONS: TestQuestion[] = [
  {
    id: 1,
    text: "Select the correct sentence structure for a past event that has an ongoing impact in the present:",
    options: [
      "I lost my keys yesterday and I can't find them yet.",
      "I have lost my keys, so I cannot enter my apartment.",
      "I was losing my keys and then I lost them.",
      "I had lost my keys when I have entered my apartment."
    ],
    correctAnswer: 1,
    category: 'Grammar',
    difficulty: 'Beginner',
    explanation: "The Present Perfect tense ('I have lost') connects a past action (losing keys) to a present result (cannot enter)."
  },
  {
    id: 2,
    text: "Which word best fits the sentence: 'The CEO's ______ decision to expand globally proved highly lucrative.'",
    options: [
      "capricious",
      "astute",
      "superficial",
      "redundant"
    ],
    correctAnswer: 1,
    category: 'Vocabulary',
    difficulty: 'Intermediate',
    explanation: "'Astute' means mentally sharp, clever, and showing quick judgment, which perfectly fits a highly lucrative expansion decision."
  },
  {
    id: 3,
    text: "Identify the correct conditional form: 'If he ______ harder last term, he ______ the exam easily.'",
    options: [
      "had studied / would have passed",
      "studied / passed",
      "would study / had passed",
      "has studied / will pass"
    ],
    correctAnswer: 0,
    category: 'Grammar',
    difficulty: 'Intermediate',
    explanation: "This is a Third Conditional sentence, representing a hypothetical past. The structure is 'If + past perfect' followed by 'would have + past participle'."
  },
  {
    id: 4,
    text: "Read the snippet: 'The rise of virtual collaboration has rendered geographic proximity obsolete for knowledge-based industries.' What does this suggest?",
    options: [
      "People must live close to their office to collaborate effectively.",
      "Working remotely is only possible for agricultural workers.",
      "Physical location no longer limits collaboration in tech and creative sectors.",
      "Technology has failed to bring global teams closer."
    ],
    correctAnswer: 2,
    category: 'Comprehension',
    difficulty: 'Intermediate',
    explanation: "The text states that virtual collaboration has made 'geographic proximity obsolete' (meaning physical closeness is no longer necessary) for knowledge-based work."
  },
  {
    id: 5,
    text: "Choose the synonym of 'Ephemeral':",
    options: [
      "Everlasting",
      "Short-lived",
      "Intense",
      "Insignificant"
    ],
    correctAnswer: 1,
    category: 'Vocabulary',
    difficulty: 'Advanced',
    explanation: "'Ephemeral' refers to anything that lasts for a very short, fleeting period of time."
  },
  {
    id: 6,
    text: "Complete the idiomatic phrase: 'She hit the nail on the ______ when she pointed out the critical design flaw.'",
    options: [
      "point",
      "hammer",
      "head",
      "board"
    ],
    correctAnswer: 2,
    category: 'Vocabulary',
    difficulty: 'Beginner',
    explanation: "To 'hit the nail on the head' means to describe exactly what is causing a situation or to speak the absolute truth."
  },
  {
    id: 7,
    text: "Choose the sentence that correctly utilizes a subjunctive mood:",
    options: [
      "It is crucial that she attends the session immediately.",
      "It is crucial that she attend the session immediately.",
      "It is crucial that she would attend the session immediately.",
      "It is crucial that she has attended the session immediately."
    ],
    correctAnswer: 1,
    category: 'Grammar',
    difficulty: 'Advanced',
    explanation: "The subjunctive mood, used for demands or importance, uses the bare base form of the verb ('attend' instead of 'attends' or 'to attend') regardless of subject."
  },
  {
    id: 8,
    text: "What is the meaning of 'Mitigate' in this context: 'The school implemented extra tutorials to mitigate the impact of school closures.'?",
    options: [
      "To completely eliminate",
      "To increase the intensity",
      "To make less severe or serious",
      "To document or report"
    ],
    correctAnswer: 2,
    category: 'Vocabulary',
    difficulty: 'Intermediate',
    explanation: "To 'mitigate' means to make a bad situation, problem, or impact less painful, severe, or serious."
  },
  {
    id: 9,
    text: "Correct the sentence: 'Neither of the applicants ______ qualified for the scholarship.'",
    options: [
      "are",
      "were",
      "is",
      "have been"
    ],
    correctAnswer: 2,
    category: 'Grammar',
    difficulty: 'Intermediate',
    explanation: "'Neither' is a singular indefinite pronoun, requiring the singular verb form 'is'."
  },
  {
    id: 10,
    text: "Comprehend this sentence: 'Although early indicators pointed to a robust economic recovery, subsequent trade disputes dampening foreign investor confidence have stalled that momentum.' What is the current economic state?",
    options: [
      "The economy is expanding at an unprecedented rate.",
      "The recovery has paused due to trade tensions affecting confidence.",
      "Investors are more confident than ever because of the disputes.",
      "The economic recovery failed before it ever began."
    ],
    correctAnswer: 1,
    category: 'Comprehension',
    difficulty: 'Advanced',
    explanation: "The recovery momentum has 'stalled' (paused/stopped progressing) because trade disputes 'dampened' (reduced) foreign investor confidence."
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do I enroll in an English program?',
    answer: 'Enrolling is simple! You can click the "Enroll Now" button on any course, submit an inquiry, or complete our Placement Test to see your suggested level. Our student counselors will then reach out to finalize schedules and installments. You are also welcome to visit our physical branches in Colombo, Kandy, or Galle.',
    category: 'Admission'
  },
  {
    id: 'faq-2',
    question: 'Are online classes interactive or just recorded videos?',
    answer: 'Our online classes are 100% live, interactive sessions conducted by certified instructors. We use high-end video conferencing platforms complete with interactive whiteboards, breakout rooms, and group discussions to recreate physical classroom collaboration.',
    category: 'Online'
  },
  {
    id: 'faq-3',
    question: 'Do you provide preparations for official exams like IELTS?',
    answer: 'Yes! We are an authorized prep institute. Our IELTS curriculum is led by veteran British Council-certified trainers and includes weekly full-length mock examinations, specialized speaking workshops, and comprehensive feedback files on your essay submissions.',
    category: 'Academic'
  },
  {
    id: 'faq-4',
    question: 'Are there payment plans or installment options?',
    answer: 'Absolutely. We believe education should be accessible. Course fees can be divided into three monthly interest-free installments. We also offer standard sibling discounts and package savings if you register for multiple academic modules.',
    category: 'Admission'
  },
  {
    id: 'faq-5',
    question: 'What is the average student-teacher ratio in class?',
    answer: 'To guarantee highly personalized support, we cap our physical classrooms at 15-18 students and our online classrooms at 12 students. This ensures your speaker training and writing essays get undivided attention from the teacher.',
    category: 'General'
  },
  {
    id: 'faq-6',
    question: 'Will I get a certificate of completion?',
    answer: 'Yes, every student who meets the 80% attendance criteria and completes their final evaluations receives an accredited Certificate of Achievement from Let\'s Talk English Academy, indicating their completed level and CEFR equivalence.',
    category: 'Academic'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Dilhan Wickramasinghe',
    role: 'Software Engineer (Enrolled in Spoken English & Corporate Business)',
    text: 'Let\'s Talk English Academy completely transformed my professional life. Before joining, I struggled with speaking in international client meetings. After just 4 months of interactive drills, my fluency and career confidence soared!',
    rating: 5,
    image: '👨‍💻'
  },
  {
    id: 'test-2',
    name: 'Shamila Fernando',
    role: 'Mother of Seneth (Grades 4 Academic English Student)',
    text: 'My son was struggling with English composition and school grammar rules. The teachers at Let\'s Talk made grammar feel like a puzzle game. His term grades rose from 60% to 94% within six months! Exceptional care.',
    rating: 5,
    image: '👩‍👦'
  },
  {
    id: 'test-3',
    name: 'Dr. Nadeeka Silva',
    role: 'Postgraduate Scholar (IELTS Preparation)',
    text: 'I needed a Band 7.5 to secure my residency in Australia. The intensive mocks and targeted essay correction sheets from Prof. Arthur Sterling were invaluable. I ended up scoring an overall Band 8.5 on my first attempt!',
    rating: 5,
    image: '👩‍⚕️'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-eqGcVP3EdaloS1dyGbJBVLLngglQaB4dXhDF-UpSMKE6fPoQyzKoBPfYwSLYg9Jn0N9lGiZ7oJS_RBxLoJnJk0IQmzUbL0rAq4U4DmMLVTmFiH1TgS67kHGX_BWaEsrTwd_6JGLj9eyu2TbfINJqEimfh-T_gn6g2fAnj5trmC3YwZTF0OdBjia7dvsR59QG5kdpL468gh0Onsh7LSrWy1C3pHpm0cCF2HnrYrVTfN-BRhiKGQJ3bBY3v4X67QOpbYwoZSweAQ',
    category: 'Activity',
    title: 'Group Conversations Workshop',
    description: 'Students engaged in interactive speech tasks and peer-to-peer debates in a modern layout.'
  },
  {
    id: 'gal-2',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2Cgp7taahdPF9J9W9Xtp3P4f2spIdQ5017R5XrkS2rBr9sVbdip-VeODOH5J-OPzOwWsd3lIvFxrmUIEybPKDCF-lN-Ho16Ww_LZnc6hlezdL1sZ-RmMDg6RCoScpaNoXlcJC5FSxtE2wceH6XBtUSOD_obrLGN_snPXmmqMQxV18wmGsSz5xiRlXNG9G8X7JsHoFOrNUt0l42SEKVTwN83bCmBRyxgM8APPznMXW5HLEfq0Va126qz8zCSS9G-C5flvKnmoAlg',
    category: 'Graduation',
    title: 'Annual Graduation Ceremony',
    description: 'Celebrating high-achieving student scholars holding their accredited CEFR diplomas.'
  },
  {
    id: 'gal-3',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwT0RPXhcy8F5mmc97LbiBG85HTJxOKzxhKfffx9UjMgXX3SnmqL0WJe9r_UWoeqFwAedZ9Q5-k1LHaSebkHjsBaSfiBwSfWWxHe0EPK5KFOFTyQNXy-DhRp8fGXnlrhP5GYz2eU2WOz90kl2Fz5LjIHrzogEJNO3GF-ohnLVHa5jTn3b1BJWjq4LYzzuQGoUxfsBg_dn_g1xpaeeUnwSwAD-39slPqOMHwEO81hk9wrkNHf43wYQcDCV9G51nB8oNLn6Em7bgDw',
    category: 'Classroom',
    title: 'Interactive Presentation Halls',
    description: 'Students taking the lead, presenting their analytical English literature projects.'
  },
  {
    id: 'gal-4',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYSxMeVmNzxICPK24cseKtdYZ_CZ-cpKRZjN55TDFneJokOGHVYK78cicS23xu4ybTULmhBIYgB-2TEiwVnQrQSmcvbPgCylxlphLIml4eP-6ABPfQpxkshesKH8BODdPjQNc740gw_jDGQwDMmgL6dI2xTsobj1gl9dMoezcmMm5UcqRmlfybsuYUQRZyDY1OH6pbdGYDNd2-PHhcbdybsMIDi8Z85o1-PKhaTEXBg73zoc1plg3HHl9FOTsA2i-ebP41eVTq5Q',
    category: 'Study Setup',
    title: 'Focus Study Zones',
    description: 'Our beautifully quiet zones where students have access to a rich library of grammar journals.'
  },
  {
    id: 'gal-5',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArZLgDT1eJDMzgr1pmSsJACjZI2VBmqSxYO-gMQdyTkUgqEZ7KvmYJ1vqZTgxI5nlrBaZI8YNkQm2-NLW8Ochhux6R1ZUWThNwzvt1ao8VNIur2609D8N67IpDgt3ocJXKxG2eJo6TOvmtJR9NYuK4BeEyLBzV40yzr8OgkC_PFnp9VRifzk8qI-4QQxqtFjyeQ3N4urCC8Aa65z4uDfOOoQuSGYKG_IEXJFfbiJ6aNeCVpQCJKiEVLzhRPk_2cCG2yE11GzT6BA',
    category: 'Classroom',
    title: 'Live Online Learning Class',
    description: 'Flexible hybrid structures, linking remote scholars directly with physical classes in real-time.'
  }
];

export const DAILY_WORDS = [
  {
    word: 'Meticulous',
    type: 'adjective',
    pronunciation: '/məˈtɪkjələs/',
    definition: 'Showing great attention to detail; very careful and precise.',
    sentence: 'The student took meticulous notes during the IELTS preparation writing class.'
  },
  {
    word: 'Eloquent',
    type: 'adjective',
    pronunciation: '/ˈeləkwənt/',
    definition: 'Fluent or persuasive in speaking or writing.',
    sentence: 'Her eloquent presentation on local biodiversity won first place in the speech challenge.'
  },
  {
    word: 'Pragmatic',
    type: 'adjective',
    pronunciation: '/præɡˈmætɪk/',
    definition: 'Dealing with things sensibly and realistically in a way that is based on practical considerations.',
    sentence: 'Enrolling in a Spoken English course is a pragmatic step towards global career expansion.'
  },
  {
    word: 'Cognizant',
    type: 'adjective',
    pronunciation: '/ˈkɒɡnɪzənt/',
    definition: 'Having knowledge or being aware of something.',
    sentence: 'Educators must be cognizant of individual students\' unique paces of linguistic learning.'
  },
  {
    word: 'Fluency',
    type: 'noun',
    pronunciation: '/ˈfluːənsi/',
    definition: 'The ability to speak or write a foreign language easily and accurately.',
    sentence: 'Daily talking exercises in class are specifically designed to build native-like fluency.'
  }
];
