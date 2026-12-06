# StudyHub — Mühendislik Ders & Kaynak Planlayıcı

![CI Pipeline](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white) ![Coverage](https://img.shields.io/badge/Coverage-86.6%25-brightgreen) ![Next.js](https://img.shields.io/badge/Next.js-App%20Router-black?logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)

10 haftalık Modern Frontend Mühendisliği gelişim programının final projesi olarak geliştirilen **StudyHub**; mühendislik derslerini kategorilere göre filtrelemeye, müfredat ilerlemesini takip etmeye, sınav/çalışma notlarını güncellemeye ve yeni ders planlamaya olanak tanıyan uçtan uca bir full-stack web uygulamasıdır.

## Teknoloji Yığını
- **Framework & Dil:** Next.js (App Router), React, TypeScript (strict mode)
- **UI & Tasarım:** Tailwind CSS, Ant Design, Lucide Icons
- **Backend API:** Next.js Route Handlers (/api/courses, /api/courses/[id])
- **Test & CI/CD:** Vitest, React Testing Library, MSW, Playwright E2E, GitHub Actions

## Test Kapsamı (Code Coverage)
- **Statements:** %86.61 (Hedef: %70)
- **Branches:** %70.68 (Hedef: %70)
- **Functions:** %86.66 (Hedef: %70)
- **Lines:** %88.28 (Hedef: %70)

## Kurulum ve Çalıştırma
```bash
npm install
npm run dev
npx vitest run --coverage
npx playwright test
npm run build
```