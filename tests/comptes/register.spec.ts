import { test, expect } from "@playwright/test";

test("register with valid credentials", async ({ page }) => {
  await page.goto("/register");

  await page.getByLabel("Username").fill("test");
  await page.getByLabel("Email").fill("test@gmail.com");
  await page.getByLabel("Password").fill("Test123!");
  await page.getByRole("button", { name: "Create account" }).click();

  // Fail quickly if the registration failed
  await expect(page.getByText("Registration failed")).toHaveCount(0);
});

test("register with format invalid email", async ({ page }) => {
  await page.goto("/register");

  await page.getByLabel("Username").fill("test");
  await page.getByLabel("Email").fill("FakeEmail");
  await page.getByLabel("Password").fill("Test123!");
  await page.getByRole("button", { name: "Create account" }).click();

  // Fail quickly if the registration failed
  await expect(page.getByText("Please enter a valid email address")).toHaveCount(1);
});
