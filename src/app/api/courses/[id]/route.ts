// src/app/api/courses/[id]/route.ts
import { NextResponse } from "next/server";
import {
  deleteCourseById,
  getCourses,
  updateCourseById,
} from "@/data/coursesStore";
import { CourseItem } from "@/types/course";

interface RouteContext {
  params: Promise<{ id: string }>;
}

// GET /api/courses/:id -> Tek bir dersin detayını getirir
export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const course = getCourses().find((item) => item.id === id);

  if (!course) {
    return NextResponse.json({ message: "Ders bulunamadı." }, { status: 404 });
  }

  return NextResponse.json(course, { status: 200 });
}

// PATCH /api/courses/:id -> Ders ilerlemesini, durumunu veya notlarını günceller
export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as Partial<CourseItem>;

    const updated = updateCourseById(id, body);
    if (!updated) {
      return NextResponse.json(
        { message: "Güncellenecek ders bulunamadı." },
        { status: 404 },
      );
    }

    return NextResponse.json(updated, { status: 200 });
  } catch {
    return NextResponse.json(
      { message: "Geçersiz güncelleme verisi." },
      { status: 400 },
    );
  }
}

// DELETE /api/courses/:id -> Dersi listeden kaldırır
export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const deleted = deleteCourseById(id);

  if (!deleted) {
    return NextResponse.json(
      { message: "Silinecek ders bulunamadı." },
      { status: 404 },
    );
  }

  return NextResponse.json({ message: "Ders silindi.", id }, { status: 200 });
}
