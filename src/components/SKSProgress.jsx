import { sksMata, totalSKSTarget } from "../data/courses";

export default function SKSProgress({ schedule }) {
  const allCourses = Object.values(schedule).flat();
  const uniqueNames = [...new Set(allCourses.map((c) => c.name))];
  const totalSKS = uniqueNames.reduce((sum, name) => sum + (sksMata[name] || 2), 0);
  const percent = Math.round((totalSKS / totalSKSTarget) * 100);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      <div className="flex justify-between items-center mb-3">
        <p className="font-semibold text-gray-700">📚 Progress SKS</p>
        <span className="text-sm font-bold text-violet-600">{totalSKS}/{totalSKSTarget} SKS</span>
      </div>

      <div className="bg-gray-100 rounded-full h-3 overflow-hidden">
        <div
          className="h-3 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 transition-all duration-700"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-1.5">{percent}% dari target semester</p>

      <div className="grid grid-cols-3 gap-2 mt-3">
        {uniqueNames.slice(0, 6).map((name) => (
          <div key={name} className="bg-gray-50 rounded-xl p-2 text-center">
            <p className="text-xs text-gray-500 truncate">{name.split(" ")[0]}</p>
            <p className="text-sm font-bold text-gray-700">{sksMata[name] || 2} SKS</p>
          </div>
        ))}
      </div>
    </div>
  );
}