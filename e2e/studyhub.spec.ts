// e2e/studyhub.spec.ts
import { expect, test } from "@playwright/test";

test.describe("StudyHub E2E Kullanıcı Akışı", () => {
  test("ana sayfayı açar, yeni ders ekler ve aramada bulur", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { name: "StudyHub" })).toBeVisible();

    await page.getByRole("button", { name: /Yeni Ders Ekle/i }).click();

    await page.getByPlaceholder("Örn: BLM307").fill("BLM405");
    await page
      .getByPlaceholder("Örn: İşletim Sistemleri")
      .fill("Bilgisayar Ağları");

    await page.getByRole("button", { name: /Dersi Kaydet/i }).click();

    await expect(page.getByText("Bilgisayar Ağları")).toBeVisible();

    const searchInput = page.getByPlaceholder(/Ders adı veya kodu ara/i);
    await searchInput.fill("Bilgisayar Ağları");

    await expect(page.getByText("Bilgisayar Ağları")).toBeVisible();
  });
});
