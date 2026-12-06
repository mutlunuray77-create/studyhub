// src/app/layout.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudyHub | Mühendislik Ders & Kaynak Planlayıcı",
  description:
    "Bilgisayar mühendisliği ders ilerlemelerini, çalışma notlarını ve akademik kaynaklarını yöneten modern Next.js & TypeScript uygulaması.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="bg-slate-950 text-slate-100 antialiased">
        <Suspense fallback={null}>
          <AntdRegistry>{children}</AntdRegistry>
        </Suspense>
      </body>
    </html>
  );
}
