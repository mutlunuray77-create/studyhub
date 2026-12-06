// src/types/course.ts
export type CourseCategory =
  | "Algoritma & Veri Yapıları"
  | "Sistem & Donanım"
  | "Veritabanı"
  | "Web & Yazılım Mühendisliği";

export type CourseStatus = "Devam Ediyor" | "Tamamlandı" | "Planlandı";

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  category: CourseCategory;
  progress: number;
  status: CourseStatus;
  weeklyHours: number;
  notes: string;
  resources: string[];
  updatedAt: string;
}

export interface CreateCourseInput {
  code: string;
  title: string;
  category: CourseCategory;
  progress: number;
  status: CourseStatus;
  weeklyHours: number;
  notes: string;
  resources: string[];
}
