// src/components/CourseDetailDrawer.tsx
"use client";

import { useEffect, useState } from "react";
import { Button, Drawer, Input, Slider, Tag } from "antd";
import { BookMarked, Calendar, Clock } from "lucide-react";
import { CourseItem, CourseStatus } from "@/types/course";

interface CourseDetailDrawerProps {
  course: CourseItem | null;
  saving: boolean;
  onClose: () => void;
  onUpdate: (
    id: string,
    updates: { progress: number; status: CourseStatus; notes: string },
  ) => Promise<void>;
}

export function CourseDetailDrawer({
  course,
  saving,
  onClose,
  onUpdate,
}: CourseDetailDrawerProps) {
  const [progress, setProgress] = useState<number>(0);
  const [notes, setNotes] = useState<string>("");

  useEffect(() => {
    if (course) {
      setProgress(course.progress);
      setNotes(course.notes);
    }
  }, [course]);

  const handleSave = async () => {
    if (!course) return;
    const nextStatus: CourseStatus =
      progress === 100
        ? "Tamamlandı"
        : progress > 0
          ? "Devam Ediyor"
          : "Planlandı";

    await onUpdate(course.id, { progress, status: nextStatus, notes });
  };

  return (
    <Drawer
      title={course ? `${course.code} — ${course.title}` : "Ders Detayı"}
      open={Boolean(course)}
      onClose={onClose}
      size="large"
      footer={
        <div className="flex justify-end gap-2">
          <Button onClick={onClose}>Kapat</Button>
          <Button type="primary" loading={saving} onClick={handleSave}>
            İlerlemeyi Kaydet
          </Button>
        </div>
      }
    >
      {course && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Tag color="purple">{course.category}</Tag>
            <Tag color={progress === 100 ? "green" : "blue"}>
              {progress === 100
                ? "Tamamlandı"
                : progress > 0
                  ? "Devam Ediyor"
                  : "Planlandı"}
            </Tag>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 ml-auto">
              <Calendar className="w-3.5 h-3.5" />
              Son güncelleme: {course.updatedAt}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-slate-700">
                Tamamlanma İlerlemesi
              </span>
              <span className="text-sm font-bold text-indigo-600">
                %{progress}
              </span>
            </div>
            <Slider
              min={0}
              max={100}
              value={progress}
              onChange={(val) => setProgress(val)}
            />
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Haftalık çalışma hedefi: {course.weeklyHours} saat
            </p>
          </div>

          <div>
            <label
              htmlFor="course-notes-input"
              className="block text-sm font-semibold text-slate-700 mb-2"
            >
              Çalışma ve Sınav Notları
            </label>
            <Input.TextArea
              id="course-notes-input"
              rows={5}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ders özetlerini ve önemli formülleri buraya not alın..."
            />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
              <BookMarked className="w-4 h-4 text-indigo-600" />
              Ders Kaynakları ({course.resources.length})
            </h3>
            {course.resources.length > 0 ? (
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600">
                {course.resources.map((res, idx) => (
                  <li key={idx}>{res}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-400">
                Bu ders için henüz kaynak eklenmemiş.
              </p>
            )}
          </div>
        </div>
      )}
    </Drawer>
  );
}
