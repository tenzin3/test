export type ExerciseType = "multiple_choice" | "fill_blank" | "word_match";

export interface Course {
  id: string;
  title: string;
  languagePair: string;
  color: string;
  description: string;
  units: {
    id: string;
    title: string;
    order: number;
    lessonIds: string[];
  }[];
}

export interface Lesson {
  id: string;
  courseId: string;
  unitId: string;
  title: string;
  order: number;
  xpReward: number;
  estimatedMinutes: number;
  exerciseIds: string[];
}

export interface BaseExercise {
  id: string;
  lessonId: string;
  prompt: string;
  type: ExerciseType;
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: "multiple_choice";
  options: string[];
  correctAnswer: string;
}

export interface FillBlankExercise extends BaseExercise {
  type: "fill_blank";
  sentenceTemplate: string;
  options: string[];
  correctAnswer: string;
}

export interface WordMatchExercise extends BaseExercise {
  type: "word_match";
  pairs: { left: string; right: string }[];
}

export type Exercise =
  | MultipleChoiceExercise
  | FillBlankExercise
  | WordMatchExercise;

export interface UserProgress {
  xp: number;
  streak: number;
  hearts: number;
  completedLessons: string[];
  lastActiveDate: string;
}
