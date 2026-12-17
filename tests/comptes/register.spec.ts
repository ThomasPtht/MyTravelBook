import { test, expect } from "@playwright/test";

test("CT-CMP-001 - Affichage de la page d'inscription", async ({ page }) => {
  await page.goto("/register");

  await expect(
    page.getByRole("heading", { name: "Join My Travel Book !" }),
  ).toBeVisible();
  await expect(page.getByLabel("Username")).toBeVisible();
  await expect(page.getByLabel("Email")).toBeVisible();
  await expect(page.getByLabel("Password")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Create account" }),
  ).toBeVisible();
});

test("CT-CMP-002 — Inscription valide @smoke", async ({ page }) => {
  const unique = Date.now();

  await page.goto("/register");

  await page.getByLabel("Username").fill(`playwright${unique}`);
  await page.getByLabel("Email").fill(`playwright${unique}@gmail.com`);
  await page.getByLabel("Password").fill("Test123!");
  await page.getByRole("button", { name: "Create account" }).click();

  // Fail quickly if the registration failed
  await expect(
    page.getByText("Registration successful! You can now log in."),
  ).toBeVisible({ timeout: 15_000 });
});

test("CT-CMP-006 — Email mal formaté", async ({ page }) => {
  await page.goto("/register");

  await page.getByLabel("Username").fill("test");
  await page.getByLabel("Email").fill("FakeEmail");
  await page.getByLabel("Password").fill("Test123!");
  await page.getByRole("button", { name: "Create account" }).click();

  // Fail quickly if the registration failed
  await expect(
    page.getByText("Please enter a valid email address"),
  ).toHaveCount(1);
});
