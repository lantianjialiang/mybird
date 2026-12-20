import { test, expect } from '@playwright/test';
test('冬候鸟与湿地可复现', async ({ page }) => {
  await page.goto('./birds/');
  const data = await (await page.request.get('./birds-index.json')).json();
  const count = data.filter(
    (b: { status: string[]; habitats: string[] }) =>
      b.status.includes('W') && b.habitats.includes('湿地'),
  ).length;
  await page.getByLabel('冬候鸟').check();
  await page.getByLabel('湿地', { exact: true }).check();
  await expect(page.locator('.bird:visible')).toHaveCount(count);
  await page.reload();
  await expect(page.getByLabel('冬候鸟')).toBeChecked();
  await expect(page.locator('.bird:visible')).toHaveCount(count);
});
