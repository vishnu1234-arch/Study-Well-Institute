import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  MessageCircle,
  Users,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../data/instituteData';
import { CourseProgram } from '../types';
import { ResilientImage } from './ResilientImage';

interface CourseDetailDrawerProps {
  course: CourseProgram | null;
  savedStudentName: string;
  onUpdateStudentName: (name: string) => void;
  onClose: () => void;
}

export function CourseDetailDrawer({
  course,
  savedStudentName,
  onUpdateStudentName,
  onClose,
}: CourseDetailDrawerProps) {
  const [studentName, setStudentName] = useState(savedStudentName);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState(0);

  useEffect(() => {
    setStudentName(savedStudentName);
    setSelectedSlotIndex(0);
  }, [course, savedStudentName]);

  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [course, onClose]);

  if (!course) return null;

  const activeSlot = course.timings[selectedSlotIndex] ?? course.timings[0];

  const whatsappHref = buildWhatsAppUrl({
    studentName: studentName.trim() || undefined,
    course: course.title,
    preferredSlot: `${activeSlot.label} (${activeSlot.days}, ${activeSlot.time})`,
    intent: `I want to book a Free Demo Class for ${course.title}.`,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col overflow-y-auto bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-amber-700">
              {course.indexLabel}. {course.audience} · {course.boards}
            </p>
            <h2
              id="course-drawer-title"
              className="truncate font-display text-xl font-bold text-slate-900"
            >
              {course.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close course details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 space-y-7 p-6">
          <div className="relative h-48 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <ResilientImage
              src={course.image}
              alt={course.imageAlt}
              fallbackTitle={course.title}
              className="h-full w-full object-cover"
            />
          </div>

          <p className="text-sm leading-relaxed text-slate-600">{course.summary}</p>

          {/* Compact Academic Parameters */}
          <div className="grid grid-cols-2 gap-4 border-y border-slate-200 py-4 text-sm">
            <div>
              <p className="text-xs text-slate-500">Batch Strength</p>
              <p className="mt-0.5 inline-flex items-center gap-1.5 font-mono font-semibold text-slate-900 tabular-nums">
                <Users className="h-4 w-4 text-amber-600" aria-hidden="true" />
                {course.batchSize}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Testing Rhythm</p>
              <p className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-slate-900">
                <Calendar className="h-4 w-4 text-amber-600" aria-hidden="true" />
                {course.weeklyTests}
              </p>
            </div>
          </div>

          {/* Subjects Covered */}
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Subjects Covered
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
              {course.subjects.map((subject) => (
                <li key={subject} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                  <span>{subject}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Batch Timings Selector */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-display text-base font-bold text-slate-900">
                Select Preferred Batch Timing
              </h3>
              <span className="text-xs text-slate-500">Pre-fills your WhatsApp request</span>
            </div>
            <div className="mt-3 space-y-2.5">
              {course.timings.map((slot, index) => {
                const isSelected = selectedSlotIndex === index;
                return (
                  <button
                    key={slot.label}
                    type="button"
                    onClick={() => setSelectedSlotIndex(index)}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-400'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">{slot.label}</p>
                      <p
                        className={`mt-0.5 inline-flex items-center gap-1.5 font-mono text-xs tabular-nums ${
                          isSelected ? 'text-amber-300' : 'text-slate-500'
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {slot.days} · {slot.time}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium whitespace-nowrap ${
                        isSelected ? 'text-white' : 'text-amber-700'
                      }`}
                    >
                      {slot.seatsStatus}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Key Program Highlights */}
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Key Classroom Highlights
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
              {course.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              Led by: <span className="font-medium text-slate-700">{course.facultyLead}</span>
            </p>
          </div>
        </div>

        {/* Sticky Drawer Footer with WhatsApp Booking */}
        <div className="sticky bottom-0 border-t border-slate-200 bg-slate-50 p-5">
          <div className="mb-3">
            <label
              htmlFor="drawer-student-name"
              className="block text-xs font-semibold text-slate-700"
            >
              Student Name (optional — included in your WhatsApp message)
            </label>
            <input
              id="drawer-student-name"
              type="text"
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                onUpdateStudentName(e.target.value);
              }}
              placeholder="e.g., Aarav Sharma"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
            />
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-amber-400"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Book Demo on WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
