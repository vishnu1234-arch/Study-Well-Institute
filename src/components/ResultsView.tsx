import { useMemo, useState } from 'react';
import { ArrowRight, Award } from 'lucide-react';
import { TOPPER_PROFILES } from '../data/instituteData';
import { TopperCategory, TopperProfile } from '../types';

interface ResultsViewProps {
  onSelectTopper: (topper: TopperProfile) => void;
  onOpenDemoModal: (presetCourse?: string) => void;
}

const CATEGORIES: TopperCategory[] = ['All', 'Class 10', 'Class 12', 'CUET / Entrance'];

export function ResultsView({ onSelectTopper, onOpenDemoModal }: ResultsViewProps) {
  const [activeCategory, setActiveCategory] = useState<TopperCategory>('All');

  const filteredToppers = useMemo(() => {
    if (activeCategory === 'All') return TOPPER_PROFILES;
    return TOPPER_PROFILES.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    return {
      All: TOPPER_PROFILES.length,
      'Class 10': TOPPER_PROFILES.filter((t) => t.category === 'Class 10').length,
      'Class 12': TOPPER_PROFILES.filter((t) => t.category === 'Class 12').length,
      'CUET / Entrance': TOPPER_PROFILES.filter((t) => t.category === 'CUET / Entrance')
        .length,
    };
  }, []);

  return (
    <div className="bg-slate-50">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-sm font-semibold text-amber-400">
            Verified Hall of Merit · Damodar Nagar &amp; Barra, Kanpur
          </p>
          <div className="mt-2 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Results &amp; Toppers
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
                Filter by exam track and click any student card to view their complete
                subject-wise marks breakdown, batch preparation notes, and testimonial.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6 border-t border-slate-800 pt-5 lg:border-t-0 lg:pt-0">
              <div>
                <p className="font-mono text-2xl font-semibold text-amber-400 tabular-nums">
                  98.4%
                </p>
                <p className="text-xs text-slate-400">Highest Class 10</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-amber-400 tabular-nums">
                  96.8%
                </p>
                <p className="text-xs text-slate-400">Highest Class 12</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-semibold text-amber-400 tabular-nums">
                  98.7%ile
                </p>
                <p className="text-xs text-slate-400">Top JEE / CUET</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar & Toppers Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
          {/* Interactive Segmented Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter results by exam category"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-200/80 p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-white/70 hover:text-slate-900'
                  }`}
                >
                  {category}{' '}
                  <span
                    className={`ml-1 font-mono text-xs tabular-nums ${
                      isSelected ? 'text-amber-400' : 'text-slate-500'
                    }`}
                  >
                    ({counts[category]})
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500">
            Showing{' '}
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              {filteredToppers.length}
            </span>{' '}
            verified student scorecards
          </p>
        </div>

        {/* Clickable Student Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredToppers.map((student) => (
            <button
              key={student.id}
              type="button"
              onClick={() => onSelectTopper(student)}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 text-left transition-all duration-200 hover:border-slate-400 hover:shadow-md focus-visible:outline-2 focus-visible:outline-amber-500 cursor-pointer"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-900 font-display text-sm font-bold text-amber-400">
                      {student.initials}
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                        {student.name}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {student.examTitle} · {student.year}
                      </p>
                    </div>
                  </div>
                  <Award
                    className="h-5 w-5 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-5 border-y border-slate-100 py-4">
                  <p className="font-mono text-3xl font-semibold text-slate-900 tabular-nums">
                    {student.headlineMetric}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-amber-700">
                    {student.metricSublabel}
                  </p>
                </div>

                <p className="mt-4 text-xs font-medium text-slate-700">
                  {student.improvementNote}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">
                  “{student.quote}”
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                <span className="truncate pr-2 text-slate-500">
                  {student.schoolOrCollege}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-slate-900 group-hover:text-amber-700">
                  Score Breakdown
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-xl border border-slate-200 bg-slate-900 p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Aiming for 95%+ Boards or a Top Entrance Rank This Year?
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Attend two free demo classes at our Orient Hospital Road campus before
              enrolling.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenDemoModal()}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Free Demo Class
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
