import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, COURSE_PROGRAMS } from '../data/instituteData';
import { StudentLead } from '../types';

interface DemoBookingModalProps {
  isOpen: boolean;
  presetCourse?: string;
  lead: StudentLead | null;
  onSaveLead: (lead: StudentLead) => void;
  onClose: () => void;
}

export function DemoBookingModal({
  isOpen,
  presetCourse,
  lead,
  onSaveLead,
  onClose,
}: DemoBookingModalProps) {
  const [name, setName] = useState(lead?.name ?? '');
  const [course, setCourse] = useState(presetCourse || lead?.course || COURSE_PROGRAMS[1].title);
  const [phone, setPhone] = useState(lead?.phone ?? '');
  const [error, setError] = useState('');
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setName(lead?.name ?? '');
    setCourse(presetCourse || lead?.course || COURSE_PROGRAMS[1].title);
    setPhone(lead?.phone ?? '');
    setError('');
    setReadyUrl(null);
  }, [isOpen, presetCourse, lead]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError('Please enter the student name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    onSaveLead({
      name: cleanName,
      classLevel: course,
      phone: cleanPhone.slice(-10),
      course,
    });

    const url = buildWhatsAppUrl({
      studentName: cleanName,
      course,
      phone: cleanPhone.slice(-10),
      intent: 'I would like to book a Free Demo Class at Study Well Institute.',
    });

    setError('');
    setReadyUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 bg-slate-900 px-6 py-5 text-white">
          <div>
            <p className="text-xs font-semibold text-amber-400">
              2 Free Trial Classes · Damodar Nagar, Kanpur
            </p>
            <h2
              id="demo-modal-title"
              className="mt-1 font-display text-xl font-bold text-white"
            >
              Book Your Free Demo Class
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo booking modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6" noValidate>
          <div>
            <label
              htmlFor="modal-student-name"
              className="block text-xs font-semibold text-slate-700"
            >
              Student Name <span className="text-rose-600">*</span>
            </label>
            <input
              id="modal-student-name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder="e.g., Kavya Srivastava"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="modal-course"
              className="block text-xs font-semibold text-slate-700"
            >
              Course / Target Program <span className="text-rose-600">*</span>
            </label>
            <select
              id="modal-course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            >
              {COURSE_PROGRAMS.map((program) => (
                <option key={program.id} value={program.title}>
                  {program.title}
                </option>
              ))}
              {presetCourse &&
                !COURSE_PROGRAMS.some((p) => p.title === presetCourse) && (
                  <option value={presetCourse}>{presetCourse}</option>
                )}
            </select>
          </div>

          <div>
            <label
              htmlFor="modal-phone"
              className="block text-xs font-semibold text-slate-700"
            >
              Phone / WhatsApp Number <span className="text-rose-600">*</span>
            </label>
            <input
              id="modal-phone"
              type="tel"
              inputMode="numeric"
              required
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError('');
              }}
              placeholder="10-digit mobile number"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-semibold text-rose-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-amber-400 cursor-pointer"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Confirm Demo on WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {readyUrl && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
              <p className="inline-flex items-center gap-1.5 font-bold text-emerald-950">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                Booking message prepared!
              </p>
              <a
                href={readyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-bold text-slate-900 underline hover:text-amber-700"
              >
                Tap here if WhatsApp did not launch
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
