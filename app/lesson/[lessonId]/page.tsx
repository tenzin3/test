"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ExerciseRenderer } from "@/components/ExerciseRenderer";
import { ProgressBar } from "@/components/ProgressBar";
import { getExercisesForLesson, getLesson } from "@/lib/data";
import { useProgressStore } from "@/lib/store";

export default function LessonPage() {
  const params = useParams<{ lessonId: string }>();
  const lesson = getLesson(params.lessonId);
  const exercises = useMemo(() => getExercisesForLesson(params.lessonId), [params.lessonId]);
  const { completeLesson } = useProgressStore();

  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<"idle" | "correct" | "incorrect">("idle");
  const [selected, setSelected] = useState<string[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setIndex(0);
    setFeedback("idle");
    setSelected([]);
    setCorrectCount(0);
    setFinished(false);
  }, [params.lessonId]);

  if (!lesson) return <p>Lesson not found.</p>;

  const active = exercises[index];

  const handleSubmit = (isCorrect: boolean) => {
    setFeedback(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setCorrectCount((count) => count + 1);
  };

  const continueFlow = () => {
    if (index === exercises.length - 1) {
      completeLesson(lesson.id, lesson.xpReward);
      setFinished(true);
      return;
    }

    setIndex((value) => value + 1);
    setFeedback("idle");
    setSelected([]);
  };

  if (finished) {
    return (
      <section className="card p-6 text-center">
        <p className="mx-auto mb-3 inline-flex animate-float rounded-full bg-emerald-100 px-4 py-2 font-bold text-emerald-700">
          Lesson Complete 🎉
        </p>
        <h1 className="text-3xl font-black">Great work!</h1>
        <p className="mt-2 text-slate-600">
          You answered {correctCount}/{exercises.length} correctly and earned {lesson.xpReward} XP.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/course/spanish-starter" className="rounded-xl bg-ink px-4 py-2 font-bold text-white">
            Back to path
          </Link>
          <Link href="/profile" className="rounded-xl bg-slate-200 px-4 py-2 font-bold text-slate-700">
            View profile
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-5">
      <section className="card p-5">
        <div className="mb-4 flex items-center justify-between text-sm font-semibold text-slate-600">
          <p>{lesson.title}</p>
          <p>
            {index + 1}/{exercises.length}
          </p>
        </div>
        <ProgressBar value={index + 1} max={exercises.length} />
      </section>

      <section className="card p-6">
        {active && (
          <ExerciseRenderer
            exercise={active}
            selected={selected}
            setSelected={setSelected}
            onSubmit={handleSubmit}
            feedback={feedback}
          />
        )}

        {feedback !== "idle" && (
          <div
            className={`mt-6 rounded-2xl p-4 text-sm font-bold ${
              feedback === "correct" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
            }`}
          >
            {feedback === "correct" ? "Great! That's correct." : "Not quite—try to notice the phrase patterns."}
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            onClick={continueFlow}
            disabled={feedback === "idle"}
            className="rounded-xl bg-ink px-5 py-3 font-bold text-white transition enabled:hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue
          </button>
        </div>
      </section>
    </div>
  );
}
