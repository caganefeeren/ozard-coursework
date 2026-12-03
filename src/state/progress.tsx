import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { credits as creditRules } from '../data/pricing';

/**
 * Learner progress. Stored on the device for this prototype; swap `load`/`save`
 * for API calls when there is a backend. Every page reads it through useProgress().
 */
export interface Progress {
  xp: number;
  streak: number;
  credits: number;
  ownedCourses: string[];
  completedLessons: string[];
  flashcards: number;
}

const initial: Progress = {
  xp: 1240,
  streak: 5,
  credits: 14,
  ownedCourses: ['koc-math106'],
  completedLessons: [],
  flashcards: 0,
};

const KEY = 'ozard-course-progress-v1';

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...initial, ...JSON.parse(raw) } : initial;
  } catch {
    return initial;
  }
}

function save(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage can be unavailable (private mode, some webviews): keep working in memory */
  }
}

interface Ctx {
  progress: Progress;
  addXp: (n: number) => void;
  completeLesson: (id: string, misses: number) => void;
  unlockCourse: (courseId: string) => boolean;
  reset: () => void;
}

const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(load);
  useEffect(() => save(progress), [progress]);

  const addXp = useCallback((n: number) => setProgress((p) => ({ ...p, xp: p.xp + n })), []);

  const completeLesson = useCallback((id: string, misses: number) =>
    setProgress((p) => ({
      ...p,
      completedLessons: p.completedLessons.includes(id) ? p.completedLessons : [...p.completedLessons, id],
      flashcards: p.flashcards + misses,
    })), []);

  const unlockCourse = useCallback((courseId: string) => {
    let ok = false;
    setProgress((p) => {
      if (p.ownedCourses.includes(courseId) || p.credits < creditRules.coursePrice) return p;
      ok = true;
      return { ...p, credits: p.credits - creditRules.coursePrice, ownedCourses: [...p.ownedCourses, courseId] };
    });
    return ok;
  }, []);

  const reset = useCallback(() => setProgress(initial), []);

  const value = useMemo(() => ({ progress, addXp, completeLesson, unlockCourse, reset }), [progress, addXp, completeLesson, unlockCourse, reset]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
