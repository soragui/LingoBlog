interface DailyGoalRingProps {
  current: number;
  total: number;
}

export function DailyGoalRing({ current, total }: DailyGoalRingProps) {
  const percentage = Math.round((current / total) * 100);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const remaining = total - current;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center text-center">
      <h3 className="text-sm font-medium text-gray-500 mb-2">Daily Goal</h3>
      <div className="relative w-32 h-32 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            className="text-gray-100"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="text-blue-600"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-semibold text-indigo-900">
            {percentage}%
          </span>
          <span className="text-xs text-gray-500">
            {current}/{total}m
          </span>
        </div>
      </div>
      <p className="mt-2 text-xs font-semibold text-blue-600">
        {remaining} mins left today
      </p>
    </div>
  );
}
