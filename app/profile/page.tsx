"use client";

import { useEffect } from "react";
import { lessons } from "@/lib/data";
import { useProgressStore } from "@/lib/store";
import { ProgressBar } from "@/components/ProgressBar";

export default function ProfilePage() {
  const { progress, hydrate } = useProgressStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-3xl font-black">Your Learning Stats</h1>
        <p className="text-slate-600">Track your progress, momentum, and consistency at a glance.</p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <article className="card p-5">
          <p className="text-sm text-slate-500">Total XP</p>
          <p className="text-3xl font-black text-sun">{progress.xp}</p>
        </article>
        <article className="card p-5">
          <p className="text-sm text-slate-500">Streak</p>
          <p className="text-3xl font-black text-mint">🔥 {progress.streak} days</p>
        </article>
        <article className="card p-5">
          <p className="text-sm text-slate-500">Hearts</p>
          <p className="text-3xl font-black text-rose-500">❤️ {progress.hearts}</p>
        </article>
      </section>

      <section className="card p-6">
        <ProgressBar
          label="Mastery"
          value={progress.completedLessons.length}
          max={lessons.length}
        />
      </section>
    </div>
  );
}
