import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  MapPin,
  Star,
} from 'lucide-react';
import {
  COURSE_PROGRAMS,
  GOOGLE_MAPS_URL,
  INSTITUTE_INFO,
  MEDIA_ASSETS,
  PARENT_REVIEWS,
  TOPPER_PROFILES,
} from '../data/instituteData';
import { CourseProgram, TopperProfile, ViewId } from '../types';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  onNavigate: (view: ViewId) => void;
  onSelectCourse: (course: CourseProgram) => void;
  onSelectTopper: (topper: TopperProfile) => void;
  onOpenDemoModal: (presetCourse?: string) => void;
}

const QUICK_STATS = [
  {
    value: '4.9★',
    label: 'Google Rating',
    detail: '625+ verified student & parent reviews',
  },
  {
    value: '1,800+',
    label: 'Board & Entrance Results',
    detail: '90%+ board achievers & top UG selections',
  },
  {
    value: '18–24',
    label: 'Students Per Batch',
    detail: 'Personal notebook checks & doubt focus',
  },
  {
    value: '12+ Yrs',
    label: 'Kanpur South Legacy',
    detail: 'Damodar Nagar & Barra Bypass Road',
  },
];

export function HomeView({
  onNavigate,
  onSelectCourse,
  onSelectTopper,
  onOpenDemoModal,
}: HomeViewProps) {
  const featuredToppers = TOPPER_PROFILES.slice(0, 3);

  return (
    <div className="bg-slate-50">
      {/* High-Trust Hero Section */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Editorial Copy */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-300">
                  <span className="inline-flex items-center gap-1 font-mono font-semibold text-amber-400 tabular-nums">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                    {INSTITUTE_INFO.googleRating}★ Google Rating
                  </span>
                  <span aria-hidden="true" className="text-slate-500">
                    ·
                  </span>
                  <span className="font-mono text-white tabular-nums">
                    {INSTITUTE_INFO.reviewCount} Student Reviews
                  </span>
                  <span aria-hidden="true" className="text-slate-500">
                    ·
                  </span>
                  <span>{INSTITUTE_INFO.neighborhoods}</span>
                </div>

                <h1 className="mt-5 max-w-2xl font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                  Focused Academic Coaching for Board Toppers &amp; Entrance Ranks
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  Structured offline batches for Class 6–12 (CBSE / ICSE), CUET, JEE, and
                  NEET at Orient Hospital Road, Damodar Nagar. Small batch sizes, weekly
                  board-pattern testing, and direct parent feedback every month.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenDemoModal()}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-amber-400 whitespace-nowrap cursor-pointer"
                  >
                    Book Free Demo Class
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('courses')}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-600 bg-slate-800/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                  >
                    Explore Batches
                  </button>
                </div>
              </div>

              <div className="mt-10 border-t border-slate-800 pt-5 text-sm text-slate-300">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                    <span>
                      Plot No. 42, Orient Hospital Road, near Barra Bypass Road, Damodar Nagar
                    </span>
                  </span>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-amber-400 transition-colors hover:text-amber-300 whitespace-nowrap"
                  >
                    Directions
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Hero Dominant Visual */}
            <div className="relative min-h-[280px] overflow-hidden rounded-xl border border-slate-800 bg-slate-800 lg:col-span-5 lg:min-h-[420px]">
              <ResilientImage
                src={MEDIA_ASSETS.heroClassroom}
                alt="Students learning Physics and Mathematics in a bright Study Well Institute classroom in Kanpur"
                fallbackTitle="Study Well Institute Classroom · Damodar Nagar"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-xs font-medium text-amber-300">
                  Damodar Nagar Campus · Offline Classroom Batches
                </p>
                <p className="mt-1 font-display text-base font-bold text-white">
                  Morning, After-School &amp; Evening Slots Open for 2026–27 Session
                </p>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Quick Stats Strip */}
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 lg:grid-cols-4">
            {QUICK_STATS.map((stat) => (
              <div key={stat.label} className="bg-slate-900/95 p-5 sm:p-6">
                <p className="font-mono text-2xl font-semibold text-amber-400 tabular-nums sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-display text-sm font-semibold text-white">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-amber-700">
              Academic Programs · 2026–27 Intake
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Four Dedicated Tracks from Foundation to Entrance
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('courses')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors hover:text-amber-700 whitespace-nowrap cursor-pointer"
          >
            Compare All Batch Timings
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {COURSE_PROGRAMS.map((course) => (
            <article
              key={course.id}
              onClick={() => onSelectCourse(course)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCourse(course);
                }
              }}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:border-slate-400 hover:shadow-md focus-visible:outline-2 focus-visible:outline-amber-500 cursor-pointer"
            >
              <div className="grid flex-1 sm:grid-cols-12">
                <div className="relative h-48 overflow-hidden bg-slate-100 sm:col-span-5 sm:h-full">
                  <ResilientImage
                    src={course.image}
                    alt={course.imageAlt}
                    fallbackTitle={course.shortTitle}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-amber-700">
                        {course.indexLabel}.
                      </span>
                      <span>{course.audience}</span>
                      <span aria-hidden="true">·</span>
                      <span>{course.batchSize}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                      {course.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {course.summary}
                    </p>

                    <p className="mt-4 text-xs font-medium text-slate-500">
                      {course.boards} · {course.weeklyTests}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-semibold text-slate-900">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-amber-600" aria-hidden="true" />
                      {course.timings.length} Batch Timings
                    </span>
                    <span className="inline-flex items-center gap-1 text-amber-700 group-hover:translate-x-0.5 transition-transform">
                      View Details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Proof of Results & Parent Reviews (Claim-to-Proof Adjacency) */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-amber-700">
                Proven Kanpur Results · Verified Scorecards
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Recent Toppers from Damodar Nagar &amp; Barra
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('results')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors hover:text-amber-700 whitespace-nowrap cursor-pointer"
            >
              Explore All Toppers &amp; Scorecards
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredToppers.map((topper) => (
              <button
                key={topper.id}
                type="button"
                onClick={() => onSelectTopper(topper)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6 text-left transition-all duration-200 hover:border-slate-400 hover:bg-white hover:shadow-sm cursor-pointer"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-900 font-display text-sm font-bold text-amber-400">
                        {topper.initials}
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                          {topper.name}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {topper.examTitle} · {topper.year}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 border-y border-slate-200/80 py-3.5">
                    <p className="font-mono text-3xl font-semibold text-slate-900 tabular-nums">
                      {topper.headlineMetric}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-amber-700">
                      {topper.metricSublabel}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    “{topper.quote}”
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between text-xs font-semibold text-slate-900">
                  <span className="text-slate-500">{topper.schoolOrCollege}</span>
                  <span className="inline-flex items-center gap-1 text-amber-700">
                    Scorecard
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Parent Reviews Strip */}
          <div className="mt-14 border-t border-slate-200 pt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-xl font-bold text-slate-900">
                What Parents Around Barra &amp; Damodar Nagar Say
              </h3>
              <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                4.9 / 5.0 Average · 625+ Google Reviews
              </span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {PARENT_REVIEWS.map((review) => (
                <blockquote
                  key={review.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
                >
                  <p className="text-sm leading-relaxed text-slate-700">
                    “{review.text}”
                  </p>
                  <footer className="mt-5 border-t border-slate-100 pt-4">
                    <p className="font-display text-sm font-bold text-slate-900">
                      {review.author}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {review.role} · Rated{' '}
                      <span className="font-mono font-semibold text-amber-700 tabular-nums">
                        {review.rating}★
                      </span>
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Free Study Material & Campus Visit Split */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 sm:p-9 lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-amber-700">
                Free Student Resource Portal
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Practice Sample Papers &amp; Chapter Weightage Checklists
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Test your board and entrance readiness right on screen with interactive
                Class 10, Class 12, and CUET/JEE/NEET diagnostic questions—plus live
                chapter completion trackers aligned to current CBSE, ICSE, and NTA
                blueprints.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-slate-100 py-4 text-sm">
                <div>
                  <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    6 Subjects
                  </p>
                  <p className="text-xs text-slate-500">Maths, Science, Physics, Chem &amp; NTA</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                    Instant Key
                  </p>
                  <p className="text-xs text-slate-500">Step-by-step faculty explanations</p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('materials')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="h-4 w-4 text-amber-400" aria-hidden="true" />
                Open Free Study Material
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
              >
                Visit Damodar Nagar Campus
              </button>
            </div>
          </div>

          <div className="relative min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-900 lg:col-span-6">
            <ResilientImage
              src={MEDIA_ASSETS.campusCenter}
              alt="Study Well Institute library and parent counseling center on Orient Hospital Road, Kanpur"
              fallbackTitle="Orient Hospital Road Campus · Kanpur"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-xs font-medium text-amber-300">
                Walk-In Academic Counseling · Mon–Sun
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                {INSTITUTE_INFO.addressLine1}, {INSTITUTE_INFO.addressLine2}
              </h3>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-sm font-bold text-slate-900 transition-colors hover:bg-amber-400 whitespace-nowrap"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Open in Google Maps
                </a>
                <button
                  type="button"
                  onClick={() => onOpenDemoModal()}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/30 bg-slate-900/70 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-900 whitespace-nowrap cursor-pointer"
                >
                  Schedule Campus Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
