import { test, expect } from '@playwright/test';

test.describe('AI Studio App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display the main title and description', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'AI Studio' })
    ).toBeVisible();
    await expect(
      page.getByText('Transform your images with AI-powered creativity')
    ).toBeVisible();
  });

  test('should have image upload section', async ({ page }) => {
    await expect(page.getByText('Click to upload')).toBeVisible();
    await expect(page.getByText('PNG, JPG up to 10MB')).toBeVisible();

    const fileInput = page.getByLabel('Upload image file');
    await expect(fileInput).toBeVisible();
  });

  test('should have prompt input field', async ({ page }) => {
    const promptInput = page.getByRole('textbox', { name: /prompt/i });
    await expect(promptInput).toBeVisible();

    await promptInput.fill('Transform this image into a vintage style');
    await expect(promptInput).toHaveValue(
      'Transform this image into a vintage style'
    );
  });

  test('should have style selector with options', async ({ page }) => {
    const styleSelect = page.getByRole('combobox', { name: /style/i });
    await expect(styleSelect).toBeVisible();

    await expect(styleSelect).toHaveValue('Editorial');

    // Check all style options are available
    const options = await styleSelect.locator('option').allTextContents();
    expect(options).toContain('Editorial');
    expect(options).toContain('Streetwear');
    expect(options).toContain('Vintage');
  });

  test('should show preview when prompt and style are entered', async ({
    page,
  }) => {
    const promptInput = page.getByRole('textbox', { name: /prompt/i });
    await promptInput.fill('Test prompt');

    const styleSelect = page.getByRole('combobox', { name: /style/i });
    await styleSelect.selectOption('Vintage');

    // Preview should show style and prompt
    await expect(page.getByText('Vintage')).toBeVisible();
    await expect(page.getByText('Test prompt')).toBeVisible();
  });

  test('should have generate button that is initially disabled', async ({
    page,
  }) => {
    const generateButton = page.getByRole('button', { name: /generate/i });
    await expect(generateButton).toBeVisible();

    // Button should be disabled without image
    await expect(generateButton).toBeDisabled();
  });

  test('should show history section', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'History' })).toBeVisible();
    await expect(
      page.getByText('Your recent generations will appear here')
    ).toBeVisible();
  });

  test('should be keyboard navigable', async ({ page }) => {
    // Test tab navigation through key elements
    await page.keyboard.press('Tab'); // File input
    const fileInput = page.getByLabel('Upload image file');
    await expect(fileInput).toBeFocused();

    await page.keyboard.press('Tab'); // Prompt input
    const promptInput = page.getByRole('textbox', { name: /prompt/i });
    await expect(promptInput).toBeFocused();

    await page.keyboard.press('Tab'); // Style select
    const styleSelect = page.getByRole('combobox', { name: /style/i });
    await expect(styleSelect).toBeFocused();

    await page.keyboard.press('Tab'); // Generate button
    const generateButton = page.getByRole('button', { name: /generate/i });
    await expect(generateButton).toBeFocused();
  });

  test('should have proper ARIA attributes', async ({ page }) => {
    // Check for proper labeling
    const promptInput = page.getByRole('textbox', { name: /prompt/i });
    await expect(promptInput).toHaveAttribute('aria-describedby');

    const styleSelect = page.getByRole('combobox', { name: /style/i });
    await expect(styleSelect).toHaveAttribute('aria-describedby');

    const generateButton = page.getByRole('button', { name: /generate/i });
    await expect(generateButton).toHaveAttribute('aria-describedby');
  });
});
