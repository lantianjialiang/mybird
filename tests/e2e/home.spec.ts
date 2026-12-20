import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('预览首页可访问，且没有严重或重要的无障碍违规', async ({ page }) => {
  const response = await page.goto('./');
  expect(response?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  await expect(page).toHaveTitle(/北方观鸟指南/);

  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.filter(({ impact }) => impact === 'critical' || impact === 'serious')).toEqual(
    [],
  );
});
