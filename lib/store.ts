"use client";

import { create } from "zustand";
import { initialProgress } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { UserProgress } from "@/lib/types";

const STORAGE_KEY = "lingo-path-progress";

const loadProgress = (): UserProgress => {
  if (typeof window === "undefined") return initialProgress;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as UserProgress) : initialProgress;
};

const persistProgress = (progress: UserProgress) => {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }
};

interface ProgressState {
  progress: UserProgress;
  hydrate: () => void;
  completeLesson: (lessonId: string, xpReward: number) => void;
}

export const useProgressStore = create<ProgressState>((set) => ({
  progress: initialProgress,
  hydrate: () => set({ progress: loadProgress() }),
  completeLesson: (lessonId, xpReward) =>
    set((state) => {
      if (state.progress.completedLessons.includes(lessonId)) return state;

      const today = formatDate(new Date());
      const streak = state.progress.lastActiveDate === today ? state.progress.streak : state.progress.streak + 1;

      const nextProgress: UserProgress = {
        ...state.progress,
        xp: state.progress.xp + xpReward,
        streak,
        completedLessons: [...state.progress.completedLessons, lessonId],
        lastActiveDate: today
      };

      persistProgress(nextProgress);
      return { progress: nextProgress };
    })
}));
