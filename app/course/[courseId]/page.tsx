"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { getCourse, getLessonsForCourse } from "@/lib/data";
import { useProgressStore } from "@/lib/store";
import { LessonCard } from "@/components/LessonCard";

export default function CoursePathPage() {
  const params = useParams<{ courseId: string }>();
  const course = getCourse(params.courseId);
  const lessons = getLessonsForCourse(params.courseId);
  const { progress, hydrate } = useProgressStore();

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!course) return <p>Course not found.</p>;

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-3xl font-black">{course.title}</h1>
        <p className="text-slate-600">{course.description}</p>
      </section>

      {course.units
        .sort((a, b) => a.order - b.order)
        .map((unit) => {
          const unitLessons = lessons.filter((lesson) => lesson.unitId === unit.id);

          return (
            <section key={unit.id} className="card p-5">
              <h2 className="mb-4 text-xl font-extrabold">Unit {unit.order}: {unit.title}</h2>
              <div className="grid gap-3 md:grid-cols-2">
                {unitLessons.map((lesson, idx) => {
                  const isCompleted = progress.completedLessons.includes(lesson.id);
                  const prevLesson = idx > 0 ? unitLessons[idx - 1] : null;
                  const isLocked = !!prevLesson && !progress.completedLessons.includes(prevLesson.id);

                  return (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      isCompleted={isCompleted}
                      isLocked={isLocked}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}
    </div>
  );
}
