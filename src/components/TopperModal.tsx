import { useEffect } from 'react';
import { ArrowRight, Award, X } from 'lucide-react';
import { TopperProfile } from '../types';

interface TopperModalProps {
  topper: TopperProfile | null;
  onClose: () => void;
  onBookBatchDemo: (batchName: string) => void;
}

export function TopperModal({
  topper,
  onClose,
  onBookBatchDemo,
}: TopperModalProps) {
  useEffect(() => {
    if (!topper) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [topper, onClose]);

  if (!topper) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="topper-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-900 px-6 py-5 text-white">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-amber-500 font-display text-lg font-extrabold text-slate-900">
              {topper.initials}
            </div>
            <div>
              <p className="text-xs font-medium text-amber-300">
                {topper.examTitle} · {topper.year} · {topper.batchTaken}
              </p>
              <h2
                id="topper-modal-title"
                className="mt-0.5 font-display text-2xl font-bold text-white"
              >
                {topper.name}
              </h2>
              <p className="text-xs text-slate-300">{topper.schoolOrCollege}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close score breakdown"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6">
          {/* Headline Achievement Banner */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold text-slate-500">Verified Result</p>
              <p className="mt-1 font-mono text-3xl font-semibold text-slate-900 tabular-nums">
                {topper.headlineMetric}
              </p>
              <p className="text-xs font-semibold text-amber-700">
                {topper.metricSublabel}
              </p>
            </div>
            <div className="max-w-xs border-t border-slate-200 pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                <Award className="h-4 w-4 text-amber-600" aria-hidden="true" />
                Key Growth Milestone
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {topper.improvementNote}
              </p>
            </div>
          </div>

          {/* Subject-Wise Score Breakdown Table */}
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">
              Subject-Wise Score Breakdown
            </h3>
            <div className="mt-3 overflow-hidden rounded-lg border border-slate-200">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <th className="px-4 py-2.5">Subject / Paper</th>
                    <th className="px-4 py-2.5">Performance</th>
                    <th className="px-4 py-2.5 text-right">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {topper.scores.map((item) => {
                    const pct = Math.min(100, Math.round((item.marks / item.maxMarks) * 100));
                    return (
                      <tr key={item.subject}>
                        <td className="px-4 py-3 font-medium text-slate-800">
                          {item.subject}
                        </td>
                        <td className="px-4 py-3">
                          <div className="h-2 w-full max-w-[160px] overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-amber-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-sm font-semibold text-slate-900 tabular-nums">
                          {item.marks}
                          <span className="text-xs font-normal text-slate-400">
                            /{item.maxMarks}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Attributable Student Testimonial */}
          <blockquote className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
            <p className="text-sm leading-relaxed text-slate-700">
              “{topper.quote}”
            </p>
            <footer className="mt-3 text-xs font-semibold text-slate-900">
              — {topper.name}, {topper.examTitle} ({topper.year})
            </footer>
          </blockquote>

          {/* Footer Action */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <p className="text-xs text-slate-500">
              Batch Attended:{' '}
              <span className="font-semibold text-slate-900">{topper.batchTaken}</span>
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookBatchDemo(topper.batchTaken);
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap cursor-pointer"
            >
              Book Demo for This Track
              <ArrowRight className="h-4 w-4 text-amber-400" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
