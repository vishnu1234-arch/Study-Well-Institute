import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/instituteData';
import { StudentLead, ViewId } from '../types';

interface FloatingWhatsAppButtonProps {
  lead: StudentLead | null;
  activeView: ViewId;
}

const VIEW_INTENT_MAP: Record<ViewId, string> = {
  home: 'I would like to book a Free Demo Class at Study Well Institute.',
  courses: 'I am viewing Courses & Batches and would like batch timings and fee details.',
  results: 'I saw Study Well Institute topper results and want to inquire about admissions.',
  materials: 'I would like full solved sample papers and demo class details.',
  contact: 'I would like directions and counseling appointment details for Damodar Nagar campus.',
};

export function FloatingWhatsAppButton({
  lead,
  activeView,
}: FloatingWhatsAppButtonProps) {
  const href = buildWhatsAppUrl({
    studentName: lead?.name,
    course: lead?.course,
    classLevel: lead?.classLevel,
    intent: VIEW_INTENT_MAP[activeView],
  });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Study Well Institute"
      className="fixed bottom-5 right-5 z-30 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-slate-800 bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-slate-800"
    >
      <MessageCircle className="h-5 w-5 text-amber-400" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
