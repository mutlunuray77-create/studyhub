// src/app/page.tsx
import { getCourses } from "@/data/coursesStore";
import { StudyHubDashboard } from "@/components/StudyHubDashboard";

export default function HomePage() {
  const initialCourses = getCourses();

  return <StudyHubDashboard initialCourses={initialCourses} />;
}
