import { test, expect } from '@playwright/test';
test('首页本月八种与生境链接', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('./');
  await expect(page.locator('#local .bird')).toHaveCount(8);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await page.getByRole('link', { name: '湿地 →', exact: true }).click();
  await page.locator('#open').click();
  await expect(page.getByLabel('湿地', { exact: true })).toBeChecked();
  await page.keyboard.press('Escape');
  await expect(page.locator('#open')).toBeFocused();
});
test('冬季橙红色候选与重置', async ({ page }) => {
  await page.goto('./identify/');
  await page.locator('[name=month]').selectOption('12');
  await page.locator('[name=habitat]').selectOption('城市公园');
  for (const color of ['橙', '红']) await page.getByLabel(color, { exact: true }).check();
  await expect(page.getByRole('link', { name: '北红尾鸲', exact: true })).toBeVisible();
  await page.getByText('清空条件').click();
  await expect(page.locator('#msg')).toContainText('至少选择');
});
test('无脚本时保留图鉴及月份入口', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto('./');
  await expect(page.locator('#months a')).toHaveCount(12);
  await page.goto('./birds/');
  expect(await page.locator('.bird').count()).toBeGreaterThanOrEqual(52);
  await page.close();
});
