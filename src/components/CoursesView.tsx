import { ArrowRight, Calendar, Check, Clock, Users } from 'lucide-react';
import { COURSE_PROGRAMS } from '../data/instituteData';
import { CourseProgram } from '../types';
import { ResilientImage } from './ResilientImage';

interface CoursesViewProps {
  onSelectCourse: (course: CourseProgram) => void;
  onOpenDemoModal: (presetCourse?: string) => void;
}

export function CoursesView({ onSelectCourse, onOpenDemoModal }: CoursesViewProps) {
  return (
    <div className="bg-slate-50">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-sm font-semibold text-amber-400">
            Damodar Nagar Campus · 2026–27 Academic Session
          </p>
          <div className="mt-2 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Courses &amp; Batch Schedules
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
                Select any program card below to inspect complete subject coverage,
                morning/evening batch slots, testing structure, and book a free demo class
                on WhatsApp.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenDemoModal()}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Free Demo Class
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Interactive 4-Program Cards Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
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
              <div className="relative h-56 overflow-hidden bg-slate-100">
                <ResilientImage
                  src={course.image}
                  alt={course.imageAlt}
                  fallbackTitle={course.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-xs font-medium text-amber-300">
                      {course.indexLabel}. {course.audience}
                    </p>
                    <h2 className="mt-0.5 font-display text-2xl font-bold text-white">
                      {course.title}
                    </h2>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
                    <span>{course.boards}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {course.batchSize}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{course.weeklyTests}</span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                    {course.summary}
                  </p>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="text-xs font-semibold text-slate-900">
                      Core Subjects Included
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600">
                      {course.subjects.slice(0, 3).map((subj) => (
                        <li key={subj} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                            aria-hidden="true"
                          />
                          <span>{subj}</span>
                        </li>
                      ))}
                      {course.subjects.length > 3 && (
                        <li className="pl-6 text-xs font-medium text-amber-700">
                          + {course.subjects.length - 3} more module
                          {course.subjects.length - 3 > 1 ? 's' : ''} inside batch details
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="text-xs font-semibold text-slate-900">
                      Available Timings
                    </p>
                    <div className="mt-2 space-y-1.5">
                      {course.timings.slice(0, 2).map((slot) => (
                        <div
                          key={slot.label}
                          className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600"
                        >
                          <span className="font-medium text-slate-800">{slot.label}</span>
                          <span className="font-mono text-slate-600 tabular-nums">
                            {slot.days} · {slot.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                  <span className="text-xs font-medium text-slate-500">
                    Click for syllabus, timings &amp; WhatsApp demo
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 group-hover:text-amber-700 transition-colors whitespace-nowrap">
                    Inspect Batch
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quick Batch Comparison Table */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-amber-700">At-a-Glance Timetable</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Quick Batch Comparison
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              All batches run offline at Plot No. 42, Orient Hospital Road, Damodar Nagar
            </p>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                  <th className="px-5 py-3.5">Program</th>
                  <th className="px-5 py-3.5">Primary Timings</th>
                  <th className="px-5 py-3.5">Batch Cap</th>
                  <th className="px-5 py-3.5">Assessment Cadence</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {COURSE_PROGRAMS.map((course) => (
                  <tr
                    key={course.id}
                    className="transition-colors hover:bg-slate-50/80"
                  >
                    <td className="px-5 py-4">
                      <p className="font-display font-bold text-slate-900">
                        {course.title}
                      </p>
                      <p className="text-xs text-slate-500">{course.boards}</p>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-700 tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                        {course.timings[0].time}
                      </span>
                      <div className="mt-0.5 text-slate-500">
                        + {course.timings.length - 1} more slots
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs font-medium text-slate-800 tabular-nums">
                      {course.batchSize}
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        {course.weeklyTests}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectCourse(course)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white whitespace-nowrap cursor-pointer"
                      >
                        View Timings
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
