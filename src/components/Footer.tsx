import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  GOOGLE_MAPS_URL,
  INSTITUTE_INFO,
} from '../data/instituteData';
import { ViewId } from '../types';

interface FooterProps {
  onNavigate: (view: ViewId) => void;
  onOpenDemoModal: (presetCourse?: string) => void;
}

export function Footer({ onNavigate, onOpenDemoModal }: FooterProps) {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Trust Summary */}
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold tracking-tight text-white">
              {INSTITUTE_INFO.name}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
              Structured classroom coaching for Class 6–12 CBSE &amp; ICSE Boards, CUET,
              JEE, and NEET in Damodar Nagar &amp; Barra, Kanpur. Rated{' '}
              <span className="font-mono font-semibold text-amber-400 tabular-nums">
                {INSTITUTE_INFO.googleRating}★
              </span>{' '}
              across{' '}
              <span className="font-mono font-semibold text-white tabular-nums">
                {INSTITUTE_INFO.reviewCount}
              </span>{' '}
              verified student and parent reviews on Google.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenDemoModal()}
                className="rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-900 transition-colors hover:bg-amber-400 whitespace-nowrap cursor-pointer"
              >
                Book Free Demo Class
              </button>
              <a
                href={buildWhatsAppUrl({
                  intent: 'I would like to inquire about admissions and batch timings.',
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-slate-500 hover:bg-slate-800 whitespace-nowrap"
              >
                WhatsApp Counseling
                <ArrowUpRight className="h-4 w-4 text-amber-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Institute Sections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['courses', 'Courses & Batches'],
                  ['results', 'Results & Toppers'],
                  ['materials', 'Free Study Material'],
                  ['contact', 'Contact & Campus Map'],
                ] as [ViewId, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="text-slate-300 transition-colors hover:text-amber-400 cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus Address & Direct Contact */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Campus Location
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <p className="leading-relaxed">
                {INSTITUTE_INFO.addressLine1}
                <br />
                {INSTITUTE_INFO.addressLine2}
                <br />
                {INSTITUTE_INFO.cityPin}
              </p>

              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={`tel:+${INSTITUTE_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2 font-mono text-sm font-medium text-white transition-colors hover:text-amber-400 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  {INSTITUTE_INFO.phoneDisplay}
                </a>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-amber-400 transition-colors hover:text-amber-300"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Open in Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {INSTITUTE_INFO.name}, Damodar Nagar, Kanpur. All
            rights reserved.
          </p>
          <p className="font-mono tabular-nums">
            Mon–Sat: 07:30 AM – 08:30 PM · Sun: 09:00 AM – 02:00 PM
          </p>
        </div>
      </div>
    </footer>
  );
}
