"use client";

import { motion } from "framer-motion";
import { AnswerButton } from "@/components/AnswerButton";
import { Exercise } from "@/lib/types";

interface ExerciseRendererProps {
  exercise: Exercise;
  onSubmit: (isCorrect: boolean) => void;
  selected: string[];
  setSelected: (value: string[]) => void;
  feedback: "idle" | "correct" | "incorrect";
}

export const ExerciseRenderer = ({
  exercise,
  onSubmit,
  selected,
  setSelected,
  feedback
}: ExerciseRendererProps) => {
  const submit = (value: string[]) => {
    if (exercise.type === "word_match") {
      const expected = exercise.pairs.map((pair) => `${pair.left}:${pair.right}`).sort().join("|");
      const actual = value.sort().join("|");
      onSubmit(actual === expected);
      return;
    }

    onSubmit(value[0] === exercise.correctAnswer);
  };

  return (
    <motion.div
      key={exercise.id}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-4"
    >
      <p className="text-xl font-bold text-slate-800">{exercise.prompt}</p>

      {exercise.type === "multiple_choice" && (
        <div className="space-y-3">
          {exercise.options.map((option) => (
            <AnswerButton
              key={option}
              text={option}
              selected={selected.includes(option)}
              state={
                feedback !== "idle" && selected.includes(option)
                  ? option === exercise.correctAnswer
                    ? "correct"
                    : "incorrect"
                  : "idle"
              }
              onClick={() => {
                setSelected([option]);
                submit([option]);
              }}
            />
          ))}
        </div>
      )}

      {exercise.type === "fill_blank" && (
        <div className="space-y-3">
          <p className="rounded-2xl bg-indigo-50 p-4 text-indigo-700">{exercise.sentenceTemplate}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {exercise.options.map((option) => (
              <AnswerButton
                key={option}
                text={option}
                selected={selected.includes(option)}
                state={
                  feedback !== "idle" && selected.includes(option)
                    ? option === exercise.correctAnswer
                      ? "correct"
                      : "incorrect"
                    : "idle"
                }
                onClick={() => {
                  setSelected([option]);
                  submit([option]);
                }}
              />
            ))}
          </div>
        </div>
      )}

      {exercise.type === "word_match" && (
        <div className="space-y-3">
          <p className="text-sm text-slate-500">Tap pairs in the format left:right. Example: Hello:Hola</p>
          <div className="grid gap-2">
            {exercise.pairs.map((pair) => {
              const token = `${pair.left}:${pair.right}`;
              return (
                <button
                  key={token}
                  onClick={() => {
                    const next = selected.includes(token)
                      ? selected.filter((item) => item !== token)
                      : [...selected, token];
                    setSelected(next);
                  }}
                  className={`rounded-xl border px-3 py-3 text-left font-semibold transition ${
                    selected.includes(token)
                      ? "border-berry bg-violet-50 text-violet-800"
                      : "border-slate-200 bg-white hover:border-violet-300"
                  }`}
                >
                  {pair.left} ↔ {pair.right}
                </button>
              );
            })}
          </div>
          <button
            className="rounded-xl bg-ink px-4 py-3 font-bold text-white transition hover:bg-slate-700"
            onClick={() => submit(selected)}
          >
            Check matches
          </button>
        </div>
      )}
    </motion.div>
  );
};
