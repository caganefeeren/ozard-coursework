import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { credits as creditRules } from '../data/pricing';
import type { UniId } from '../data/courses';

/**
 * Learner progress. Stored on this device for the prototype; swap `load`/`save`
 * and the actions for API calls when there is a backend. Pages only use useProgress().
 */
export interface MissedStep { lessonId: string; step: number }

export interface Progress {
  xp: number;
  streak: number;
  /** Local date (YYYY-MM-DD) of the last finished lesson, for the streak. */
  lastActive: string | null;
  credits: number;
  ownedCourses: string[];
  completedLessons: string[];
  missed: MissedStep[];
  uni: UniId | null;
  courses: string[];
  dailyMinutes: number | null;
  /** Local date (YYYY-MM-DD) of the user's next exam. */
  examDate: string | null;
}

const initial: Progress = {
  xp: 0, streak: 0, lastActive: null, credits: 0, ownedCourses: [], completedLessons: [], missed: [],
  uni: null, courses: [], dailyMinutes: null, examDate: null,
};

const KEY = 'ozard-course-progress-v2';

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...initial, ...JSON.parse(raw) } : initial;
  } catch {
    return initial;
  }
}

function save(p: Progress) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* storage unavailable: keep working in memory */ }
}

/* ---------- Dates (always local, never UTC) ---------- */
export function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function parseLocal(s: string) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
export function daysUntil(s: string | null): number | null {
  if (!s) return null;
  const ms = parseLocal(s).getTime() - parseLocal(today()).getTime();
  return Math.round(ms / 86400000);
}
export function formatDate(s: string) {
  return parseLocal(s).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' });
}

/** Streak still counts if the last active day is today or yesterday. */
export function liveStreak(p: Progress) {
  const gap = p.lastActive ? -(daysUntil(p.lastActive) ?? 99) : 99;
  return gap <= 1 ? p.streak : 0;
}

interface Ctx {
  progress: Progress;
  streak: number;
  addXp: (n: number) => void;
  finishLesson: (id: string, missedSteps: number[]) => { streak: number; bonus: number };
  unlockCourse: (courseId: string) => void;
  saveSetup: (s: Pick<Progress, 'uni' | 'courses' | 'dailyMinutes' | 'examDate'>) => void;
  resolveCard: (m: MissedStep) => void;
  reset: () => void;
}

const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(load);
  useEffect(() => save(progress), [progress]);

  const addXp = useCallback((n: number) => setProgress((p) => ({ ...p, xp: p.xp + n })), []);

  const finishLesson = useCallback((id: string, missedSteps: number[]) => {
    // Computed from the current value so the caller gets the result back synchronously.
    const p = progress;
    const t = today();
    const gap = p.lastActive ? -(daysUntil(p.lastActive) ?? 99) : 99;
    const streak = gap === 0 ? p.streak : gap === 1 ? p.streak + 1 : 1;
    const bonus = streak !== p.streak && streak > 0 && streak % 7 === 0 ? creditRules.streakBonus : 0;
    const newMissed = missedSteps
      .map((step) => ({ lessonId: id, step }))
      .filter((m) => !p.missed.some((x) => x.lessonId === m.lessonId && x.step === m.step));
    setProgress((cur) => ({
      ...cur,
      streak,
      lastActive: t,
      credits: cur.credits + bonus,
      completedLessons: cur.completedLessons.includes(id) ? cur.completedLessons : [...cur.completedLessons, id],
      missed: [...cur.missed, ...newMissed],
    }));
    return { streak, bonus };
  }, [progress]);

  const unlockCourse = useCallback((courseId: string) => setProgress((p) =>
    p.ownedCourses.includes(courseId) || p.credits < creditRules.coursePrice
      ? p
      : { ...p, credits: p.credits - creditRules.coursePrice, ownedCourses: [...p.ownedCourses, courseId] }), []);

  const saveSetup = useCallback((s: Pick<Progress, 'uni' | 'courses' | 'dailyMinutes' | 'examDate'>) =>
    setProgress((p) => ({ ...p, ...s })), []);

  const resolveCard = useCallback((m: MissedStep) =>
    setProgress((p) => ({ ...p, missed: p.missed.filter((x) => !(x.lessonId === m.lessonId && x.step === m.step)) })), []);

  const reset = useCallback(() => setProgress(initial), []);

  const value = useMemo(() => ({ progress, streak: liveStreak(progress), addXp, finishLesson, unlockCourse, saveSetup, resolveCard, reset }),
    [progress, addXp, finishLesson, unlockCourse, saveSetup, resolveCard, reset]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
