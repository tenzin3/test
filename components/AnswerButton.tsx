interface AnswerButtonProps {
  text: string;
  onClick: () => void;
  selected?: boolean;
  state?: "idle" | "correct" | "incorrect";
}

export const AnswerButton = ({ text, onClick, selected, state = "idle" }: AnswerButtonProps) => {
  const styles =
    state === "correct"
      ? "border-emerald-400 bg-emerald-50 text-emerald-800"
      : state === "incorrect"
        ? "border-rose-400 bg-rose-50 text-rose-800"
        : selected
          ? "border-indigo-400 bg-indigo-50 text-indigo-800"
          : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60";

  return (
    <button
      onClick={onClick}
      className={`w-full rounded-2xl border px-4 py-3 text-left font-semibold transition active:scale-[0.99] ${styles}`}
    >
      {text}
    </button>
  );
};
