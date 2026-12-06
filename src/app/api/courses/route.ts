// src/app/api/courses/route.ts
import { NextResponse } from "next/server";
import { addCourse, getCourses } from "@/data/coursesStore";
import { CourseItem, CreateCourseInput } from "@/types/course";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const query = searchParams.get("q")?.toLowerCase().trim();

  let filtered = [...getCourses()];

  if (category && category !== "Tümü") {
    filtered = filtered.filter((course) => course.category === category);
  }

  if (query) {
    filtered = filtered.filter(
      (course) =>
        course.title.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query),
    );
  }

  return NextResponse.json(filtered, { status: 200 });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateCourseInput;

    if (!body.code || !body.title || !body.category) {
      return NextResponse.json(
        { message: "Ders kodu, ders adı ve kategori alanları zorunludur." },
        { status: 400 },
      );
    }

    const newCourse: CourseItem = {
      id: `${body.code.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
      code: body.code.toUpperCase().trim(),
      title: body.title.trim(),
      category: body.category,
      progress: Number(body.progress) || 0,
      status: body.status || "Planlandı",
      weeklyHours: Number(body.weeklyHours) || 2,
      notes: body.notes?.trim() || "Henüz ders notu eklenmedi.",
      resources: Array.isArray(body.resources) ? body.resources : [],
      updatedAt: new Date().toISOString().split("T")[0],
    };

    addCourse(newCourse);
    return NextResponse.json(newCourse, { status: 201 });
  } catch {
    return NextResponse.json(
      { message: "Geçersiz istek gövdesi (JSON)." },
      { status: 400 },
    );
  }
}
