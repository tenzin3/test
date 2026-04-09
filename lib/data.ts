import coursesData from "@/data/courses.json";
import lessonsData from "@/data/lessons.json";
import exercisesData from "@/data/exercises.json";
import userProgressData from "@/data/user_progress.json";
import { Course, Exercise, Lesson, UserProgress } from "@/lib/types";

export const courses = coursesData as Course[];
export const lessons = lessonsData as Lesson[];
export const exercises = exercisesData as Exercise[];
export const initialProgress = userProgressData as UserProgress;

export const getCourse = (courseId: string): Course | undefined =>
  courses.find((course) => course.id === courseId);

export const getLessonsForCourse = (courseId: string): Lesson[] =>
  lessons
    .filter((lesson) => lesson.courseId === courseId)
    .sort((a, b) => a.order - b.order);

export const getLesson = (lessonId: string): Lesson | undefined =>
  lessons.find((lesson) => lesson.id === lessonId);

export const getExercisesForLesson = (lessonId: string): Exercise[] =>
  exercises.filter((exercise) => exercise.lessonId === lessonId);
