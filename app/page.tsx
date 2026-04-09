"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { courses, lessons } from "@/lib/data";
import { useProgressStore } from "@/lib/store";
import { useEffect } from "react";
import { ProgressBar } from "@/components/ProgressBar";

export default function HomePage() {
  const { progress, hydrate } = useProgressStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const totalLessons = lessons.length;
  const completion = progress.completedLessons.length;

  return (
    <div className="space-y-6">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="card overflow-hidden p-6"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-3">
            <p className="pill inline-flex">Daily streak: 🔥 {progress.streak}</p>
            <h1 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">Learn with momentum.</h1>
            <p className="text-slate-600">
              Bite-size lessons, instant feedback, and playful progress tracking—all from local JSON data.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-900 p-5 text-white">
            <p className="text-sm text-slate-300">Current XP</p>
            <p className="text-4xl font-black text-sun">{progress.xp}</p>
            <div className="mt-4">
              <ProgressBar value={completion} max={totalLessons} label="Overall course progress" />
            </div>
          </div>
        </div>
      </motion.section>

      <section className="grid gap-4 md:grid-cols-2">
        {courses.map((course) => (
          <Link
            href={`/course/${course.id}`}
            key={course.id}
            className="card group p-5 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className={`mb-4 h-2 rounded-full bg-gradient-to-r ${course.color}`} />
            <h2 className="text-xl font-extrabold">{course.title}</h2>
            <p className="text-sm text-slate-500">{course.languagePair}</p>
            <p className="mt-2 text-sm text-slate-600">{course.description}</p>
            <p className="mt-4 text-sm font-bold text-mint">Continue path →</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
