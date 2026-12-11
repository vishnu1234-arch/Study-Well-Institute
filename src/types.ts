export type ViewId = 'home' | 'courses' | 'results' | 'materials' | 'contact';

export type TopperCategory = 'All' | 'Class 10' | 'Class 12' | 'CUET / Entrance';

export interface BatchSlot {
  label: string;
  days: string;
  time: string;
  seatsStatus: string;
}

export interface CourseProgram {
  id: string;
  indexLabel: string;
  title: string;
  shortTitle: string;
  audience: string;
  boards: string;
  summary: string;
  subjects: string[];
  timings: BatchSlot[];
  highlights: string[];
  batchSize: string;
  weeklyTests: string;
  facultyLead: string;
  image: string;
  imageAlt: string;
}

export interface SubjectScore {
  subject: string;
  marks: number;
  maxMarks: number;
}

export interface TopperProfile {
  id: string;
  name: string;
  initials: string;
  category: Exclude<TopperCategory, 'All'>;
  examTitle: string;
  headlineMetric: string;
  metricSublabel: string;
  year: string;
  schoolOrCollege: string;
  batchTaken: string;
  improvementNote: string;
  quote: string;
  scores: SubjectScore[];
}

export interface SampleQuestion {
  id: string;
  prompt: string;
  chapter: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SyllabusUnit {
  id: string;
  unit: string;
  topics: string;
  weightage: string;
}

export interface StudyMaterialItem {
  id: string;
  subject: string;
  classLevel: string;
  boardTag: string;
  duration: string;
  totalMarks: string;
  description: string;
  questions: SampleQuestion[];
  syllabus: SyllabusUnit[];
}

export interface StudentLead {
  name: string;
  classLevel: string;
  phone: string;
  course?: string;
}
