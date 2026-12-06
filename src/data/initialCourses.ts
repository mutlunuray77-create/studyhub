// src/data/initialCourses.ts
import { CourseItem } from "@/types/course";

export const INITIAL_COURSES: CourseItem[] = [
  {
    id: "algo-301",
    code: "BLM301",
    title: "Algoritma Analizi ve Tasarımı",
    category: "Algoritma & Veri Yapıları",
    progress: 75,
    status: "Devam Ediyor",
    weeklyHours: 6,
    notes:
      "Özyineleme bağıntıları (Master Teoremi), karakteristik denklemler ve döngü karmaşıklığı analizleri tamamlandı.",
    resources: [
      "CLRS Introduction to Algorithms",
      "Ders Notları (20 Sayfa Özeti)",
    ],
    updatedAt: "2026-11-16",
  },
  {
    id: "db-303",
    code: "BLM303",
    title: "Veritabanı Yönetim Sistemleri",
    category: "Veritabanı",
    progress: 60,
    status: "Devam Ediyor",
    weeklyHours: 5,
    notes:
      "ER diyagramları, ilişkisel cebir ve normalizasyon (1NF, 2NF, 3NF) alıştırmaları çalışılıyor.",
    resources: [
      "Database System Concepts (Silberschatz)",
      "ER Diyagram Uygulama PDF Seti",
    ],
    updatedAt: "2026-11-15",
  },
  {
    id: "micro-305",
    code: "BLM305",
    title: "Mikroişlemciler ve Assembly",
    category: "Sistem & Donanım",
    progress: 85,
    status: "Devam Ediyor",
    weeklyHours: 5,
    notes:
      "8086 register yapısı (AX, BX, CX, DX), CS:IP fiziksel adres hesaplama ve stack pointer işlemleri tekrar edildi.",
    resources: [
      "8086 Assembly Reference",
      "10 Modül İngilizce-Türkçe Ders Notu",
    ],
    updatedAt: "2026-11-14",
  },
  {
    id: "fe-401",
    code: "SWE401",
    title: "Modern Frontend & Production Kalitesi",
    category: "Web & Yazılım Mühendisliği",
    progress: 100,
    status: "Tamamlandı",
    weeklyHours: 8,
    notes:
      "React 19, Next.js App Router, TypeScript strict mode, Vitest + MSW, Playwright E2E ve GitHub Actions CI/CD hattı kuruldu.",
    resources: ["Next.js 16 Docs", "Testing Library & Playwright Guides"],
    updatedAt: "2026-11-16",
  },
];
