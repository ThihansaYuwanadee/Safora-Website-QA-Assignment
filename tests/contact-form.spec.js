const { test, expect } = require('@playwright/test');

test.describe('Safora Contact Form', () => {

  test('Submit form with valid data', async ({ page }) => {

    await page.goto('https://safora.se/en/contact.html');

    await page.getByPlaceholder('Your Name')
      .fill('Thihansa Yuwanadee');

    await page.getByPlaceholder('Email Address')
      .fill('thihansa.yuwanadee@gmail.com');

    await page.getByPlaceholder('Phone Number')
      .fill('+94771234567');

    await page.locator('textarea')
      .fill('QA Engineering Intern Assignment Test');

    await page.getByRole('button', {
      name: /send message/i
    }).click();

    // Adjust after checking actual site behavior
    await page.waitForTimeout(3000);

    // Example verification
    await expect(page).toHaveURL(/contact/);
  });

  test('Verify validation when fields are empty', async ({ page }) => {

    await page.goto('https://safora.se/en/contact.html');

    await page.getByRole('button', {
      name: /send message/i
    }).click();

    const emailField =
      page.getByPlaceholder('Email Address');

    await expect(emailField).toBeVisible();
  });

});