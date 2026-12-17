import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Factory,
  GraduationCap,
  Layers,
  Play,
  Sparkles,
  Target,
} from 'lucide-react';
import { useFocusForge } from '../../hooks/useFocusForgeStore';
import {
  BHEL_PENDING_PREP_SEED,
  BHEL_PHASES,
  BHEL_WEAK_CONCEPTS_SEED,
  GATE_PARALLEL_ROADMAP,
  TOPIC_4_1_MENTOR_GUIDE,
  TRUSTED_STUDY_RESOURCES,
} from '../../data/bhelSyllabus';
import { BhelPhaseId, BhelTopic } from '../../types';
import { CircularProgress } from '../common/CircularProgress';
import { formatMinutesHuman } from '../../utils/date';

export const BhelMechanicalView: React.FC = () => {
  const {
    bhelTopics,
    nonTechTopics,
    updateBhelTopic,
    confirmBhelTopicCompleted,
    updateNonTechTopic,
    launchStartStudyWith,
    pushToast,
  } = useFocusForge();

  const [selectedPhase, setSelectedPhase] = useState<BhelPhaseId>('phase-1');
  const [showMentorGuide, setShowMentorGuide] = useState<boolean>(true);
  const [confirmModalTopic, setConfirmModalTopic] = useState<BhelTopic | null>(null);
  const [scoreCorInput, setScoreCorInput] = useState<string>('');
  const [scoreTotInput, setScoreTotInput] = useState<string>('');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [mcqSubmitted, setMcqSubmitted] = useState<boolean>(false);

  const phaseTopics = useMemo(
    () => bhelTopics.filter((t) => t.phaseId === selectedPhase),
    [bhelTopics, selectedPhase]
  );

  const overallStats = useMemo(() => {
    const completed = bhelTopics.filter((t) => t.status === 'completed').length;
    const total = bhelTopics.length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

    let confirmedCorrect = 0;
    let confirmedTotal = 0;
    let firstCorrect = 0;
    let firstTotal = 0;
    let allCorrect = 0;
    let allTotal = 0;

    for (const t of bhelTopics) {
      if (t.scoreCorrect !== undefined && t.scoreTotal !== undefined && t.scoreTotal > 0) {
        confirmedCorrect += t.scoreCorrect;
        confirmedTotal += t.scoreTotal;
      }
      const fCor = t.firstAttemptCorrect ?? t.scoreCorrect;
      const fTot = t.firstAttemptTotal ?? t.scoreTotal;
      if (fCor !== undefined && fTot !== undefined && fTot > 0) {
        firstCorrect += fCor;
        firstTotal += fTot;
        allCorrect += fCor;
        allTotal += fTot;
      }
      if (t.extraAttemptsCorrect !== undefined && t.extraAttemptsTotal !== undefined && t.extraAttemptsTotal > 0) {
        allCorrect += t.extraAttemptsCorrect;
        allTotal += t.extraAttemptsTotal;
      }
    }

    const accuracy =
      confirmedTotal > 0 ? Number(((confirmedCorrect / confirmedTotal) * 100).toFixed(2)) : 0;
    const firstAccuracy =
      firstTotal > 0 ? Number(((firstCorrect / firstTotal) * 100).toFixed(2)) : 0;
    const allAccuracy =
      allTotal > 0 ? Number(((allCorrect / allTotal) * 100).toFixed(2)) : 0;

    return {
      completed,
      total,
      pct,
      confirmedCorrect,
      confirmedTotal,
      accuracy,
      firstCorrect,
      firstTotal,
      firstAccuracy,
      allCorrect,
      allTotal,
      allAccuracy,
    };
  }, [bhelTopics]);

  const activePhaseMeta = BHEL_PHASES.find((p) => p.id === selectedPhase) ?? BHEL_PHASES[0];

  const handleConfirmComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmModalTopic) return;
    const cor = scoreCorInput.trim() ? Number(scoreCorInput) : undefined;
    const tot = scoreTotInput.trim() ? Number(scoreTotInput) : undefined;
    await confirmBhelTopicCompleted(confirmModalTopic.id, cor, tot);
    setConfirmModalTopic(null);
    setScoreCorInput('');
    setScoreTotInput('');
  };

  const mcqScore = useMemo(() => {
    let cor = 0;
    for (const q of TOPIC_4_1_MENTOR_GUIDE.mcqs) {
      if (mcqAnswers[q.id] === q.correctIndex) cor += 1;
    }
    return cor;
  }, [mcqAnswers]);

  return (
    <div className="space-y-6">
      {/* Top Priority Banner + Confirmed Dec 17 Progress */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-white via-slate-50 to-amber-50/40 dark:from-navy-900 dark:via-navy-850 dark:to-navy-800/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30">
                Priority #1 · BHEL Engineer Trainee (Mechanical)
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-600 dark:text-blue-300">
                Parallel: GATE 2027 RA
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Factory className="w-5 h-5 text-amber-500 shrink-0" />
              BHEL ET Mechanical – 5-Phase Master Plan
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Current Focus: <strong className="text-emerald-600 dark:text-emerald-400">Topic 4.1 – Stress and its types</strong> · Common BHEL &amp; GATE topics are linked to avoid duplication.
            </p>
            <p className="text-[11px] text-amber-600 dark:text-amber-300 font-medium">
              Note: BHEL ET Mechanical degree eligibility clarification (B.E. Robotics &amp; AI + Diploma Mech) is pending official verification.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <div className="text-right space-y-0.5">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Latest Practice Score (Original MCQs)
              </p>
              <p className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {overallStats.confirmedCorrect}/{overallStats.confirmedTotal} ({overallStats.accuracy}%)
              </p>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
                1st-Attempt: <strong>{overallStats.firstCorrect}/{overallStats.firstTotal} ({overallStats.firstAccuracy}%)</strong> · All Attempts: <strong>{overallStats.allCorrect}/{overallStats.allTotal} ({overallStats.allAccuracy}%)</strong>
              </p>
              <p className="text-[11px] text-slate-500">
                {overallStats.completed}/{overallStats.total} topics confirmed (target ≥ 90%)
              </p>
            </div>
            <CircularProgress
              percent={overallStats.pct}
              size={64}
              strokeWidth={6}
              progressColor="stroke-amber-500"
              label={`${overallStats.pct}%`}
            />
          </div>
        </div>

        {/* Weak Concepts & Pending Prep Strip */}
        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25">
            <p className="font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              Weak Concepts Requiring Revision
            </p>
            <ul className="mt-1.5 space-y-1 text-slate-700 dark:text-slate-200 list-disc pl-4">
              {BHEL_WEAK_CONCEPTS_SEED.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
          <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/25">
            <p className="font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5" />
              Pending Parallel Preparation
            </p>
            <ul className="mt-1.5 space-y-1 text-slate-700 dark:text-slate-200 list-disc pl-4">
              {BHEL_PENDING_PREP_SEED.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
        {/* GATE 2027 RA Parallel Schedule Strip */}
        <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800">
          <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
            GATE 2027 RA Parallel Schedule (7:30–8:00 AM Mon–Sat · 10:00–11:00 AM Sun)
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {GATE_PARALLEL_ROADMAP.map((item) => (
              <div
                key={item.dates}
                className="shrink-0 px-3 py-2 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-xs"
              >
                <p className="text-[10px] font-mono font-bold text-blue-500">{item.dates}</p>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{item.topic}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive 15-Point Mentor Study Guide for Current Topic 4.1 */}
      <div className="rounded-2xl border border-emerald-500/35 bg-white dark:bg-navy-900 overflow-hidden shadow-sm">
        <div
          onClick={() => setShowMentorGuide((v) => !v)}
          className="p-4 sm:p-5 bg-emerald-500/10 border-b border-emerald-500/20 flex flex-wrap items-center justify-between gap-3 cursor-pointer"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Sparkles className="w-3.5 h-3.5" />
              Next Topic · 15-Point Mentor Lesson
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
              {TOPIC_4_1_MENTOR_GUIDE.header}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {TOPIC_4_1_MENTOR_GUIDE.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                launchStartStudyWith({
                  category: 'BHEL Mechanical',
                  subjectId: 'bhel-phase-1',
                  topicId: 'bhel-4-1-stress-types',
                  objective: 'Master Topic 4.1: Stress and its types + 3 numericals',
                });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Start Timed Study (45m)
            </button>
            <button
              type="button"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white"
              aria-label="Toggle mentor guide"
            >
              {showMentorGuide ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {showMentorGuide && (
          <div className="p-5 sm:p-6 space-y-5 text-xs sm:text-sm">
            {/* 1 & 2. Definition & Fundamental Concept */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-500">
                  1. Basic Definition
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  {TOPIC_4_1_MENTOR_GUIDE.basicDefinition}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                  2. Fundamental Concept
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  {TOPIC_4_1_MENTOR_GUIDE.fundamentalConcept}
                </p>
              </div>
            </div>

            {/* 3 & 4. Detailed Explanation + Visual SVG Diagram */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-7 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-500">
                  3. Detailed Types of Stress
                </p>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                  {TOPIC_4_1_MENTOR_GUIDE.detailedExplanation.map((line) => (
                    <li key={line} className="p-2.5 rounded-lg bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 p-4 rounded-xl bg-navy-950 border border-slate-800 text-slate-200">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-2">
                  4. Visual Diagram: Normal vs Shear vs Bearing
                </p>
                <svg viewBox="0 0 360 150" className="w-full h-auto">
                  {/* Normal Stress */}
                  <rect x="25" y="45" width="75" height="36" rx="4" fill="#1E293B" stroke="#3B82F6" strokeWidth="2" />
                  <line x1="6" y1="63" x2="24" y2="63" stroke="#60A5FA" strokeWidth="2.5" />
                  <polygon points="6,63 13,59 13,67" fill="#60A5FA" />
                  <line x1="101" y1="63" x2="119" y2="63" stroke="#60A5FA" strokeWidth="2.5" />
                  <polygon points="119,63 112,59 112,67" fill="#60A5FA" />
                  <text x="62" y="102" textAnchor="middle" fill="#93C5FD" fontSize="10" fontWeight="bold">Normal σ = P/A</text>

                  {/* Shear Stress */}
                  <rect x="145" y="45" width="75" height="36" rx="4" fill="#1E293B" stroke="#10B981" strokeWidth="2" />
                  <line x1="145" y1="36" x2="215" y2="36" stroke="#34D399" strokeWidth="2.5" />
                  <polygon points="219,36 211,32 211,40" fill="#34D399" />
                  <line x1="150" y1="90" x2="220" y2="90" stroke="#34D399" strokeWidth="2.5" />
                  <polygon points="146,90 154,86 154,94" fill="#34D399" />
                  <text x="182" y="112" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="bold">Shear τ = V/A</text>

                  {/* Bearing Stress */}
                  <rect x="255" y="40" width="80" height="46" rx="4" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
                  <circle cx="295" cy="63" r="13" fill="#0F172A" stroke="#FBBF24" strokeWidth="2" />
                  <line x1="295" y1="63" x2="328" y2="63" stroke="#FBBF24" strokeWidth="2.5" />
                  <polygon points="332,63 324,59 324,67" fill="#FBBF24" />
                  <text x="295" y="105" textAnchor="middle" fill="#FCD34D" fontSize="10" fontWeight="bold">Bearing σb = P/(d·t)</text>
                </svg>
              </div>
            </div>

            {/* 5, 6, 7: AGV/Robot Examples + Formulas + Units */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                  5. AGV &amp; Robotics Examples
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {TOPIC_4_1_MENTOR_GUIDE.agvRoboticsExamples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-500">
                  6. Important Formulas
                </p>
                <div className="space-y-1 font-mono text-[11px] text-slate-700 dark:text-slate-200">
                  {TOPIC_4_1_MENTOR_GUIDE.formulas.map((f) => (
                    <p key={f}>{f}</p>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-500">
                  7. Units &amp; Conversions
                </p>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {TOPIC_4_1_MENTOR_GUIDE.unitsAndConversions.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 8 & 9: Basic + Degree-level Solved Numericals */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/20 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  8. Basic Solved Numerical
                </p>
                <p className="text-xs font-semibold">{TOPIC_4_1_MENTOR_GUIDE.basicSolvedNumerical.problem}</p>
                <ul className="text-xs font-mono space-y-1 text-slate-600 dark:text-slate-300">
                  {TOPIC_4_1_MENTOR_GUIDE.basicSolvedNumerical.solution.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/20 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                  9. Degree-Level Solved Numerical
                </p>
                <p className="text-xs font-semibold">{TOPIC_4_1_MENTOR_GUIDE.degreeSolvedNumerical.problem}</p>
                <ul className="text-xs font-mono space-y-1 text-slate-600 dark:text-slate-300">
                  {TOPIC_4_1_MENTOR_GUIDE.degreeSolvedNumerical.solution.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 10 & 13: Shortcuts + Common Mistakes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                  10. Competitive Exam Shortcuts
                </p>
                <ul className="text-xs space-y-1 list-disc pl-4 text-slate-600 dark:text-slate-300">
                  {TOPIC_4_1_MENTOR_GUIDE.examShortcuts.map((sc) => (
                    <li key={sc}>{sc}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-rose-500">
                  13. Common Mistakes to Avoid
                </p>
                <ul className="text-xs space-y-1 list-disc pl-4 text-slate-600 dark:text-slate-300">
                  {TOPIC_4_1_MENTOR_GUIDE.commonMistakes.map((cm) => (
                    <li key={cm}>{cm}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 11, 12, 14: Understanding Assessment (Original Practice MCQs) */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-500">
                    12 &amp; 14. Understanding Assessment (Original Practice MCQs)
                  </p>
                  <p className="text-[11px] text-slate-500">{TOPIC_4_1_MENTOR_GUIDE.pyqNote}</p>
                </div>
                {mcqSubmitted && (
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500 text-xs font-bold">
                    Score: {mcqScore}/{TOPIC_4_1_MENTOR_GUIDE.mcqs.length}
                  </span>
                )}
              </div>

              <div className="space-y-3">
                {TOPIC_4_1_MENTOR_GUIDE.mcqs.map((q, idx) => (
                  <div key={q.id} className="p-3 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 space-y-2">
                    <p className="text-xs font-bold">
                      Q{idx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {q.options.map((opt, oi) => {
                        const selected = mcqAnswers[q.id] === oi;
                        const isRight = mcqSubmitted && oi === q.correctIndex;
                        const isWrong = mcqSubmitted && selected && oi !== q.correctIndex;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setMcqAnswers((p) => ({ ...p, [q.id]: oi }))}
                            className={`text-left px-3 py-2 rounded-lg border text-xs transition ${
                              isRight
                                ? 'border-emerald-500 bg-emerald-500/15 font-bold'
                                : isWrong
                                  ? 'border-rose-500 bg-rose-500/15'
                                  : selected
                                    ? 'border-blue-500 bg-blue-500/10 font-semibold'
                                    : 'border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            {String.fromCharCode(65 + oi)}. {opt}
                          </button>
                        );
                      })}
                    </div>
                    {mcqSubmitted && (
                      <p className="text-[11px] text-emerald-600 dark:text-emerald-400">
                        Explanation: {q.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setMcqSubmitted(true)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold"
                >
                  Check Understanding
                </button>
                {mcqSubmitted && (
                  <button
                    type="button"
                    onClick={() => {
                      const t41 = bhelTopics.find((t) => t.id === 'bhel-4-1-stress-types');
                      if (t41) {
                        setConfirmModalTopic(t41);
                        setScoreCorInput(String(mcqScore));
                        setScoreTotInput(String(TOPIC_4_1_MENTOR_GUIDE.mcqs.length));
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                  >
                    Confirm Topic 4.1 Complete ({mcqScore}/{TOPIC_4_1_MENTOR_GUIDE.mcqs.length})
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 5-Phase BHEL Roadmap Tabs */}
      <div className="space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {BHEL_PHASES.map((ph) => {
            const active = ph.id === selectedPhase;
            const phItems = bhelTopics.filter((t) => t.phaseId === ph.id);
            const phDone = phItems.filter((t) => t.status === 'completed').length;
            return (
              <button
                key={ph.id}
                type="button"
                onClick={() => setSelectedPhase(ph.id)}
                className={`shrink-0 px-3.5 py-2.5 rounded-xl border text-left transition ${
                  active
                    ? 'border-blue-500 bg-blue-600 text-white shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 text-slate-700 dark:text-slate-200'
                }`}
              >
                <div className="text-xs font-bold whitespace-nowrap">{ph.title}</div>
                <div className={`text-[10px] mt-0.5 ${active ? 'text-blue-100' : 'text-slate-500'}`}>
                  {ph.dateRange} · {phDone}/{phItems.length}
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-500" />
                {activePhaseMeta.title} ({activePhaseMeta.dateRange})
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {activePhaseMeta.focusSummary}
              </p>
            </div>
            <span className="text-[11px] font-medium text-slate-500">
              Dates are adjustable targets · Topics require your confirmation to mark Complete
            </span>
          </div>

          <div className="space-y-2.5">
            {phaseTopics.map((topic) => (
              <div
                key={topic.id}
                className={`p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                  topic.isWeakConcept
                    ? 'border-amber-500/40 bg-amber-500/5'
                    : topic.status === 'completed'
                      ? 'border-emerald-500/30 bg-emerald-500/5'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-navy-850'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                      Topic {topic.topicNumber}
                    </span>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                      {topic.title}
                    </h5>
                    {topic.overlapsGateSection && (
                      <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-600 dark:text-blue-300 text-[10px] font-bold">
                        GATE Overlap: {topic.overlapsGateSection}
                      </span>
                    )}
                    {topic.scoreNote && (
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          topic.status === 'completed'
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                            : 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                        }`}
                      >
                        {topic.scoreNote}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    {topic.subjectArea} · Logged: {formatMinutesHuman(topic.studyMinutes)}
                    {topic.formulaNotes ? ` · ${topic.formulaNotes}` : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      launchStartStudyWith({
                        category: 'BHEL Mechanical',
                        subjectId: `bhel-${topic.phaseId}`,
                        topicId: topic.id,
                        objective: `Study Topic ${topic.topicNumber}: ${topic.title}`,
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    Study
                  </button>

                  {topic.status !== 'completed' ? (
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmModalTopic(topic);
                        setScoreCorInput(
                          topic.scoreCorrect !== undefined ? String(topic.scoreCorrect) : ''
                        );
                        setScoreTotInput(
                          topic.scoreTotal !== undefined ? String(topic.scoreTotal) : ''
                        );
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Confirm Complete
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        updateBhelTopic(topic.id, {
                          status: 'needs-review',
                          confirmedByUser: false,
                        })
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-navy-800 text-xs font-semibold"
                    >
                      Re-open
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Non-Technical Preparation Tracker (Reasoning, English, GK) + Trusted Resources */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-5 space-y-3">
          <h4 className="text-sm font-bold flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-blue-500" />
            BHEL Non-Technical Tracker (10:00–10:15 PM Daily)
          </h4>
          <div className="space-y-2.5">
            {nonTechTopics.map((nt) => (
              <div
                key={nt.id}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500">
                    {nt.area}
                  </span>
                  <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                    {nt.title}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {nt.notes} · Logged: {formatMinutesHuman(nt.studyMinutes)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      launchStartStudyWith({
                        category: 'Non-Tech',
                        subjectId: nt.id,
                        topicId: nt.id,
                        objective: `15m practice: ${nt.area}`,
                      })
                    }
                    className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold"
                  >
                    15m Practice
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextStatus = nt.status === 'completed' ? 'in-progress' : 'completed';
                      updateNonTechTopic(nt.id, { status: nextStatus });
                      pushToast('Non-Tech Updated', `${nt.area} marked ${nextStatus}.`, 'info');
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-200 dark:bg-navy-800 text-xs font-semibold"
                  >
                    {nt.status === 'completed' ? 'Done' : 'Mark Done'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-5 space-y-3">
          <h4 className="text-sm font-bold flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-500" />
            Verified Free &amp; Standard Study Resources
          </h4>
          <div className="space-y-2.5">
            {TRUSTED_STUDY_RESOURCES.map((res) => (
              <div
                key={res.name}
                className="p-3 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-slate-800 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold">{res.name}</p>
                  {res.url && (
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-500 hover:underline inline-flex items-center gap-1 shrink-0"
                    >
                      Open <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">{res.note ?? res.type}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Explicit User Confirmation Modal (Never auto-complete without user confirmation) */}
      {confirmModalTopic && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
          <form
            onSubmit={handleConfirmComplete}
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-900 p-5 shadow-2xl space-y-4"
          >
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
              Confirm Topic Completion
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Confirming <strong>Topic {confirmModalTopic.topicNumber} – {confirmModalTopic.title}</strong> will mark it Completed and schedule Day 1 / 3 / 7 / 14 / 30 spaced repetition.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold mb-1">Practice Correct (optional)</label>
                <input
                  type="number"
                  min={0}
                  value={scoreCorInput}
                  onChange={(e) => setScoreCorInput(e.target.value)}
                  placeholder="e.g., 5"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-850 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold mb-1">Total Questions (optional)</label>
                <input
                  type="number"
                  min={1}
                  value={scoreTotInput}
                  onChange={(e) => setScoreTotInput(e.target.value)}
                  placeholder="e.g., 5"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-850 px-3 py-2 text-xs font-mono"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmModalTopic(null)}
                className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-navy-800 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
              >
                Confirm Completed
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
