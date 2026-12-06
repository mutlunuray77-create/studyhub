// src/data/coursesStore.ts
import { INITIAL_COURSES } from "@/data/initialCourses";
import { CourseItem } from "@/types/course";

let coursesStore: CourseItem[] = [...INITIAL_COURSES];

export function getCourses(): CourseItem[] {
  return coursesStore;
}

export function addCourse(course: CourseItem): CourseItem {
  coursesStore = [course, ...coursesStore];
  return course;
}

export function updateCourseById(
  id: string,
  updates: Partial<CourseItem>,
): CourseItem | null {
  const index = coursesStore.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const updated: CourseItem = {
    ...coursesStore[index],
    ...updates,
    id: coursesStore[index].id,
    updatedAt: new Date().toISOString().split("T")[0],
  };

  coursesStore[index] = updated;
  return updated;
}

export function deleteCourseById(id: string): boolean {
  const initialLength = coursesStore.length;
  coursesStore = coursesStore.filter((item) => item.id !== id);
  return coursesStore.length < initialLength;
}
