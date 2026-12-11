import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  COURSE_PROGRAMS,
  GOOGLE_MAPS_URL,
  INSTITUTE_INFO,
  MEDIA_ASSETS,
} from '../data/instituteData';
import { StudentLead } from '../types';
import { ResilientImage } from './ResilientImage';

interface ContactViewProps {
  lead: StudentLead | null;
  onSaveLead: (lead: StudentLead) => void;
}

const TIMING_PREFERENCES = [
  'Morning Batch (07:30 AM – 10:30 AM)',
  'After-School Batch (03:30 PM – 06:00 PM)',
  'Evening Batch (06:00 PM – 08:15 PM)',
  'Weekend / Sunday Counseling Visit',
];

export function ContactView({ lead, onSaveLead }: ContactViewProps) {
  const [name, setName] = useState(lead?.name ?? '');
  const [course, setCourse] = useState(lead?.course ?? COURSE_PROGRAMS[1].title);
  const [phone, setPhone] = useState(lead?.phone ?? '');
  const [preferredSlot, setPreferredSlot] = useState(TIMING_PREFERENCES[1]);
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setError('Please enter the student name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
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
      preferredSlot,
      phone: cleanPhone.slice(-10),
      intent: 'I would like to book a Free Demo Class & campus counseling visit.',
    });

    setError('');
    setSubmittedUrl(url);

    // Trigger outbound navigation safely via native anchor element (avoids window.open)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section className="border-b border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-sm font-semibold text-amber-400">
            Damodar Nagar &amp; Barra · Kanpur South Campus
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Visit Campus or Book Your Free Demo Class
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            Meet our subject faculty in person at Orient Hospital Road, review previous
            toppers’ notebooks, or message our counseling desk directly on WhatsApp.
          </p>
        </div>
      </section>

      {/* Main Split: Campus Info + Booking Form */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Address, Maps & Visiting Details */}
          <div className="space-y-6 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="relative h-56 bg-slate-900">
                <ResilientImage
                  src={MEDIA_ASSETS.campusCenter}
                  alt="Study Well Institute campus counseling area on Orient Hospital Road, Damodar Nagar, Kanpur"
                  fallbackTitle="Orient Hospital Road · Damodar Nagar"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-medium text-amber-300">
                    4.9★ Google Verified Location · 625+ Reviews
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold">
                    {INSTITUTE_INFO.name} — Main Campus
                  </p>
                </div>
              </div>

              <div className="space-y-5 p-6">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-base font-bold text-slate-900">
                      Institute Address
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {INSTITUTE_INFO.addressLine1}
                      <br />
                      {INSTITUTE_INFO.addressLine2}
                      <br />
                      {INSTITUTE_INFO.cityPin}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-base font-bold text-slate-900">
                      Admissions &amp; Counseling Desk
                    </h2>
                    <a
                      href={`tel:+${INSTITUTE_INFO.phoneRaw}`}
                      className="mt-1 inline-block font-mono text-base font-semibold text-slate-900 transition-colors hover:text-amber-700 tabular-nums"
                    >
                      {INSTITUTE_INFO.phoneDisplay}
                    </a>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Direct call or WhatsApp for batch availability &amp; fee counseling
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <h2 className="font-display text-base font-bold text-slate-900">
                      Campus Hours
                    </h2>
                    <dl className="mt-2 space-y-1.5 text-sm">
                      {INSTITUTE_INFO.officeHours.map((item) => (
                        <div
                          key={item.days}
                          className="flex flex-wrap items-center justify-between gap-2"
                        >
                          <dt className="text-slate-600">{item.days}</dt>
                          <dd className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                            {item.hours}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
                  >
                    <MapPin className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    Open in Google Maps
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={`tel:+${INSTITUTE_INFO.phoneRaw}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4 text-amber-600" aria-hidden="true" />
                    Call Desk
                  </a>
                </div>
              </div>
            </div>

            {/* Landmarks Guide */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-base font-bold text-slate-900">
                How to Reach Orient Hospital Road
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {INSTITUTE_INFO.landmarks.map((landmark) => (
                  <li key={landmark} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                    />
                    <span>{landmark}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive Demo Booking Form -> WhatsApp */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-6">
            <p className="text-xs font-semibold text-amber-700">
              Instant WhatsApp Confirmation
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
              Book a Free Demo Class
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Attend two full classroom lectures free before taking admission. Fill in
              your details below to open a pre-filled WhatsApp booking message directly
              with our Damodar Nagar desk.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Student Full Name <span className="text-rose-600">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError('');
                  }}
                  placeholder="e.g., Divyansh Mishra"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-course"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Select Course / Batch <span className="text-rose-600">*</span>
                </label>
                <select
                  id="contact-course"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                >
                  {COURSE_PROGRAMS.map((program) => (
                    <option key={program.id} value={program.title}>
                      {program.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-timing"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Preferred Timing
                </label>
                <select
                  id="contact-timing"
                  value={preferredSlot}
                  onChange={(e) => setPreferredSlot(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                >
                  {TIMING_PREFERENCES.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Parent / Student Phone Number <span className="text-rose-600">*</span>
                </label>
                <input
                  id="contact-phone"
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
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-amber-400 cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book Demo on WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {submittedUrl && (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-emerald-950">
                      WhatsApp Demo Request Ready for {name.trim()}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                      Course: <span className="font-semibold">{course}</span> ·{' '}
                      {preferredSlot}. If WhatsApp did not open automatically, use the
                      direct link below:
                    </p>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-slate-800"
                    >
                      Open Pre-Filled WhatsApp Chat
                      <ArrowUpRight className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
