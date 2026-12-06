// src/mocks/handlers.ts
import { http, HttpResponse } from "msw";
import { INITIAL_COURSES } from "@/data/initialCourses";
import { CourseItem, CreateCourseInput } from "@/types/course";

let mockCourses: CourseItem[] = [...INITIAL_COURSES];

export function resetMockCourses() {
  mockCourses = [...INITIAL_COURSES];
}

export const handlers = [
  http.get("/api/courses", ({ request }) => {
    const url = new URL(request.url);
    const category = url.searchParams.get("category");
    const query = url.searchParams.get("q")?.toLowerCase().trim();

    let result = [...mockCourses];

    if (category && category !== "Tümü") {
      result = result.filter((c) => c.category === category);
    }

    if (query) {
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.code.toLowerCase().includes(query),
      );
    }

    return HttpResponse.json(result, { status: 200 });
  }),

  http.post("/api/courses", async ({ request }) => {
    const body = (await request.json()) as CreateCourseInput;
    const newCourse: CourseItem = {
      id: `${body.code.toLowerCase()}-${Date.now()}`,
      code: body.code.toUpperCase(),
      title: body.title,
      category: body.category,
      progress: Number(body.progress) || 0,
      status: body.status || "Planlandı",
      weeklyHours: Number(body.weeklyHours) || 4,
      notes: body.notes || "Yeni ders notu",
      resources: body.resources || [],
      updatedAt: "2026-11-16",
    };

    mockCourses = [newCourse, ...mockCourses];
    return HttpResponse.json(newCourse, { status: 201 });
  }),

  http.patch("/api/courses/:id", async ({ params, request }) => {
    const { id } = params;
    const updates = (await request.json()) as Partial<CourseItem>;
    const idx = mockCourses.findIndex((c) => c.id === id);

    if (idx === -1) {
      return HttpResponse.json({ message: "Bulunamadı" }, { status: 404 });
    }

    mockCourses[idx] = { ...mockCourses[idx], ...updates };
    return HttpResponse.json(mockCourses[idx], { status: 200 });
  }),

  http.delete("/api/courses/:id", ({ params }) => {
    const { id } = params;
    mockCourses = mockCourses.filter((c) => c.id !== id);
    return HttpResponse.json({ message: "Silindi", id }, { status: 200 });
  }),
];
