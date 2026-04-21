import { useState, useEffect } from "react";

export default function Countdown({ courses }) {
  const [timeLeft, setTimeLeft] = useState("");
  const [nextCourse, setNextCourse] = useState(null);

  useEffect(() => {
    const getNext = () => {
      const now = new Date();
      const upcoming = courses
        .map((c) => {
          const [h, m] = c.time.split(":").map(Number);
          const courseTime = new Date();
          courseTime.setHours(h, m, 0, 0);
          return { ...c, courseTime };
        })
        .filter((c) => c.courseTime > now)
        .sort((a, b) => a.courseTime - b.courseTime);

      if (upcoming.length > 0) {
        setNextCourse(upcoming[0]);
        const diff = upcoming[0].courseTime - now;
        const hours = Math.floor(diff / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        const secs = Math.floor((diff % 60000) / 1000);
        setTimeLeft(`${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`);
      } else {
        setNextCourse(null);
        setTimeLeft(null);
      }
    };

    getNext();
    const interval = setInterval(getNext, 1000);
    return () => clearInterval(interval);
  }, [courses]);

  if (!nextCourse) return (
    <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-2xl p-4 text-center">
      <p className="text-gray-400 text-sm">🎉 Tidak ada kuliah berikutnya hari ini</p>
    </div>
  );

  return (
    <div className={`bg-gradient-to-r ${nextCourse.color} rounded-2xl p-4 text-white shadow-lg`}>
      <p className="text-xs text-white/70 font-medium uppercase tracking-wider mb-1">Kuliah Berikutnya</p>
      <p className="font-bold text-lg leading-tight">{nextCourse.emoji} {nextCourse.name}</p>
      <p className="text-sm text-white/80 mt-0.5">🏫 {nextCourse.room} · {nextCourse.time}</p>
      <div className="mt-3 bg-white/20 rounded-xl px-4 py-2 inline-block">
        <p className="text-2xl font-bold tracking-widest">{timeLeft}</p>
        <p className="text-xs text-white/70 text-center">lagi</p>
      </div>
    </div>
  );
}