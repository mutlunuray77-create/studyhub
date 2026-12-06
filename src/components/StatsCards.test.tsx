// src/components/StatsCards.test.tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatsCards } from "./StatsCards";
import { INITIAL_COURSES } from "@/data/initialCourses";

describe("StatsCards bileşeni", () => {
  it("ders listesine göre istatistikleri doğru hesaplar ve gösterir", () => {
    render(<StatsCards courses={INITIAL_COURSES} />);

    expect(screen.getByText("4 Ders")).toBeInTheDocument();
    expect(screen.getByText("%80")).toBeInTheDocument();
    expect(screen.getByText("24 Saat")).toBeInTheDocument();
    expect(screen.getByText("1 Ders")).toBeInTheDocument();
  });

  it("liste boş olduğunda sıfır değerlerini güvenli şekilde gösterir", () => {
    render(<StatsCards courses={[]} />);

    expect(screen.getAllByText("0 Ders")).toHaveLength(2);
    expect(screen.getByText("%0")).toBeInTheDocument();
    expect(screen.getByText("0 Saat")).toBeInTheDocument();
  });
});
