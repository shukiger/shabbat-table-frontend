'use client';

export function ShabbatBanner() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-4 px-6 rounded-lg shadow-lg">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-xl font-semibold">🕯️ Shabbat Ordering Deadline</h2>
        <p className="text-sm opacity-90">Order by Thursday 5:00 PM for this week's Shabbat</p>
        <p className="text-xs opacity-75 mt-1">הזמנה עד יום חמישי 17:00 לשבת השבוע</p>
      </div>
    </div>
  );
}
