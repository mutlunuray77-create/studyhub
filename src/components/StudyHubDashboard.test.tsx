// src/components/StudyHubDashboard.test.tsx
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StudyHubDashboard } from "./StudyHubDashboard";
import { INITIAL_COURSES } from "@/data/initialCourses";

describe("StudyHubDashboard Entegrasyon Testleri", () => {
  it("başlangıç derslerini ve istatistik kartlarını render eder", () => {
    render(<StudyHubDashboard initialCourses={INITIAL_COURSES} />);

    expect(screen.getByText("StudyHub")).toBeInTheDocument();
    expect(
      screen.getByText("Algoritma Analizi ve Tasarımı"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Veritabanı Yönetim Sistemleri"),
    ).toBeInTheDocument();
  });

  it("arama kutusuna yazıldığında API üzerinden dersleri filtreler", async () => {
    render(<StudyHubDashboard initialCourses={INITIAL_COURSES} />);

    const searchInput = screen.getByPlaceholderText(/Ders adı veya kodu ara/i);
    fireEvent.change(searchInput, { target: { value: "Veritabanı" } });

    await waitFor(() => {
      expect(
        screen.getByText("Veritabanı Yönetim Sistemleri"),
      ).toBeInTheDocument();
      expect(
        screen.queryByText("Algoritma Analizi ve Tasarımı"),
      ).not.toBeInTheDocument();
    });
  });

  it("Yeni Ders Ekle modalını açar ve yeni ders kaydeder", async () => {
    render(<StudyHubDashboard initialCourses={INITIAL_COURSES} />);

    fireEvent.click(screen.getByRole("button", { name: /Yeni Ders Ekle/i }));

    const codeInput = await screen.findByPlaceholderText("Örn: BLM307");
    const titleInput = screen.getByPlaceholderText("Örn: İşletim Sistemleri");

    fireEvent.change(codeInput, { target: { value: "BLM307" } });
    fireEvent.change(titleInput, { target: { value: "İşletim Sistemleri" } });

    fireEvent.click(screen.getByRole("button", { name: /Dersi Kaydet/i }));

    await waitFor(() => {
      expect(screen.getByText("İşletim Sistemleri")).toBeInTheDocument();
    });
  });

  it("Detay & Notlar çekmecesini açar ve notu günceller", async () => {
    render(<StudyHubDashboard initialCourses={INITIAL_COURSES} />);

    const detailButtons = screen.getAllByRole("button", {
      name: /Detay & Notlar/i,
    });
    fireEvent.click(detailButtons[0]);

    const notesArea = await screen.findByLabelText(/Çalışma ve Sınav Notları/i);
    fireEvent.change(notesArea, {
      target: { value: "Güncellenmiş vize çalışma notu" },
    });

    fireEvent.click(screen.getByRole("button", { name: /İlerlemeyi Kaydet/i }));

    await waitFor(() => {
      expect(
        screen.getByText("Güncellenmiş vize çalışma notu"),
      ).toBeInTheDocument();
    });
  });

  it("bir dersi silme onayını vererek listeden kaldırır", async () => {
    render(<StudyHubDashboard initialCourses={INITIAL_COURSES} />);

    const deleteBtn = screen.getByRole("button", {
      name: /Algoritma Analizi ve Tasarımı dersini sil/i,
    });
    fireEvent.click(deleteBtn);

    const confirmBtn = await screen.findByRole("button", {
      name: /Evet, Sil/i,
    });
    fireEvent.click(confirmBtn);

    await waitFor(() => {
      expect(
        screen.queryByText("Algoritma Analizi ve Tasarımı"),
      ).not.toBeInTheDocument();
    });
  });

  it("eşleşmeyen bir arama yapıldığında boş durum mesajını gösterir", async () => {
    render(<StudyHubDashboard initialCourses={INITIAL_COURSES} />);

    const searchInput = screen.getByPlaceholderText(/Ders adı veya kodu ara/i);
    fireEvent.change(searchInput, { target: { value: "OlmayanDers999" } });

    await waitFor(() => {
      expect(
        screen.getByText("Arama kriterine uygun mühendislik dersi bulunamadı."),
      ).toBeInTheDocument();
    });
  });
});
