# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: register.spec.ts >> register with invalid credentials
- Location: tests\comptes\register.spec.ts:17:1

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByText('Registration failed')
Expected: 1
Received: 0
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" getByText('Registration failed') with timeout 5000ms
  - waiting for getByText('Registration failed')
    13 × locator resolved to 0 elements
       - unexpected value "0"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - img "logo My travel book" [ref=e5]
      - heading "Join My Travel Book !" [level=1] [ref=e6]
      - paragraph [ref=e7]: Create your account to start your travel adventure!
    - generic [ref=e9]:
      - generic [ref=e10]:
        - generic [ref=e11]: Username
        - textbox "Username" [ref=e12]: test
      - generic [ref=e13]:
        - generic [ref=e14]: Email
        - textbox "Email" [active] [invalid] [ref=e15]: FakeEmail
        - paragraph [ref=e16]: Please enter a valid email address.
      - generic [ref=e17]:
        - generic [ref=e18]: Password
        - textbox "Password" [ref=e19]: Test123!
      - button "Create Account" [ref=e21]
      - generic [ref=e23]:
        - text: Already have an account?
        - link "Sign in" [ref=e24] [cursor=pointer]:
          - /url: /login
  - region "Notifications alt+T"
  - button "Open Tanstack query devtools" [ref=e75] [cursor=pointer]
  - button "Open Next.js Dev Tools" [ref=e129] [cursor=pointer]
  - alert [ref=e133]
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test("register with valid credentials", async ({ page }) => {
  4  |   await page.goto("/register");
  5  | 
  6  |   await page.getByLabel("Username").fill("test");
  7  |   await page.getByLabel("Email").fill("test@gmail.com");
  8  |   await page.getByLabel("Password").fill("Test123!");
  9  |   await page.getByRole("button", { name: "Create account" }).click();
  10 | 
  11 |   // Fail quickly if the registration failed
  12 |   await expect(page.getByText("Registration failed")).toHaveCount(0);
  13 | 
  14 | 
  15 | });
  16 | 
  17 | test("register with invalid credentials", async ({ page }) => {
  18 |   await page.goto("/register"); 
  19 | 
  20 |     await page.getByLabel("Username").fill("test"); 
  21 |     await page.getByLabel("Email").fill("FakeEmail");
  22 |     await page.getByLabel("Password").fill("Test123!"); 
  23 |     await page.getByRole("button", { name: "Create account" }).click();
  24 | 
  25 |     // Fail quickly if the registration failed  
> 26 |     await expect(page.getByText("Registration failed")).toHaveCount(1);
     |                                                         ^ Error: expect(locator).toHaveCount(expected) failed
  27 | 
  28 | })
  29 | 
```