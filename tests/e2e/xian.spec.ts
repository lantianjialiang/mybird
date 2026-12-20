import { expect, test } from '@playwright/test';
test('西安地点优先，季节页展示本地来源及鸟种', async ({ page }) => {
  await page.goto('./sites/');
  const xian = page.locator('#xian');
  await expect(xian.getByRole('link', { name: /浐灞国家湿地公园/ })).toBeVisible();
  await xian.getByRole('link', { name: '查看西安观鸟日历' }).click();
  await page.locator('#xian').getByRole('link', { name: '12 月', exact: true }).click();
  const month = page.locator('#xian');
  await expect(month.getByRole('link', { name: /^绿头鸭 / })).toBeVisible();
  await month.getByRole('link', { name: /浐灞国家湿地公园/ }).click();
  await expect(page.getByRole('link', { name: /国家林业和草原局/ })).toBeVisible();
});
test('喜鹊详情加载本地照片并显示署名', async ({ page }) => {
  await page.goto('./birds/xi-que/');
  const photo = page.getByRole('img', { name: /停在枝头的喜鹊/ });
  await expect(photo).toBeVisible();
  await expect
    .poll(() => photo.evaluate((el: HTMLImageElement) => el.naturalWidth))
    .toBeGreaterThan(0);
  await expect(page.getByText(/Daniel Case/).first()).toBeVisible();
});
