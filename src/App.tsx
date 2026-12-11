import { useEffect, useState } from 'react';
import { ContactView } from './components/ContactView';
import { CourseDetailDrawer } from './components/CourseDetailDrawer';
import { CoursesView } from './components/CoursesView';
import { DemoBookingModal } from './components/DemoBookingModal';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { Navbar } from './components/Navbar';
import { ResultsView } from './components/ResultsView';
import { StudyMaterialView } from './components/StudyMaterialView';
import { TopperModal } from './components/TopperModal';
import { CourseProgram, StudentLead, TopperProfile, ViewId } from './types';

const STORAGE_KEYS = {
  lead: 'studywell_student_lead_v1',
  unlocked: 'studywell_unlocked_materials_v1',
  syllabus: 'studywell_syllabus_checked_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [selectedCourse, setSelectedCourse] = useState<CourseProgram | null>(null);
  const [selectedTopper, setSelectedTopper] = useState<TopperProfile | null>(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoPresetCourse, setDemoPresetCourse] = useState<string | undefined>(undefined);

  const [lead, setLead] = useState<StudentLead | null>(() =>
    readStorage<StudentLead | null>(STORAGE_KEYS.lead, null),
  );
  const [unlockedMaterialIds, setUnlockedMaterialIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.unlocked, []),
  );
  const [checkedSyllabusIds, setCheckedSyllabusIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.syllabus, []),
  );

  useEffect(() => {
    try {
      if (lead) {
        window.localStorage.setItem(STORAGE_KEYS.lead, JSON.stringify(lead));
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [lead]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.unlocked,
        JSON.stringify(unlockedMaterialIds),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [unlockedMaterialIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.syllabus,
        JSON.stringify(checkedSyllabusIds),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedSyllabusIds]);

  const handleNavigate = (view: ViewId) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDemoModal = (presetCourse?: string) => {
    setDemoPresetCourse(presetCourse);
    setDemoModalOpen(true);
  };

  const handleSaveLead = (nextLead: StudentLead) => {
    setLead((prev) => ({
      name: nextLead.name || prev?.name || '',
      classLevel: nextLead.classLevel || prev?.classLevel || '',
      phone: nextLead.phone || prev?.phone || '',
      course: nextLead.course || prev?.course,
    }));
  };

  const handleUpdateStudentName = (name: string) => {
    setLead((prev) => ({
      name,
      classLevel: prev?.classLevel ?? '',
      phone: prev?.phone ?? '',
      course: prev?.course,
    }));
  };

  const handleUnlockMaterial = (materialId: string, leadInfo: StudentLead) => {
    handleSaveLead(leadInfo);
    setUnlockedMaterialIds((prev) =>
      prev.includes(materialId) ? prev : [...prev, materialId],
    );
  };

  const handleToggleSyllabusUnit = (unitId: string) => {
    setCheckedSyllabusIds((prev) =>
      prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId],
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenDemoModal={handleOpenDemoModal}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectCourse={(course) => setSelectedCourse(course)}
            onSelectTopper={(topper) => setSelectedTopper(topper)}
            onOpenDemoModal={handleOpenDemoModal}
          />
        )}

        {activeView === 'courses' && (
          <CoursesView
            onSelectCourse={(course) => setSelectedCourse(course)}
            onOpenDemoModal={handleOpenDemoModal}
          />
        )}

        {activeView === 'results' && (
          <ResultsView
            onSelectTopper={(topper) => setSelectedTopper(topper)}
            onOpenDemoModal={handleOpenDemoModal}
          />
        )}

        {activeView === 'materials' && (
          <StudyMaterialView
            lead={lead}
            unlockedIds={unlockedMaterialIds}
            checkedSyllabusIds={checkedSyllabusIds}
            onUnlockMaterial={handleUnlockMaterial}
            onToggleSyllabusUnit={handleToggleSyllabusUnit}
          />
        )}

        {activeView === 'contact' && (
          <ContactView lead={lead} onSaveLead={handleSaveLead} />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenDemoModal={handleOpenDemoModal}
      />

      {/* Interactive Drawers & Modals */}
      <CourseDetailDrawer
        course={selectedCourse}
        savedStudentName={lead?.name ?? ''}
        onUpdateStudentName={handleUpdateStudentName}
        onClose={() => setSelectedCourse(null)}
      />

      <TopperModal
        topper={selectedTopper}
        onClose={() => setSelectedTopper(null)}
        onBookBatchDemo={(batchName) => handleOpenDemoModal(batchName)}
      />

      <DemoBookingModal
        isOpen={demoModalOpen}
        presetCourse={demoPresetCourse}
        lead={lead}
        onSaveLead={handleSaveLead}
        onClose={() => setDemoModalOpen(false)}
      />

      <FloatingWhatsAppButton lead={lead} activeView={activeView} />
    </div>
  );
}
