// آستانه‌های رسمی Lighthouse: 90+ سبز، 50-89 نارنجی، زیر 50 قرمز
function tone(score: number) {
    if (score >= 90) return "text-green-600 border-green-600";
    if (score >= 50) return "text-orange-500 border-orange-500";
    return "text-red-600 border-red-600";
  }
  
  export function ScoreCard({ label, score }: { label: string; score: number }) {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className={`flex h-20 w-20 items-center justify-center rounded-full border-4 text-2xl font-bold ${tone(score)}`}>
          {score}
        </div>
        <span className="text-sm text-gray-600">{label}</span>
      </div>
    );
  }