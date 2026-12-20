import { test, expect } from '@playwright/test';
test('中文搜索', async ({ page }) => {
  await page.goto('./');
  await page.locator('#search-open').click();
  for (const q of ['北红尾鸲', '红尾', '湿地', '望远镜']) {
    await page.locator('#searchbox input').fill(q);
    await expect(page.locator('.pagefind-ui__result').filter({ hasText: q }).first()).toBeVisible({
      timeout: 4000,
    });
  }
});
