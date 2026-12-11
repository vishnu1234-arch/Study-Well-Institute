import { CourseProgram, StudyMaterialItem, TopperProfile } from '../types';

export const INSTITUTE_INFO = {
  name: 'Study Well Institute',
  addressLine1: 'Plot No. 42, Orient Hospital Road',
  addressLine2: 'Near Barra Bypass Road, Damodar Nagar',
  cityPin: 'Kanpur, Uttar Pradesh 208027',
  fullAddress:
    'Plot No. 42, Orient Hospital Road, near Barra Bypass Road, Damodar Nagar, Kanpur (UP 208027)',
  phoneDisplay: '+91 96530 25232',
  phoneRaw: '919653025232',
  googleRating: '4.9',
  reviewCount: '625+',
  neighborhoods: 'Damodar Nagar & Barra, Kanpur',
  officeHours: [
    { days: 'Monday – Saturday', hours: '07:30 AM – 08:30 PM' },
    { days: 'Sunday (Tests & Counseling)', hours: '09:00 AM – 02:00 PM' },
  ],
  landmarks: [
    '120m off Barra Bypass Road turning towards Orient Hospital',
    'Direct walking access from Damodar Nagar & Barra-2 bus stops',
    'Dedicated two-wheeler parking & parent waiting lounge on campus',
  ],
};

export const MEDIA_ASSETS = {
  heroClassroom: '/src/assets/images/hero_classroom_kanpur_1797006748151.jpg',
  scienceStudy: '/src/assets/images/course_science_study_1797006749079.jpg',
  foundationMentoring: '/src/assets/images/course_foundation_mentoring_1797006751456.jpg',
  campusCenter: '/src/assets/images/campus_study_center_1797006750383.jpg',
};

export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Plot+No.+42+Orient+Hospital+Road+near+Barra+Bypass+Road+Damodar+Nagar+Kanpur+208027';

export function buildWhatsAppUrl(options?: {
  studentName?: string;
  course?: string;
  classLevel?: string;
  preferredSlot?: string;
  phone?: string;
  intent?: string;
}): string {
  const parts: string[] = ['Hello Study Well Institute (Damodar Nagar, Kanpur),'];

  if (options?.intent) {
    parts.push(options.intent);
  } else {
    parts.push('I would like to book a Free Demo Class.');
  }

  if (options?.studentName?.trim()) {
    parts.push(`Student Name: ${options.studentName.trim()}`);
  }
  if (options?.classLevel?.trim()) {
    parts.push(`Class / Target: ${options.classLevel.trim()}`);
  }
  if (options?.course?.trim()) {
    parts.push(`Selected Program: ${options.course.trim()}`);
  }
  if (options?.preferredSlot?.trim()) {
    parts.push(`Preferred Timing: ${options.preferredSlot.trim()}`);
  }
  if (options?.phone?.trim()) {
    parts.push(`Contact Phone: ${options.phone.trim()}`);
  }

  parts.push('Please share available demo batch timings and fee details.');

  return `https://wa.me/${INSTITUTE_INFO.phoneRaw}?text=${encodeURIComponent(parts.join('\n'))}`;
}

export const COURSE_PROGRAMS: CourseProgram[] = [
  {
    id: 'foundation-6-8',
    indexLabel: '01',
    title: 'Class 6–8 Foundation',
    shortTitle: 'Class 6–8 Foundation',
    audience: 'Classes 6, 7 & 8',
    boards: 'CBSE · ICSE · Olympiad Track',
    summary:
      'Builds rock-solid conceptual clarity in Mathematics, Science, and logical reasoning before students enter board classes—eliminating rote memorization early.',
    subjects: [
      'Mathematics (NCERT + Mental Aptitude & Geometry Lab)',
      'Science (Physics, Chemistry & Biology Fundamentals)',
      'English Grammar & Structured Writing',
      'Social Science Map Work & Concept Summaries',
      'SOF / IMO / NSO Olympiad Readiness Modules',
    ],
    timings: [
      {
        label: 'Afternoon Batch A',
        days: 'Mon – Fri',
        time: '03:30 PM – 05:00 PM',
        seatsStatus: 'Open · 4 seats left',
      },
      {
        label: 'Evening Batch B',
        days: 'Mon – Fri',
        time: '05:15 PM – 06:45 PM',
        seatsStatus: 'Filling fast',
      },
      {
        label: 'Saturday Doubt & Test Clinic',
        days: 'Every Saturday',
        time: '04:00 PM – 05:30 PM',
        seatsStatus: 'Included',
      },
    ],
    highlights: [
      'Small batches capped at 18 students for individual notebook checks',
      'Daily 15-minute calculation & formula drill at the start of every class',
      'Bi-weekly chapter tests with printed parent progress cards',
      'Dedicated school-exam revision sheets 14 days before unit tests',
    ],
    batchSize: 'Max 18 Students',
    weeklyTests: 'Bi-Weekly Chapter Tests',
    facultyLead: 'Senior Foundation Wing (8+ yrs avg. experience)',
    image: MEDIA_ASSETS.foundationMentoring,
    imageAlt: 'Mentor guiding middle school students through geometry workbooks at Study Well Institute',
  },
  {
    id: 'boards-9-10',
    indexLabel: '02',
    title: 'Class 9–10 Boards (CBSE / ICSE)',
    shortTitle: 'Class 9–10 Boards',
    audience: 'Classes 9 & 10',
    boards: 'CBSE · ICSE Separate Batches',
    summary:
      'Structured board preparation targeting 95%+ aggregate scores through complete NCERT/Selina mastery, step-marking answer presentation, and 20+ full-syllabus pre-boards.',
    subjects: [
      'Mathematics (Standard & Basic · NCERT + Exemplar + RD Sharma)',
      'Science — Physics, Chemistry & Biology (CBSE & ICSE Segregated)',
      'English Literature & Board Grammar Pattern',
      'Social Science & Competency-Based Case Studies',
    ],
    timings: [
      {
        label: 'Morning Early-Bird Batch',
        days: 'Mon – Sat',
        time: '07:30 AM – 09:00 AM',
        seatsStatus: 'Open · 5 seats left',
      },
      {
        label: 'After-School Batch 1',
        days: 'Mon – Sat',
        time: '04:00 PM – 06:00 PM',
        seatsStatus: 'Most Popular',
      },
      {
        label: 'Evening Batch 2',
        days: 'Mon – Sat',
        time: '06:00 PM – 08:00 PM',
        seatsStatus: 'Open · 3 seats left',
      },
    ],
    highlights: [
      'Separate CBSE and ICSE classroom tracks aligned to exact board rubrics',
      'Every Sunday OMR + subjective board-pattern test with evaluated answer scripts',
      '10-year PYQ bank & competency-based assertion-reason question booklets',
      'One-on-one parent review call after every monthly cumulative exam',
    ],
    batchSize: 'Max 22 Students',
    weeklyTests: 'Weekly Sunday Board Test',
    facultyLead: 'Board Specialist Faculty (Maths & Science Heads)',
    image: MEDIA_ASSETS.heroClassroom,
    imageAlt: 'Class 10 board students taking physics notes during lecture at Study Well Institute Kanpur',
  },
  {
    id: 'senior-11-12',
    indexLabel: '03',
    title: 'Class 11–12 (PCM / PCB)',
    shortTitle: 'Class 11–12 PCM / PCB',
    audience: 'Classes 11 & 12 Science',
    boards: 'CBSE · ISC · NCERT Deep Dive',
    summary:
      'Intensive subject-specialist coaching for Physics, Chemistry, Mathematics, and Biology combining 95+ board presentation with analytical numerical problem-solving.',
    subjects: [
      'Physics (Derivations, Numericals & Graph Interpretation)',
      'Chemistry (Physical Numericals, Organic Mechanisms & Inorganic NCERT)',
      'Mathematics (Calculus, Vectors, 3D Geometry & Probability)',
      'Biology (Line-by-Line NCERT Diagrams, Genetics & Physiology)',
    ],
    timings: [
      {
        label: 'Morning Senior Batch',
        days: 'Mon – Sat',
        time: '07:30 AM – 10:30 AM',
        seatsStatus: 'Open · 6 seats left',
      },
      {
        label: 'Afternoon PCM / PCB Track',
        days: 'Mon – Sat',
        time: '03:30 PM – 06:30 PM',
        seatsStatus: 'Filling fast',
      },
      {
        label: 'Evening Doubt & Numerical Lab',
        days: 'Tue, Thu & Sat',
        time: '06:45 PM – 08:15 PM',
        seatsStatus: 'Included for enrolled',
      },
    ],
    highlights: [
      'Dedicated subject faculty for Physics, Chemistry, Maths, and Biology',
      'Printed Chapter DPPs (Daily Practice Problems) graded Easy → Board → Entrance',
      'Complete syllabus completion by November followed by 3 rounds of full mock boards',
      'Practical viva & investigatory project mentorship included',
    ],
    batchSize: 'Max 24 Students',
    weeklyTests: 'Weekly Subject & Cumulative Tests',
    facultyLead: 'M.Sc. / B.Tech Subject Specialists',
    image: MEDIA_ASSETS.scienceStudy,
    imageAlt: 'Senior secondary student practicing physics numericals and chemistry formulas',
  },
  {
    id: 'cuet-jee-neet',
    indexLabel: '04',
    title: 'CUET / JEE / NEET Prep',
    shortTitle: 'CUET / JEE / NEET',
    audience: 'Class 11, 12 & Dropper Batch',
    boards: 'NTA CBT Pattern · Rank Booster',
    summary:
      'Focused competitive entrance preparation built on speed, accuracy, negative-marking discipline, and NTA-aligned computer-based & OMR mock test series.',
    subjects: [
      'CUET UG (Domain Subjects: Physics, Chem, Maths, Bio + General Test & English)',
      'JEE Main Track (High-Weightage Mechanics, Calculus & Organic/Physical Chem)',
      'NEET UG Track (NCERT Bio Mastery, Physics Speed Drills & Assertion-Reason)',
      'Time-Management, Error-Log Analysis & Elimination Strategy',
    ],
    timings: [
      {
        label: 'Integrated Weekend + Weekday Booster',
        days: 'Mon, Wed, Fri & Sun',
        time: '05:00 PM – 07:30 PM',
        seatsStatus: 'Open · New Batch',
      },
      {
        label: 'Full-Time Dropper / Target Batch',
        days: 'Mon – Sat',
        time: '09:30 AM – 01:30 PM',
        seatsStatus: 'Open · 7 seats left',
      },
      {
        label: 'Sunday NTA Mock Test Window',
        days: 'Every Sunday',
        time: '09:30 AM – 12:30 PM',
        seatsStatus: 'Mandatory Analysis',
      },
    ],
    highlights: [
      'Question-by-question error-log notebook reviewed weekly by faculty',
      '45+ chapter-wise & full-length NTA-pattern tests with rank percentiles',
      'Special 60-day CUET UG crash sprint immediately after Class 12 Boards',
      'Personal mentor target mapping for DU, BHU, NITs, and Government Medical seats',
    ],
    batchSize: 'Max 20 Students',
    weeklyTests: 'Weekly NTA-Pattern Mock + Analysis',
    facultyLead: 'Entrance & Test-Series Mentorship Cell',
    image: MEDIA_ASSETS.campusCenter,
    imageAlt: 'Quiet reference library and competitive exam study hall at Study Well Institute',
  },
];

export const TOPPER_PROFILES: TopperProfile[] = [
  {
    id: 'ananya-shukla',
    name: 'Ananya Shukla',
    initials: 'AS',
    category: 'Class 10',
    examTitle: 'CBSE Class 10 Board',
    headlineMetric: '98.4%',
    metricSublabel: '492 / 500 Aggregate',
    year: '2026',
    schoolOrCollege: 'DPS Barra / Kanpur',
    batchTaken: 'Class 9–10 Boards (CBSE)',
    improvementNote: 'Jumped from 82% in Class 9 half-yearly to 98.4% in Class 10 Boards',
    quote:
      'Before joining Study Well Institute in Damodar Nagar, I used to lose marks in Science numericals and Geometry proofs. The Sunday board-pattern tests and line-by-line checking taught me exactly how CBSE examiners award step marks.',
    scores: [
      { subject: 'Mathematics (Standard)', marks: 99, maxMarks: 100 },
      { subject: 'Science', marks: 99, maxMarks: 100 },
      { subject: 'Social Science', marks: 98, maxMarks: 100 },
      { subject: 'English Language & Lit.', marks: 97, maxMarks: 100 },
      { subject: 'Hindi Course A', marks: 99, maxMarks: 100 },
    ],
  },
  {
    id: 'rohan-bajpai',
    name: 'Rohan Bajpai',
    initials: 'RB',
    category: 'Class 12',
    examTitle: 'CBSE Class 12 (PCM)',
    headlineMetric: '96.8%',
    metricSublabel: '99 in Physics · 98 in Maths',
    year: '2026',
    schoolOrCollege: 'K.V. Cantt · Barra Resident',
    batchTaken: 'Class 11–12 (PCM / PCB)',
    improvementNote: 'Cleared 14 backlogged Class 11 chapters and scored 99/100 in Class 12 Physics',
    quote:
      'Physics derivations and Electrostatics numericals felt intimidating in Class 11. The daily practice sheets and evening doubt clinics at Orient Hospital Road turned Physics into my highest-scoring subject.',
    scores: [
      { subject: 'Physics', marks: 99, maxMarks: 100 },
      { subject: 'Mathematics', marks: 98, maxMarks: 100 },
      { subject: 'Chemistry', marks: 96, maxMarks: 100 },
      { subject: 'English Core', marks: 95, maxMarks: 100 },
      { subject: 'Computer Science', marks: 96, maxMarks: 100 },
    ],
  },
  {
    id: 'pranjal-tiwari',
    name: 'Pranjal Tiwari',
    initials: 'PT',
    category: 'CUET / Entrance',
    examTitle: 'JEE Main & CUET UG',
    headlineMetric: '98.7 %ile',
    metricSublabel: 'JEE Main · 778/800 CUET UG',
    year: '2026',
    schoolOrCollege: 'Selected for NIT Allahabad & DU North Campus',
    batchTaken: 'CUET / JEE / NEET Prep',
    improvementNote: 'Improved mock accuracy from 64% to 91% in 5 months via weekly error logs',
    quote:
      'Most students only solve new questions, but teachers here made us maintain an error-log notebook after every Sunday test. Eliminating silly negative marks boosted my JEE percentile by over 9 points.',
    scores: [
      { subject: 'JEE Physics Percentile', marks: 99, maxMarks: 100 },
      { subject: 'JEE Chemistry Percentile', marks: 98, maxMarks: 100 },
      { subject: 'JEE Mathematics Percentile', marks: 97, maxMarks: 100 },
      { subject: 'CUET Domain (PCM)', marks: 586, maxMarks: 600 },
      { subject: 'CUET English', marks: 192, maxMarks: 200 },
    ],
  },
  {
    id: 'shreya-verma',
    name: 'Shreya Verma',
    initials: 'SV',
    category: 'CUET / Entrance',
    examTitle: 'NEET UG Qualifier',
    headlineMetric: '668 / 720',
    metricSublabel: '355 / 360 in Biology',
    year: '2026',
    schoolOrCollege: 'Government Medical College Seat (UP)',
    batchTaken: 'Class 11–12 PCB + NEET Prep',
    improvementNote: 'Rose from 485 in first full mock to 668/720 in final NEET UG exam',
    quote:
      'The line-by-line NCERT Biology rapid revisions and assertion-reason drills saved me precious minutes during the exam. Even my parents stayed informed after every Sunday OMR result.',
    scores: [
      { subject: 'Biology (Botany + Zoology)', marks: 355, maxMarks: 360 },
      { subject: 'Chemistry', marks: 162, maxMarks: 180 },
      { subject: 'Physics', marks: 151, maxMarks: 180 },
    ],
  },
  {
    id: 'aditya-mishra',
    name: 'Aditya Mishra',
    initials: 'AM',
    category: 'Class 10',
    examTitle: 'ICSE Class 10 Board',
    headlineMetric: '97.6%',
    metricSublabel: '100 / 100 in Mathematics',
    year: '2026',
    schoolOrCollege: 'Methodist / ICSE Track, Kanpur',
    batchTaken: 'Class 9–10 Boards (ICSE)',
    improvementNote: 'Achieved a perfect 100/100 in ICSE Mathematics after structured pre-board drills',
    quote:
      'Having a separate ICSE batch made all the difference. We solved full Selina chapters and 12 timed specimen papers before February, so the actual board paper felt completely familiar.',
    scores: [
      { subject: 'Mathematics', marks: 100, maxMarks: 100 },
      { subject: 'Science (PCM/B Avg)', marks: 97, maxMarks: 100 },
      { subject: 'Computer Applications', marks: 99, maxMarks: 100 },
      { subject: 'English', marks: 95, maxMarks: 100 },
      { subject: 'History, Civics & Geog.', marks: 97, maxMarks: 100 },
    ],
  },
  {
    id: 'khushi-dwivedi',
    name: 'Khushi Dwivedi',
    initials: 'KD',
    category: 'Class 12',
    examTitle: 'CBSE Class 12 (PCB)',
    headlineMetric: '96.2%',
    metricSublabel: '99 in Biology · 97 in Chemistry',
    year: '2026',
    schoolOrCollege: 'Damodar Nagar, Kanpur',
    batchTaken: 'Class 11–12 (PCM / PCB)',
    improvementNote: 'Mastered Organic Chemistry conversions through weekly reaction-map tests',
    quote:
      'Organic Chemistry used to be my biggest weakness. The flowchart summaries and small-batch doubt sessions helped me score 97 in Chemistry and 99 in Biology.',
    scores: [
      { subject: 'Biology', marks: 99, maxMarks: 100 },
      { subject: 'Chemistry', marks: 97, maxMarks: 100 },
      { subject: 'Physics', marks: 94, maxMarks: 100 },
      { subject: 'English Core', marks: 96, maxMarks: 100 },
      { subject: 'Physical Education', marks: 95, maxMarks: 100 },
    ],
  },
  {
    id: 'harshit-yadav',
    name: 'Harshit Yadav',
    initials: 'HY',
    category: 'CUET / Entrance',
    examTitle: 'CUET UG 100 %ile',
    headlineMetric: '784 / 800',
    metricSublabel: '100 %ile in Physics & Maths',
    year: '2025',
    schoolOrCollege: 'Admitted to B.Sc. (Hons) DU North Campus',
    batchTaken: 'CUET / JEE / NEET Prep',
    improvementNote: 'Completed 28 timed CBT mocks in the 60-day post-board CUET sprint',
    quote:
      'CUET is all about 45-second NCERT recall under pressure. The post-board CUET sprint at Study Well Institute gave me exact speed drills so I finished every paper with 8 minutes to spare.',
    scores: [
      { subject: 'Physics Domain', marks: 200, maxMarks: 200 },
      { subject: 'Mathematics Domain', marks: 200, maxMarks: 200 },
      { subject: 'Chemistry Domain', marks: 194, maxMarks: 200 },
      { subject: 'English Language', marks: 190, maxMarks: 200 },
    ],
  },
  {
    id: 'tanvi-gupta',
    name: 'Tanvi Gupta',
    initials: 'TG',
    category: 'Class 10',
    examTitle: 'CBSE Class 10 Board',
    headlineMetric: '97.2%',
    metricSublabel: '98 in Maths · 98 in Science',
    year: '2025',
    schoolOrCollege: 'Barra-6, Kanpur',
    batchTaken: 'Class 9–10 Boards (CBSE)',
    improvementNote: 'Went from 76% in first unit test to 97.2% in Class 10 Finals',
    quote:
      'Every teacher knew our exact weak chapters. Even during winter holidays, extra doubt classes were held so nobody walked into pre-boards with unanswered doubts.',
    scores: [
      { subject: 'Mathematics (Standard)', marks: 98, maxMarks: 100 },
      { subject: 'Science', marks: 98, maxMarks: 100 },
      { subject: 'English', marks: 97, maxMarks: 100 },
      { subject: 'Social Science', marks: 96, maxMarks: 100 },
      { subject: 'Information Tech.', marks: 97, maxMarks: 100 },
    ],
  },
  {
    id: 'utkarsh-pandey',
    name: 'Utkarsh Pandey',
    initials: 'UP',
    category: 'Class 12',
    examTitle: 'ISC Class 12 (PCM)',
    headlineMetric: '95.8%',
    metricSublabel: '98 in Mathematics · 96 in Physics',
    year: '2025',
    schoolOrCollege: 'Kanpur South',
    batchTaken: 'Class 11–12 (PCM / PCB)',
    improvementNote: 'Built Calculus mastery from scratch through 150+ graded worksheet problems',
    quote:
      'Integration and Differential Equations felt overwhelming until Sir broke every question type into 6 repeatable patterns. Scoring 98 in ISC Maths boosted my overall percentage hugely.',
    scores: [
      { subject: 'Mathematics', marks: 98, maxMarks: 100 },
      { subject: 'Physics', marks: 96, maxMarks: 100 },
      { subject: 'Chemistry', marks: 95, maxMarks: 100 },
      { subject: 'English', marks: 94, maxMarks: 100 },
    ],
  },
];

export const STUDY_MATERIALS: StudyMaterialItem[] = [
  {
    id: 'class-10-maths',
    subject: 'Mathematics (Standard)',
    classLevel: 'Class 10',
    boardTag: 'CBSE · NCERT + Exemplar',
    duration: '15 Min Preview · Full 3 Hr Paper',
    totalMarks: '80 Marks Blueprint',
    description:
      'Competency-based Quadratic Equations, Triangles, Trigonometry & Statistics questions aligned with latest CBSE marking scheme.',
    questions: [
      {
        id: 'm10-1',
        chapter: 'Quadratic Equations',
        prompt:
          'If the quadratic equation kx² − 6x + 1 = 0 has two equal real roots, what is the value of k?',
        options: ['k = 6', 'k = 9', 'k = 3', 'k = −9'],
        correctIndex: 1,
        explanation:
          'For equal real roots, Discriminant D = b² − 4ac = 0. Here (−6)² − 4(k)(1) = 0 ⇒ 36 − 4k = 0 ⇒ k = 9.',
      },
      {
        id: 'm10-2',
        chapter: 'Introduction to Trigonometry',
        prompt: 'If sin θ = 3/5 and θ is an acute angle, find the value of tan θ + sec θ.',
        options: ['2', '4/3', '5/4', '3/2'],
        correctIndex: 0,
        explanation:
          'Since sin θ = 3/5, cos θ = √(1 − 9/25) = 4/5. Therefore tan θ = 3/4 and sec θ = 5/4. Sum = 3/4 + 5/4 = 8/4 = 2.',
      },
      {
        id: 'm10-3',
        chapter: 'Arithmetic Progressions',
        prompt: 'Which term of the AP: 5, 11, 17, 23, ... is equal to 119?',
        options: ['18th term', '19th term', '20th term', '21st term'],
        correctIndex: 2,
        explanation:
          'First term a = 5, common difference d = 6. Using aₙ = a + (n − 1)d: 119 = 5 + (n − 1)6 ⇒ 114 = 6(n − 1) ⇒ n − 1 = 19 ⇒ n = 20.',
      },
      {
        id: 'm10-4',
        chapter: 'Circles',
        prompt:
          'From a point P at a distance of 13 cm from the centre O of a circle of radius 5 cm, the length of the tangent PQ drawn to the circle is:',
        options: ['8 cm', '10 cm', '12 cm', '14 cm'],
        correctIndex: 2,
        explanation:
          'Radius OQ is perpendicular to tangent PQ at point of contact Q. By Pythagoras theorem, PQ = √(13² − 5²) = √(169 − 25) = √144 = 12 cm.',
      },
    ],
    syllabus: [
      { id: 'm10-u1', unit: 'Number Systems (Real Numbers)', topics: 'Fundamental Theorem of Arithmetic, Irrationality proofs', weightage: '06 Marks' },
      { id: 'm10-u2', unit: 'Algebra', topics: 'Polynomials, Linear Equations, Quadratic Equations, AP', weightage: '20 Marks' },
      { id: 'm10-u3', unit: 'Coordinate Geometry', topics: 'Distance Formula, Section Formula', weightage: '06 Marks' },
      { id: 'm10-u4', unit: 'Geometry', topics: 'Similar Triangles (BPT), Circles & Tangents', weightage: '15 Marks' },
      { id: 'm10-u5', unit: 'Trigonometry', topics: 'Ratios, Identities, Heights & Distances', weightage: '12 Marks' },
      { id: 'm10-u6', unit: 'Mensuration & Statistics/Probability', topics: 'Areas Related to Circles, Surface Areas & Volumes, Mean/Median/Mode', weightage: '21 Marks' },
    ],
  },
  {
    id: 'class-10-science',
    subject: 'Science (Physics, Chem, Bio)',
    classLevel: 'Class 10',
    boardTag: 'CBSE · ICSE Ready',
    duration: '15 Min Preview · Full 3 Hr Paper',
    totalMarks: '80 Marks Blueprint',
    description:
      'High-yield board questions on Chemical Reactions, Electricity circuits, Ray Optics, and Life Processes with step-by-step explanations.',
    questions: [
      {
        id: 's10-1',
        chapter: 'Electricity',
        prompt:
          'Three resistors of 6 Ω each are connected in parallel. What is their equivalent resistance?',
        options: ['18 Ω', '3 Ω', '2 Ω', '1.5 Ω'],
        correctIndex: 2,
        explanation:
          'For n identical resistors R in parallel, R_eq = R / n = 6 Ω / 3 = 2 Ω.',
      },
      {
        id: 's10-2',
        chapter: 'Light — Reflection & Refraction',
        prompt:
          'An object is placed at 2F in front of a convex lens of focal length 15 cm. Where is the image formed?',
        options: [
          'At 15 cm on the same side',
          'At 30 cm on the other side, same size and inverted',
          'At infinity',
          'Between F and 2F, diminished',
        ],
        correctIndex: 1,
        explanation:
          'When an object is at 2F (30 cm) in front of a convex lens, a real, inverted image of the exact same size forms at 2F (30 cm) on the opposite side.',
      },
      {
        id: 's10-3',
        chapter: 'Chemical Reactions & Equations',
        prompt:
          'When lead nitrate powder is heated strongly in a boiling tube, brown fumes are evolved. These brown fumes are:',
        options: ['Oxygen (O₂)', 'Nitrogen dioxide (NO₂)', 'Lead oxide (PbO)', 'Nitrous oxide (N₂O)'],
        correctIndex: 1,
        explanation:
          'Thermal decomposition: 2Pb(NO₃)₂(s) → 2PbO(s) + 4NO₂(g) + O₂(g). Nitrogen dioxide (NO₂) appears as characteristic reddish-brown fumes.',
      },
      {
        id: 's10-4',
        chapter: 'Life Processes',
        prompt: 'In human beings, the breakdown of pyruvate into carbon dioxide, water, and energy takes place in:',
        options: ['Cytoplasm', 'Chloroplast', 'Mitochondria', 'Nucleus'],
        correctIndex: 2,
        explanation:
          'Aerobic respiration completes inside mitochondria, releasing CO₂, H₂O, and maximum ATP energy.',
      },
    ],
    syllabus: [
      { id: 's10-u1', unit: 'Chemical Substances — Nature & Behaviour', topics: 'Reactions, Acids-Bases-Salts, Metals & Non-Metals, Carbon Compounds', weightage: '25 Marks' },
      { id: 's10-u2', unit: 'World of Living', topics: 'Life Processes, Control & Coordination, Reproduction, Heredity', weightage: '25 Marks' },
      { id: 's10-u3', unit: 'Natural Phenomena', topics: 'Light Reflection & Refraction, Human Eye & Colourful World', weightage: '12 Marks' },
      { id: 's10-u4', unit: 'Effects of Current', topics: 'Electricity (Ohm’s Law, Power), Magnetic Effects of Current', weightage: '13 Marks' },
      { id: 's10-u5', unit: 'Natural Resources', topics: 'Our Environment, Food Chains & Ozone Layer', weightage: '05 Marks' },
    ],
  },
  {
    id: 'class-12-physics',
    subject: 'Physics (Class 12)',
    classLevel: 'Class 12',
    boardTag: 'CBSE · ISC · JEE Foundation',
    duration: '20 Min Preview · Full 70 Marks Set',
    totalMarks: '70 Marks Theory Blueprint',
    description:
      'Board-essential numericals and conceptual MCQs covering Electrostatics, Moving Charges, Optics, and Modern Physics.',
    questions: [
      {
        id: 'p12-1',
        chapter: 'Electrostatic Potential & Capacitance',
        prompt:
          'A parallel plate capacitor with air between plates has capacitance 8 pF. If the plate separation is halved and filled with a dielectric of K = 5, the new capacitance is:',
        options: ['20 pF', '40 pF', '80 pF', '16 pF'],
        correctIndex: 2,
        explanation:
          'C = ε₀A/d = 8 pF. With d′ = d/2 and dielectric K = 5, C′ = K·ε₀A/(d/2) = 2K·C = 2 × 5 × 8 pF = 80 pF.',
      },
      {
        id: 'p12-2',
        chapter: 'Dual Nature of Radiation',
        prompt:
          'In a photoelectric experiment, if the frequency of incident light is doubled (above threshold), the stopping potential:',
        options: [
          'Becomes exactly half',
          'Increases by more than double its initial value',
          'Remains unchanged',
          'Drops to zero',
        ],
        correctIndex: 1,
        explanation:
          'eV₀ = hν − φ₀. Doubling ν gives eV₀′ = 2hν − φ₀ = 2(hν − φ₀) + φ₀ = 2eV₀ + φ₀, so V₀′ > 2V₀.',
      },
      {
        id: 'p12-3',
        chapter: 'Wave Optics',
        prompt:
          'In Young’s Double Slit Experiment, if the entire apparatus is immersed in water (refractive index μ = 4/3), the fringe width β:',
        options: [
          'Increases by a factor of 4/3',
          'Decreases by a factor of 3/4',
          'Remains constant',
          'Becomes zero',
        ],
        correctIndex: 1,
        explanation:
          'In water, wavelength becomes λ′ = λ/μ. Since fringe width β = λD/d, β′ = β/μ = (3/4)β.',
      },
      {
        id: 'p12-4',
        chapter: 'Semiconductor Electronics',
        prompt: 'In an unbiased p-n junction at equilibrium, holes diffuse from the p-region to the n-region because:',
        options: [
          'Free electrons in n-region attract them electrically',
          'Hole concentration is higher in the p-region than in the n-region',
          'They move across the junction due to external battery potential',
          'All atoms in the p-region are ionized positively',
        ],
        correctIndex: 1,
        explanation:
          'Diffusion occurs strictly due to the concentration gradient: p-side has high hole density and n-side has low hole density.',
      },
    ],
    syllabus: [
      { id: 'p12-u1', unit: 'Electrostatics & Current Electricity', topics: 'Electric Charges, Gauss Law, Capacitors, Kirchhoff’s Laws, Wheatstone Bridge', weightage: '16 Marks' },
      { id: 'p12-u2', unit: 'Magnetism, EMI & Alternating Current', topics: 'Biot-Savart, Ampere’s Law, Faraday’s Law, LCR Circuits & Transformers', weightage: '17 Marks' },
      { id: 'p12-u3', unit: 'EM Waves & Optics (Ray + Wave)', topics: 'Lens Maker’s Formula, Prism, Microscope, YDSE & Diffraction', weightage: '18 Marks' },
      { id: 'p12-u4', unit: 'Dual Nature, Atoms & Nuclei', topics: 'Photoelectric Effect, Bohr Model, Mass Defect & Binding Energy', weightage: '12 Marks' },
      { id: 'p12-u5', unit: 'Electronic Devices', topics: 'Energy Bands, p-n Junction Diode, Half & Full Wave Rectifier', weightage: '07 Marks' },
    ],
  },
  {
    id: 'class-12-chemistry',
    subject: 'Chemistry (Class 12)',
    classLevel: 'Class 12',
    boardTag: 'CBSE · NEET NCERT Track',
    duration: '20 Min Preview · Full 70 Marks Set',
    totalMarks: '70 Marks Theory Blueprint',
    description:
      'High-frequency Organic named reactions, Coordination Compounds isomerism, and Chemical Kinetics numericals.',
    questions: [
      {
        id: 'c12-1',
        chapter: 'Chemical Kinetics',
        prompt: 'For a first-order reaction, the half-life (t₁/₂) is independent of:',
        options: [
          'Rate constant k',
          'Temperature of reaction',
          'Initial concentration of reactant [R]₀',
          'Presence of a catalyst',
        ],
        correctIndex: 2,
        explanation:
          'For a first-order reaction, t₁/₂ = 0.693 / k. It has no [R]₀ term, making it independent of initial concentration.',
      },
      {
        id: 'c12-2',
        chapter: 'Coordination Compounds',
        prompt: 'What is the oxidation state of Iron (Fe) in K₄[Fe(CN)₆]?',
        options: ['+1', '+2', '+3', '+4'],
        correctIndex: 1,
        explanation:
          '4(+1) + x + 6(−1) = 0 ⇒ 4 + x − 6 = 0 ⇒ x = +2.',
      },
      {
        id: 'c12-3',
        chapter: 'Aldehydes, Ketones & Carboxylic Acids',
        prompt: 'Which of the following aldehydes will undergo the Cannizzaro reaction with concentrated NaOH?',
        options: ['Acetaldehyde (CH₃CHO)', 'Propanal (CH₃CH₂CHO)', 'Formaldehyde (HCHO)', 'Acetone (CH₃COCH₃)'],
        correctIndex: 2,
        explanation:
          'Cannizzaro reaction occurs in aldehydes lacking α-hydrogen atoms. Formaldehyde (HCHO) has no α-H, so it disproportionates to methanol and sodium formate.',
      },
      {
        id: 'c12-4',
        chapter: 'Solutions',
        prompt: 'An aqueous solution has a higher boiling point than pure water because adding a non-volatile solute:',
        options: [
          'Increases vapour pressure of the solvent',
          'Lowers the vapour pressure of the solution',
          'Decreases intermolecular attraction',
          'Increases freezing point simultaneously',
        ],
        correctIndex: 1,
        explanation:
          'A non-volatile solute lowers the solvent’s vapour pressure, requiring a higher temperature to reach atmospheric pressure (Elevation in Boiling Point).',
      },
    ],
    syllabus: [
      { id: 'c12-u1', unit: 'Physical Chemistry', topics: 'Solutions, Electrochemistry (Nernst Eq.), Chemical Kinetics', weightage: '23 Marks' },
      { id: 'c12-u2', unit: 'Inorganic Chemistry', topics: 'd- and f-Block Elements, Coordination Compounds (CFT & IUPAC)', weightage: '14 Marks' },
      { id: 'c12-u3', unit: 'Organic Chemistry Part I', topics: 'Haloalkanes & Haloarenes (SN1/SN2), Alcohols, Phenols & Ethers', weightage: '12 Marks' },
      { id: 'c12-u4', unit: 'Organic Chemistry Part II & Biomolecules', topics: 'Aldehydes, Ketones, Carboxylic Acids, Amines & Biomolecules', weightage: '21 Marks' },
    ],
  },
  {
    id: 'class-12-maths',
    subject: 'Mathematics (Class 12)',
    classLevel: 'Class 12',
    boardTag: 'CBSE · ISC · CUET Domain',
    duration: '20 Min Preview · Full 80 Marks Set',
    totalMarks: '80 Marks Blueprint',
    description:
      'Core board and CUET domain problems covering Matrices, Definite Integrals, Vector Algebra, and Conditional Probability.',
    questions: [
      {
        id: 'm12-1',
        chapter: 'Matrices & Determinants',
        prompt: 'If A is a square matrix of order 3 × 3 and |A| = 4, then the value of |2A| is:',
        options: ['8', '16', '32', '64'],
        correctIndex: 2,
        explanation:
          'For an n × n matrix, |kA| = kⁿ|A|. Here n = 3 and k = 2, so |2A| = 2³ × 4 = 8 × 4 = 32.',
      },
      {
        id: 'm12-2',
        chapter: 'Integrals',
        prompt: 'Evaluate the definite integral ∫₋₁¹ x³ cos²(x) dx:',
        options: ['2', '1', '0', 'π/2'],
        correctIndex: 2,
        explanation:
          'Let f(x) = x³ cos²(x). Since f(−x) = (−x)³ cos²(−x) = −f(x), it is an odd function. Integral of an odd function over symmetric limits [−a, a] is 0.',
      },
      {
        id: 'm12-3',
        chapter: 'Vector Algebra',
        prompt: 'If vectors a = 2î + λĵ + k̂ and b = î − 2ĵ + 3k̂ are perpendicular, then λ equals:',
        options: ['2.5', '1.5', '−2.5', '5'],
        correctIndex: 0,
        explanation:
          'For perpendicular vectors, a · b = 0 ⇒ (2)(1) + (λ)(−2) + (1)(3) = 0 ⇒ 5 − 2λ = 0 ⇒ λ = 2.5.',
      },
      {
        id: 'm12-4',
        chapter: 'Probability',
        prompt: 'If P(A) = 0.6, P(B) = 0.5 and P(A ∩ B) = 0.3, what is P(A | B)?',
        options: ['0.3', '0.5', '0.6', '0.8'],
        correctIndex: 2,
        explanation:
          'Conditional probability P(A | B) = P(A ∩ B) / P(B) = 0.3 / 0.5 = 0.6.',
      },
    ],
    syllabus: [
      { id: 'm12-u1', unit: 'Relations, Functions & ITF', topics: 'Equivalence Relations, Bijective Functions, Principal Value Branch', weightage: '08 Marks' },
      { id: 'm12-u2', unit: 'Algebra (Matrices & Determinants)', topics: 'Symmetric/Skew-Symmetric, Adjoint, Inverse & System of Equations', weightage: '10 Marks' },
      { id: 'm12-u3', unit: 'Calculus (Highest Weightage)', topics: 'Continuity, Differentiability, AOD, Integrals, AOI & Differential Eq.', weightage: '35 Marks' },
      { id: 'm12-u4', unit: 'Vectors & 3D Geometry', topics: 'Dot & Cross Products, Shortest Distance Between Skew Lines', weightage: '14 Marks' },
      { id: 'm12-u5', unit: 'Linear Programming & Probability', topics: 'Feasible Regions, Bayes’ Theorem & Random Variables', weightage: '13 Marks' },
    ],
  },
  {
    id: 'cuet-jee-neet-diagnostic',
    subject: 'CUET / JEE / NEET Diagnostic',
    classLevel: 'Entrance Prep',
    boardTag: 'NTA Pattern · +4 / −1 Marking',
    duration: '15 Min Speed Check · 40 Q Full Set',
    totalMarks: 'NTA Pattern Blueprint',
    description:
      'Mixed high-speed diagnostic set designed to benchmark accuracy, negative-marking restraint, and NCERT concept recall.',
    questions: [
      {
        id: 'ent-1',
        chapter: 'Kinematics (JEE / NEET Physics)',
        prompt:
          'A ball is thrown vertically upward with speed 20 m/s (take g = 10 m/s²). What is the maximum height reached?',
        options: ['10 m', '20 m', '40 m', '15 m'],
        correctIndex: 1,
        explanation:
          'Using v² = u² − 2gH with v = 0 at top: H = u² / (2g) = 400 / 20 = 20 m.',
      },
      {
        id: 'ent-2',
        chapter: 'Chemical Bonding (JEE / NEET Chem)',
        prompt: 'According to VSEPR theory, the molecular geometry of SF₄ is:',
        options: ['Tetrahedral', 'Square planar', 'See-saw', 'Trigonal pyramidal'],
        correctIndex: 2,
        explanation:
          'Sulfur in SF₄ has 4 bond pairs and 1 lone pair (steric number 5, sp³d). The lone pair occupies an equatorial site, yielding a See-saw geometry.',
      },
      {
        id: 'ent-3',
        chapter: 'Genetics (NEET / CUET Biology)',
        prompt: 'In a typical Mendelian dihybrid cross (RrYy × RrYy), the phenotypic ratio in the F₂ generation is:',
        options: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '9 : 7'],
        correctIndex: 2,
        explanation:
          'Independent assortment of two heterozygous traits yields the classic 9 : 3 : 3 : 1 phenotypic ratio.',
      },
      {
        id: 'ent-4',
        chapter: 'CUET General Test (Quantitative)',
        prompt:
          'A student increases his daily study hours from 4 hours to 5 hours. What is the percentage increase?',
        options: ['20%', '25%', '15%', '30%'],
        correctIndex: 1,
        explanation:
          'Percentage increase = ((5 − 4) / 4) × 100 = (1 / 4) × 100 = 25%.',
      },
    ],
    syllabus: [
      { id: 'ent-u1', unit: 'High-Yield Physics Core', topics: 'Mechanics, Current Electricity, Modern Physics, Electrostatics & Optics', weightage: '30% Weight' },
      { id: 'ent-u2', unit: 'NCERT Chemistry Mastery', topics: 'Chemical Bonding, Thermodynamics, Coordination, GOC & Named Reactions', weightage: '30% Weight' },
      { id: 'ent-u3', unit: 'Maths / Biology Specialization', topics: 'Calculus & Vectors (JEE/CUET) or NCERT Botany & Zoology Line-by-Line (NEET)', weightage: '25% Weight' },
      { id: 'ent-u4', unit: 'CUET English & General Test', topics: 'Reading Comprehension, Vocabulary, Quantitative & Logical Reasoning', weightage: '15% Weight' },
    ],
  },
];

export const PARENT_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Rajeshwari Tiwari',
    role: 'Parent of Class 10 Student · Damodar Nagar',
    rating: '5.0',
    text: 'We tried two tuitions near Barra before finding Study Well Institute. Here teachers actually check classwork notebooks, conduct weekly Sunday tests without fail, and call parents immediately if marks dip.',
  },
  {
    id: 'rev-2',
    author: 'Dr. Vivek Awasthi',
    role: 'Parent of Class 12 PCB Student · Orient Hospital Road',
    rating: '5.0',
    text: 'My daughter gained immense confidence in Physics numericals and Organic Chemistry. The discipline, cleanliness, and approachable faculty make this the most dependable coaching center in Kanpur South.',
  },
  {
    id: 'rev-3',
    author: 'Sandeep Singh Chauhan',
    role: 'Parent of Class 8 & Class 11 Students · Barra-2',
    rating: '4.9',
    text: 'Both my children study here. Small batch sizes mean teachers recognize every student by name—never crowded lecture halls where average students get left behind.',
  },
];
