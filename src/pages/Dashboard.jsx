import { useState } from "react";
import CourseCard from "../components/CourseCard";
import Countdown from "../components/Countdown";
import SKSProgress from "../components/SKSProgress";
import { weeklySchedule, days, motivasi } from "../data/courses";

const today = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"][new Date().getDay()];
const quote = motivasi[new Date().getDay() % motivasi.length];

const dayShort = { Senin:"Sen", Selasa:"Sel", Rabu:"Rab", Kamis:"Kam", Jumat:"Jum", Sabtu:"Sab", Minggu:"Min" };

export default function Dashboard() {
  const [activeDay, setActiveDay] = useState(today);
  const courses = weeklySchedule[activeDay];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-pink-50 to-cyan-50">
      {/* Navbar */}
      <nav className="bg-white/70 backdrop-blur-md border-b border-white/50 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow">S</div>
            <span className="font-bold text-gray-800">StudyTracker</span>
          </div>
          <div className="text-sm text-gray-500 font-medium">
            Semester 2 · 2024/2025
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">

        {/* Hero greeting */}
        <div className="bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 rounded-3xl p-5 text-white shadow-xl">
          <p className="text-white/70 text-sm">Selamat datang kembali 👋</p>
          <h1 className="text-2xl font-extrabold mt-0.5">Halo, Mahasiswa!</h1>
          <p className="text-white/80 text-sm mt-2 leading-relaxed italic">"{quote}"</p>
          <div className="flex gap-3 mt-4">
            <div className="bg-white/20 rounded-2xl px-4 py-2 text-center flex-1">
              <p className="text-xl font-bold">{Object.values(weeklySchedule).flat().length}</p>
              <p className="text-xs text-white/70">Total Kuliah</p>
            </div>
            <div className="bg-white/20 rounded-2xl px-4 py-2 text-center flex-1">
              <p className="text-xl font-bold">{weeklySchedule[today].length}</p>
              <p className="text-xs text-white/70">Kuliah Hari Ini</p>
            </div>
            <div className="bg-white/20 rounded-2xl px-4 py-2 text-center flex-1">
              <p className="text-xl font-bold">6</p>
              <p className="text-xs text-white/70">Mata Kuliah</p>
            </div>
          </div>
        </div>

        {/* Countdown */}
        <Countdown courses={weeklySchedule[today]} />

        {/* Day selector */}
        <div>
          <p className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wider">Jadwal Mingguan</p>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {days.map((day) => {
              const isActive = day === activeDay;
              const isToday = day === today;
              const count = weeklySchedule[day].length;
              return (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`flex-shrink-0 flex flex-col items-center px-3 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 min-w-[60px] ${
                    isActive
                      ? "bg-gradient-to-b from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-200 scale-105"
                      : "bg-white text-gray-500 border border-gray-100 hover:border-violet-200 hover:text-violet-600"
                  }`}
                >
                  <span className="text-xs">{dayShort[day]}</span>
                  <span className={`text-lg font-extrabold ${isActive ? "text-white" : "text-gray-700"}`}>
                    {count}
                  </span>
                  <span className={`text-[10px] ${isActive ? "text-white/70" : "text-gray-400"}`}>
                    {count > 0 ? "kuliah" : "libur"}
                  </span>
                  {isToday && (
                    <span className={`w-1.5 h-1.5 rounded-full mt-0.5 ${isActive ? "bg-white" : "bg-violet-500"}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Course list */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <p className="font-bold text-gray-800">
              {activeDay}
              {activeDay === today && <span className="ml-2 text-xs bg-violet-100 text-violet-600 px-2 py-0.5 rounded-full">Hari ini</span>}
            </p>
            <span className="text-xs text-gray-400">{courses.length} mata kuliah</span>
          </div>

          {courses.length > 0 ? (
            <div className="flex flex-col gap-3">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-3xl border border-gray-100">
              <p className="text-5xl mb-3">🎉</p>
              <p className="font-bold text-gray-700">Hari Libur!</p>
              <p className="text-sm text-gray-400 mt-1">Gunakan waktu untuk istirahat atau belajar mandiri.</p>
            </div>
          )}
        </div>

        {/* SKS Progress */}
        <SKSProgress schedule={weeklySchedule} />

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 pb-4">
          Made with ❤️ · StudyTracker 2025
        </p>

      </div>
    </div>
  );
}