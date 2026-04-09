import Link from "next/link";
import { Lesson } from "@/lib/types";

interface LessonCardProps {
  lesson: Lesson;
  isCompleted: boolean;
  isLocked: boolean;
}

export const LessonCard = ({ lesson, isCompleted, isLocked }: LessonCardProps) => {
  return (
    <Link
      href={isLocked ? "#" : `/lesson/${lesson.id}`}
      className={`group block rounded-2xl border p-4 transition-all ${
        isLocked
          ? "cursor-not-allowed border-slate-200 bg-slate-100 opacity-60"
          : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-mint/30 hover:shadow-lg"
      }`}
      aria-disabled={isLocked}
    >
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-bold text-slate-800">{lesson.title}</h4>
        <span
          className={`rounded-full px-2 py-1 text-xs font-semibold ${
            isCompleted
              ? "bg-emerald-100 text-emerald-700"
              : isLocked
                ? "bg-slate-200 text-slate-500"
                : "bg-indigo-100 text-indigo-700"
          }`}
        >
          {isCompleted ? "Done" : isLocked ? "Locked" : "Start"}
        </span>
      </div>
      <p className="text-sm text-slate-600">{lesson.estimatedMinutes} min • {lesson.xpReward} XP</p>
    </Link>
  );
};
