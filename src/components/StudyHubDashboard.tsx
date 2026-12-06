// src/components/StudyHubDashboard.tsx
"use client";

import React, { useMemo, useState } from "react";
import {
  Button,
  Empty,
  Input,
  Popconfirm,
  Progress,
  Select,
  Tag,
  message,
} from "antd";
import {
  BookOpen,
  Clock,
  FileText,
  GraduationCap,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import {
  CourseCategory,
  CourseItem,
  CourseStatus,
  CreateCourseInput,
} from "@/types/course";
import { StatsCards } from "./StatsCards";
import { CourseModal } from "./CourseModal";
import { CourseDetailDrawer } from "./CourseDetailDrawer";

interface StudyHubDashboardProps {
  initialCourses: CourseItem[];
}

const CATEGORIES: ("Tümü" | CourseCategory)[] = [
  "Tümü",
  "Algoritma & Veri Yapıları",
  "Veritabanı",
  "Sistem & Donanım",
  "Web & Yazılım Mühendisliği",
];

const CATEGORY_COLORS: Record<CourseCategory, string> = {
  "Algoritma & Veri Yapıları": "purple",
  Veritabanı: "green",
  "Sistem & Donanım": "orange",
  "Web & Yazılım Mühendisliği": "blue",
};

const STATUS_COLORS: Record<CourseStatus, string> = {
  Planlandı: "default",
  "Devam Ediyor": "processing",
  Tamamlandı: "success",
};

export function StudyHubDashboard({ initialCourses }: StudyHubDashboardProps) {
  const [courses, setCourses] = useState<CourseItem[]>(initialCourses);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "Tümü" | CourseCategory
  >("Tümü");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCourse, setActiveCourse] = useState<CourseItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();

  const fetchFilteredCourses = async (
    nextQuery: string,
    nextCategory: "Tümü" | CourseCategory,
  ) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (nextQuery.trim()) params.set("q", nextQuery.trim());
      if (nextCategory !== "Tümü") params.set("category", nextCategory);

      const res = await fetch(`/api/courses?${params.toString()}`);
      if (!res.ok) throw new Error("Dersler alınamadı");
      const data: CourseItem[] = await res.json();
      setCourses(data);
    } catch {
      messageApi.error("Filtreleme sırasında bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    void fetchFilteredCourses(value, selectedCategory);
  };

  const handleCategoryChange = (value: "Tümü" | CourseCategory) => {
    setSelectedCategory(value);
    void fetchFilteredCourses(searchQuery, value);
  };

  const handleCreateCourse = async (input: CreateCourseInput) => {
    try {
      setSubmitting(true);
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        messageApi.error("Ders eklenemedi.");
        return;
      }

      const created: CourseItem = await res.json();
      setCourses((prev) => [created, ...prev]);
      setIsModalOpen(false);
      messageApi.success(`${created.code} başarıyla eklendi.`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateCourse = async (
    id: string,
    updates: Partial<CourseItem>,
  ) => {
    try {
      setSaving(true);
      const res = await fetch(`/api/courses/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      if (!res.ok) {
        messageApi.error("Güncelleme başarısız oldu.");
        return;
      }

      const updated: CourseItem = await res.json();
      setCourses((prev) => prev.map((c) => (c.id === id ? updated : c)));
      setActiveCourse(updated);
      messageApi.success("Ders ilerlemesi güncellendi.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCourse = async (id: string) => {
    const res = await fetch(`/api/courses/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      messageApi.error("Silme işlemi başarısız.");
      return;
    }

    setCourses((prev) => prev.filter((c) => c.id !== id));
    if (activeCourse?.id === id) setActiveCourse(null);
    messageApi.success("Ders listeden kaldırıldı.");
  };

  const renderedCourses = useMemo(() => courses, [courses]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {contextHolder}
      <header className="border-b border-slate-800/80 bg-slate-900/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400 ring-1 ring-indigo-500/30">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">
                StudyHub
              </h1>
              <p className="text-xs text-slate-400">
                Mühendislik Ders & Kaynak Planlayıcı
              </p>
            </div>
          </div>

          <Button
            type="primary"
            size="large"
            icon={<Plus className="h-4 w-4" />}
            onClick={() => setIsModalOpen(true)}
            className="!flex !items-center !gap-1.5 !rounded-xl !bg-indigo-600 !font-medium hover:!bg-indigo-500"
          >
            Yeni Ders Ekle
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <StatsCards courses={renderedCourses} />

        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            size="large"
            allowClear
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Ders adı veya kodu ara (örn: BLM301, Algoritma)..."
            prefix={<Search className="h-4 w-4 text-slate-400" />}
            className="!rounded-xl !border-slate-800 !bg-slate-900 !text-slate-100"
          />
          <Select
            size="large"
            value={selectedCategory}
            onChange={handleCategoryChange}
            aria-label="Kategori filtresi"
            className="w-full sm:w-64"
            options={CATEGORIES.map((cat) => ({ label: cat, value: cat }))}
          />
        </div>

        {renderedCourses.length === 0 && !loading ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 py-14">
            <Empty
              description={
                <span className="text-slate-400">
                  Arama kriterine uygun mühendislik dersi bulunamadı.
                </span>
              }
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {renderedCourses.map((course) => (
              <article
                key={course.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition hover:border-indigo-500/40 hover:bg-slate-900"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-indigo-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-300">
                        {course.code}
                      </span>
                      <Tag color={CATEGORY_COLORS[course.category]}>
                        {course.category}
                      </Tag>
                    </div>
                    <Tag color={STATUS_COLORS[course.status]}>
                      {course.status}
                    </Tag>
                  </div>

                  <h2 className="mt-3 text-lg font-semibold text-white">
                    {course.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-sm text-slate-400">
                    {course.notes}
                  </p>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-slate-400">
                        Müfredat İlerlemesi
                      </span>
                      <span className="font-semibold text-slate-200">
                        %{course.progress}
                      </span>
                    </div>
                    <Progress
                      percent={course.progress}
                      showInfo={false}
                      strokeColor={
                        course.progress === 100 ? "#10b981" : "#6366f1"
                      }
                      trailColor="#1e293b"
                    />
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-amber-400" />
                        {course.weeklyHours} sa/hafta
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
                        {course.resources.length} kaynak
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        size="small"
                        icon={<FileText className="h-3.5 w-3.5" />}
                        onClick={() => setActiveCourse(course)}
                        className="!flex !items-center !gap-1 !rounded-lg !border-slate-700 !bg-slate-800 !text-slate-200 hover:!border-indigo-500 hover:!text-indigo-300"
                      >
                        Detay & Notlar
                      </Button>

                      <Popconfirm
                        title="Dersi silmek istediğine emin misin?"
                        okText="Evet, Sil"
                        cancelText="Vazgeç"
                        onConfirm={() => void handleDeleteCourse(course.id)}
                      >
                        <Button
                          size="small"
                          danger
                          aria-label={`${course.title} dersini sil`}
                          icon={<Trash2 className="h-3.5 w-3.5" />}
                          className="!flex !items-center !justify-center !rounded-lg"
                        />
                      </Popconfirm>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <CourseModal
        open={isModalOpen}
        submitting={submitting}
        onCancel={() => setIsModalOpen(false)}
        onSubmit={handleCreateCourse}
      />

      <CourseDetailDrawer
        course={activeCourse}
        saving={saving}
        onClose={() => setActiveCourse(null)}
        onUpdate={handleUpdateCourse}
      />
    </div>
  );
}
