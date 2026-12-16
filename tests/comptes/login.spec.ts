import { test, expect } from "@playwright/test";



test("CT-CMP-016 — Connexion avec des identifiants valides @smoke", async ({
  page,
}) => {
  await page.goto("/login");

  await page.getByLabel("Email").fill("test@gmail.com");
  await page.getByLabel("Password").fill("Test123!");
  await page.getByRole("button", { name: "Sign In" }).click();

  // Fail quickly if the login failed
  await expect(page.getByText("Login failed")).toHaveCount(0);

  await expect(page).toHaveURL("/", { timeout: 15_000 });
});
