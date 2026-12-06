// src/data/coursesStore.test.ts
import { describe, expect, it } from "vitest";
import {
  addCourse,
  deleteCourseById,
  getCourses,
  updateCourseById,
} from "./coursesStore";

describe("coursesStore CRUD işlemleri", () => {
  it("başlangıç derslerini listeler", () => {
    const courses = getCourses();
    expect(courses.length).toBeGreaterThanOrEqual(4);
    expect(courses.some((c) => c.code === "BLM301")).toBe(true);
  });

  it("yeni bir ders ekler ve günceller", () => {
    const created = addCourse({
      id: "test-os-307",
      code: "BLM307",
      title: "İşletim Sistemleri",
      category: "Sistem & Donanım",
      progress: 30,
      status: "Devam Ediyor",
      weeklyHours: 5,
      notes: "Proses yönetimi çalışıldı.",
      resources: ["Silberschatz OS"],
      updatedAt: "2026-11-16",
    });

    expect(created.code).toBe("BLM307");
    expect(getCourses().some((c) => c.id === "test-os-307")).toBe(true);

    const updated = updateCourseById("test-os-307", {
      progress: 100,
      status: "Tamamlandı",
    });
    expect(updated?.progress).toBe(100);
    expect(updated?.status).toBe("Tamamlandı");

    const deleted = deleteCourseById("test-os-307");
    expect(deleted).toBe(true);
  });

  it("olmayan bir ID için null/false döner", () => {
    expect(updateCourseById("olmayan-id", { progress: 50 })).toBeNull();
    expect(deleteCourseById("olmayan-id")).toBe(false);
  });
});
