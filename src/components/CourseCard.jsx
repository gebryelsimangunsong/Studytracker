export default function CourseCard({ course }) {
  const isOngoing = course.status === "ongoing";

  return (
    <div className={`card-hover relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm`}>
      {/* Gradient strip kiri */}
      <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${course.color}`} />

      <div className="pl-5 pr-4 py-4 flex gap-4 items-center">
        {/* Emoji bubble */}
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center text-2xl shadow-md flex-shrink-0`}>
          {course.emoji}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start gap-2">
            <p className="font-700 text-gray-800 font-semibold truncate">{course.name}</p>
            {isOngoing ? (
              <span className="flex-shrink-0 flex items-center gap-1 text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-medium">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full pulse-soft inline-block" />
                Live
              </span>
            ) : (
              <span className="flex-shrink-0 text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-full font-medium">
                {course.time}
              </span>
            )}
          </div>

          <p className="text-xs text-gray-400 mt-0.5">
            🏫 {course.room} &nbsp;·&nbsp; 👤 {course.lecturer}
          </p>
          <p className="text-xs text-gray-400">
            🕐 {course.time} – {course.end}
          </p>

          {/* Progress bar */}
          <div className="mt-2.5 flex items-center gap-2">
            <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
              <div
                className={`h-1.5 rounded-full bg-gradient-to-r ${course.color} transition-all duration-500`}
                style={{ width: `${course.progress}%` }}
              />
            </div>
            <span className="text-xs text-gray-400 font-medium">{course.progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}