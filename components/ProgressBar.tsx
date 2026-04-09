interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
}

export const ProgressBar = ({ value, max = 100, label }: ProgressBarProps) => {
  const progress = Math.round((value / max) * 100);

  return (
    <div className="space-y-2">
      {label && <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</div>}
      <div className="h-3 rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-mint to-emerald-400 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="text-xs font-medium text-slate-600">{progress}% complete</div>
    </div>
  );
};
