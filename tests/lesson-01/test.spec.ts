import { test, expect  } from "@playwright/test";

test.describe("Auth", () => {
    test("Login pass", async ({ page }) => {
        await test.step("Go to login page", async () => {
            // Add your step implementation here
        });
    });
});