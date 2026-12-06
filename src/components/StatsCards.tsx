// src/components/StatsCards.tsx
"use client";

import { BookOpen, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import { CourseItem } from "@/types/course";

interface StatsCardsProps {
  courses: CourseItem[];
}

export function StatsCards({ courses }: StatsCardsProps) {
  const totalCourses = courses.length;
  const completedCourses = courses.filter(
    (c) => c.status === "Tamamlandı" || c.progress === 100,
  ).length;
  const totalWeeklyHours = courses.reduce(
    (acc, c) => acc + (c.weeklyHours || 0),
    0,
  );
  const averageProgress =
    totalCourses > 0
      ? Math.round(
          courses.reduce((acc, c) => acc + c.progress, 0) / totalCourses,
        )
      : 0;

  const stats = [
    {
      label: "Aktif Ders",
      value: `${totalCourses} Ders`,
      icon: BookOpen,
      accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    },
    {
      label: "Ortalama İlerleme",
      value: `%${averageProgress}`,
      icon: TrendingUp,
      accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
    {
      label: "Haftalık Hedef",
      value: `${totalWeeklyHours} Saat`,
      icon: Clock,
      accent: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    },
    {
      label: "Tamamlanan",
      value: `${completedCourses} Ders`,
      icon: CheckCircle2,
      accent: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    },
  ];

  return (
    <section
      aria-label="Ders İstatistikleri"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
    >
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between shadow-sm"
          >
            <div>
              <p className="text-xs font-medium text-slate-400">{item.label}</p>
              <p className="text-2xl font-extrabold text-white mt-1">
                {item.value}
              </p>
            </div>
            <div className={`p-3 rounded-xl border ${item.accent}`}>
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>
        );
      })}
    </section>
  );
}
