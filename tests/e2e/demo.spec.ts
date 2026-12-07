import { test, expect } from '@playwright/test';
test('dashboard, filtering and booking wizard work', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Warehouse overview' }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'New appointment' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Appointment date').fill('2026-12-08');
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByLabel('Appointment date')).toHaveValue('2026-12-08');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Confirm demo booking' }).click();
  await expect(
    page.getByText('Your sample appointment is on the schedule.'),
  ).toBeVisible();
  await page
    .getByRole('link', { name: 'View appointments', exact: true })
    .click();
  await page.getByLabel('Search appointments').fill('Demo driver');
  await expect(page.getByRole('cell', { name: /Demo driver/ })).toBeVisible();
});
test('mobile navigation and theme control', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Toggle navigation' }).click();
  await page.getByRole('link', { name: 'My vehicles', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'My vehicles' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Toggle color theme' }).click();
  await expect(page.locator('.app')).toHaveClass('app dark');
});
test('remaining routes render without runtime errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const [path, heading] of [
    ['/docks', 'Dock management'],
    ['/queue', 'Truck queue'],
    ['/analytics', 'Analytics'],
    ['/warehouses', 'Find your next destination'],
    ['/driver', 'A smoother day starts here.'],
    ['/notifications', 'Notifications'],
    ['/settings', 'Settings & access'],
    ['/login', 'Authentication preview'],
  ]) {
    await page.goto(path);
    await expect(
      page.getByRole('heading', { name: heading, exact: true }),
    ).toBeVisible();
  }
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Warehouse overview' }),
  ).toBeVisible();
  await page.screenshot({
    path: 'test-results/desktop-overview.png',
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({
    path: 'test-results/mobile-overview.png',
    fullPage: true,
  });
  expect(errors).toEqual([]);
});
