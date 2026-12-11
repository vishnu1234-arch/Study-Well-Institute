import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardList,
  Lock,
  LockOpen,
  MessageCircle,
  RotateCcw,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, STUDY_MATERIALS } from '../data/instituteData';
import { StudentLead, StudyMaterialItem } from '../types';

interface StudyMaterialViewProps {
  lead: StudentLead | null;
  unlockedIds: string[];
  checkedSyllabusIds: string[];
  onUnlockMaterial: (materialId: string, leadInfo: StudentLead) => void;
  onToggleSyllabusUnit: (unitId: string) => void;
}

const CLASS_FILTERS = ['All', 'Class 10', 'Class 12', 'Entrance Prep'] as const;

export function StudyMaterialView({
  lead,
  unlockedIds,
  checkedSyllabusIds,
  onUnlockMaterial,
  onToggleSyllabusUnit,
}: StudyMaterialViewProps) {
  const [classFilter, setClassFilter] = useState<(typeof CLASS_FILTERS)[number]>('All');
  const [activeMaterialId, setActiveMaterialId] = useState<string | null>(null);
  const [workspaceTab, setWorkspaceTab] = useState<'questions' | 'syllabus'>('questions');
  const [answersByQuestion, setAnswersByQuestion] = useState<Record<string, number>>({});

  // Lead Gate Modal State
  const [gateMaterial, setGateMaterial] = useState<StudyMaterialItem | null>(null);
  const [formName, setFormName] = useState(lead?.name ?? '');
  const [formClass, setFormClass] = useState(lead?.classLevel ?? 'Class 10 (CBSE / ICSE)');
  const [formPhone, setFormPhone] = useState(lead?.phone ?? '');
  const [formError, setFormError] = useState('');

  const filteredMaterials = useMemo(() => {
    if (classFilter === 'All') return STUDY_MATERIALS;
    return STUDY_MATERIALS.filter((item) => item.classLevel === classFilter);
  }, [classFilter]);

  const activeMaterial = useMemo(
    () => STUDY_MATERIALS.find((m) => m.id === activeMaterialId) ?? null,
    [activeMaterialId],
  );

  const handleCardAction = (item: StudyMaterialItem) => {
    if (unlockedIds.includes(item.id)) {
      setActiveMaterialId(item.id);
      setWorkspaceTab('questions');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setGateMaterial(item);
    setFormName(lead?.name ?? '');
    setFormClass(
      lead?.classLevel ||
        (item.classLevel === 'Class 10'
          ? 'Class 10 (CBSE / ICSE)'
          : item.classLevel === 'Class 12'
            ? 'Class 12 (PCM / PCB)'
            : 'CUET / JEE / NEET Target'),
    );
    setFormPhone(lead?.phone ?? '');
    setFormError('');
  };

  const handleGateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gateMaterial) return;

    const cleanName = formName.trim();
    const digitsOnly = formPhone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setFormError('Please enter the student name (at least 2 characters).');
      return;
    }
    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    onUnlockMaterial(gateMaterial.id, {
      name: cleanName,
      classLevel: formClass,
      phone: digitsOnly.slice(-10),
      course: gateMaterial.subject,
    });

    const unlockedTargetId = gateMaterial.id;
    setGateMaterial(null);
    setActiveMaterialId(unlockedTargetId);
    setWorkspaceTab('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Interactive Quiz Metrics for Active Material
  const quizStats = useMemo(() => {
    if (!activeMaterial) return { answered: 0, correct: 0, total: 0 };
    let answered = 0;
    let correct = 0;
    for (const q of activeMaterial.questions) {
      if (answersByQuestion[q.id] !== undefined) {
        answered += 1;
        if (answersByQuestion[q.id] === q.correctIndex) {
          correct += 1;
        }
      }
    }
    return { answered, correct, total: activeMaterial.questions.length };
  }, [activeMaterial, answersByQuestion]);

  const syllabusStats = useMemo(() => {
    if (!activeMaterial) return { completed: 0, total: 0, percent: 0 };
    const total = activeMaterial.syllabus.length;
    const completed = activeMaterial.syllabus.filter((u) =>
      checkedSyllabusIds.includes(u.id),
    ).length;
    return {
      completed,
      total,
      percent: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }, [activeMaterial, checkedSyllabusIds]);

  const handleResetQuiz = () => {
    if (!activeMaterial) return;
    setAnswersByQuestion((prev) => {
      const next = { ...prev };
      for (const q of activeMaterial.questions) {
        delete next[q.id];
      }
      return next;
    });
  };

  // Unlocked Interactive Sample Test & Syllabus View
  if (activeMaterial) {
    const whatsappPdfHref = buildWhatsAppUrl({
      studentName: lead?.name,
      classLevel: lead?.classLevel ?? activeMaterial.classLevel,
      course: `${activeMaterial.subject} (${activeMaterial.classLevel})`,
      phone: lead?.phone,
      intent: `I just attempted the Free Sample Paper for ${activeMaterial.subject} (${activeMaterial.classLevel}) and would like the full solved PDF & doubt class schedule.`,
    });

    return (
      <div className="bg-slate-50 pb-16">
        <section className="border-b border-slate-200 bg-slate-900 text-white">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setActiveMaterialId(null)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-amber-400 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to All Sample Papers
            </button>

            <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold text-amber-400">
                  Unlocked for {lead?.name || 'Student'} · {activeMaterial.classLevel} ·{' '}
                  {activeMaterial.boardTag}
                </p>
                <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-white">
                  {activeMaterial.subject} — Sample Paper &amp; Syllabus
                </h1>
                <p className="mt-2 text-sm text-slate-300">
                  {activeMaterial.duration} · {activeMaterial.totalMarks}
                </p>
              </div>

              <a
                href={whatsappPdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-900 transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Request Full PDF on WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
          {/* Interactive Tab Switcher + Live Metrics */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="Study material workspace sections"
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-200/80 p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={workspaceTab === 'questions'}
                onClick={() => setWorkspaceTab('questions')}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  workspaceTab === 'questions'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-white/70 hover:text-slate-900'
                }`}
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Sample Questions ({activeMaterial.questions.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={workspaceTab === 'syllabus'}
                onClick={() => setWorkspaceTab('syllabus')}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  workspaceTab === 'syllabus'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-white/70 hover:text-slate-900'
                }`}
              >
                <ClipboardList className="h-4 w-4" aria-hidden="true" />
                Syllabus Checklist ({syllabusStats.percent}%)
              </button>
            </div>

            {workspaceTab === 'questions' ? (
              <div className="flex items-center gap-4 text-sm">
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  Score: {quizStats.correct} / {quizStats.total}
                  <span className="ml-2 text-xs font-normal text-slate-500">
                    ({quizStats.answered} answered)
                  </span>
                </span>
                {quizStats.answered > 0 && (
                  <button
                    type="button"
                    onClick={handleResetQuiz}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition-colors hover:text-slate-900 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>
            ) : (
              <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {syllabusStats.completed} / {syllabusStats.total} Units Revised (
                {syllabusStats.percent}%)
              </p>
            )}
          </div>

          {/* Tab 1: Interactive Sample Question Preview */}
          {workspaceTab === 'questions' && (
            <div className="mt-8 space-y-6">
              {activeMaterial.questions.map((question, qIndex) => {
                const chosen = answersByQuestion[question.id];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === question.correctIndex;

                return (
                  <article
                    key={question.id}
                    className="rounded-xl border border-slate-200 bg-white p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-amber-700 tabular-nums">
                        Question {String(qIndex + 1).padStart(2, '0')} · {question.chapter}
                      </span>
                      {isAnswered && (
                        <span
                          className={`font-semibold ${
                            isCorrect ? 'text-emerald-700' : 'text-rose-700'
                          }`}
                        >
                          {isCorrect ? 'Correct Answer' : 'Incorrect — Check Solution'}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900">
                      {question.prompt}
                    </h2>

                    <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {question.options.map((option, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isRightOption = optIdx === question.correctIndex;

                        let buttonClass =
                          'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-400 hover:bg-white';

                        if (isAnswered) {
                          if (isRightOption) {
                            buttonClass =
                              'border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold';
                          } else if (isSelected && !isRightOption) {
                            buttonClass =
                              'border-rose-600 bg-rose-50 text-rose-950 font-semibold';
                          } else {
                            buttonClass = 'border-slate-200 bg-white text-slate-500';
                          }
                        }

                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              setAnswersByQuestion((prev) => ({
                                ...prev,
                                [question.id]: optIdx,
                              }))
                            }
                            className={`flex min-h-[46px] items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${buttonClass}`}
                          >
                            <span>
                              <span className="mr-2 font-mono text-xs font-semibold uppercase text-slate-500">
                                {String.fromCharCode(65 + optIdx)}.
                              </span>
                              {option}
                            </span>
                            {isAnswered && isRightOption && (
                              <CheckCircle2
                                className="h-4 w-4 shrink-0 text-emerald-700"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                        <p className="text-xs font-bold text-slate-900">
                          Faculty Step-by-Step Solution
                        </p>
                        <p className="mt-1 leading-relaxed">{question.explanation}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* Tab 2: Interactive Syllabus & Weightage Checklist */}
          {workspaceTab === 'syllabus' && (
            <div className="mt-8 space-y-5">
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      Chapter-Wise Syllabus Readiness Tracker
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Tick off units you have thoroughly revised. Progress saves
                      automatically on this device.
                    </p>
                  </div>
                  <span className="font-mono text-xl font-semibold text-amber-700 tabular-nums">
                    {syllabusStats.percent}% Complete
                  </span>
                </div>

                <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-amber-500 transition-all duration-300"
                    style={{ width: `${syllabusStats.percent}%` }}
                  />
                </div>
              </div>

              <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
                {activeMaterial.syllabus.map((unit) => {
                  const isChecked = checkedSyllabusIds.includes(unit.id);
                  return (
                    <label
                      key={unit.id}
                      className="flex cursor-pointer items-start justify-between gap-4 p-5 transition-colors hover:bg-slate-50"
                    >
                      <div className="flex items-start gap-3.5">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => onToggleSyllabusUnit(unit.id)}
                          className="mt-1 h-5 w-5 rounded border-slate-300 accent-slate-900 cursor-pointer"
                        />
                        <div>
                          <p
                            className={`font-display text-base font-bold ${
                              isChecked
                                ? 'text-slate-400 line-through'
                                : 'text-slate-900'
                            }`}
                          >
                            {unit.unit}
                          </p>
                          <p className="mt-1 text-sm text-slate-600">{unit.topics}</p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-semibold text-amber-700 tabular-nums">
                        {unit.weightage}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="bg-slate-50">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-sm font-semibold text-amber-400">
            Free Sample Papers &amp; Chapter Weightage Portal
          </p>
          <div className="mt-2 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Free Study Material &amp; Practice Tests
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
                Select any subject below and complete the 10-second student check to
                immediately open interactive sample questions with step-by-step solutions
                and a live syllabus checklist on screen.
              </p>
            </div>
            {lead && (
              <div className="rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-3 text-xs text-slate-300">
                Signed in as{' '}
                <span className="font-semibold text-white">{lead.name}</span> ·{' '}
                <span className="font-mono text-amber-400 tabular-nums">
                  {unlockedIds.length}/{STUDY_MATERIALS.length} Unlocked
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filter & Subject Portal Cards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filter study material by class level"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-200/80 p-1.5"
          >
            {CLASS_FILTERS.map((filter) => {
              const active = classFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setClassFilter(filter)}
                  className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-sm ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-white/70 hover:text-slate-900'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-500">
            Interactive answers + chapter weightage checklists included free
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMaterials.map((item) => {
            const isUnlocked = unlockedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-slate-400 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-amber-700">
                      {item.classLevel} · {item.boardTag}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        isUnlocked ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {isUnlocked ? (
                        <>
                          <LockOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          Unlocked
                        </>
                      ) : (
                        <>
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          Free Access
                        </>
                      )}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-display text-xl font-bold text-slate-900">
                    {item.subject}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3 border-y border-slate-100 py-3.5 text-xs">
                    <div>
                      <p className="text-slate-500">Interactive Set</p>
                      <p className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                        {item.questions.length} Solved Qs
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Syllabus Tracker</p>
                      <p className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                        {item.syllabus.length} Units · {item.totalMarks}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => handleCardAction(item)}
                    className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                      isUnlocked
                        ? 'bg-slate-900 text-white hover:bg-slate-800'
                        : 'bg-amber-500 text-slate-900 hover:bg-amber-400'
                    }`}
                  >
                    {isUnlocked ? (
                      <>
                        <Check className="h-4 w-4 text-amber-400" aria-hidden="true" />
                        Open Sample Test &amp; Syllabus
                      </>
                    ) : (
                      <>
                        <LockOpen className="h-4 w-4" aria-hidden="true" />
                        Unlock Free Sample Test
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quick Lead Form Modal to Unlock Sample Test */}
      {gateMaterial && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="unlock-modal-title"
          onClick={() => setGateMaterial(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-900 px-6 py-5 text-white rounded-t-xl">
              <div>
                <p className="text-xs font-semibold text-amber-400">
                  Instant On-Screen Access · {gateMaterial.classLevel}
                </p>
                <h2
                  id="unlock-modal-title"
                  className="mt-1 font-display text-xl font-bold text-white"
                >
                  Unlock {gateMaterial.subject}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setGateMaterial(null)}
                aria-label="Close unlock form"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleGateSubmit} className="space-y-4 p-6" noValidate>
              <p className="text-xs leading-relaxed text-slate-600">
                Enter your details once to unlock interactive questions, faculty
                solutions, and the chapter weightage checklist immediately.
              </p>

              <div>
                <label
                  htmlFor="unlock-student-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Student Name <span className="text-rose-600">*</span>
                </label>
                <input
                  id="unlock-student-name"
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => {
                    setFormName(e.target.value);
                    setFormError('');
                  }}
                  placeholder="Enter full name"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="unlock-student-class"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Class / Target Exam <span className="text-rose-600">*</span>
                </label>
                <select
                  id="unlock-student-class"
                  value={formClass}
                  onChange={(e) => setFormClass(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
                >
                  <option value="Class 6–8 Foundation">Class 6–8 Foundation</option>
                  <option value="Class 9 (CBSE / ICSE)">Class 9 (CBSE / ICSE)</option>
                  <option value="Class 10 (CBSE / ICSE)">Class 10 (CBSE / ICSE)</option>
                  <option value="Class 11 (PCM / PCB)">Class 11 (PCM / PCB)</option>
                  <option value="Class 12 (PCM / PCB)">Class 12 (PCM / PCB)</option>
                  <option value="CUET / JEE / NEET Target">CUET / JEE / NEET Target</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="unlock-student-phone"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Phone / WhatsApp Number <span className="text-rose-600">*</span>
                </label>
                <input
                  id="unlock-student-phone"
                  type="tel"
                  inputMode="numeric"
                  required
                  value={formPhone}
                  onChange={(e) => {
                    setFormPhone(e.target.value);
                    setFormError('');
                  }}
                  placeholder="10-digit mobile number"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-semibold text-rose-700">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-amber-400 cursor-pointer"
              >
                <LockOpen className="h-4 w-4" aria-hidden="true" />
                Unlock Sample Paper Immediately
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
