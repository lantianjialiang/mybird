import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
for (const path of [
  'birds/',
  'birds/xi-que/',
  'sites/',
  'sites/olympic-forest-park/',
  'identify/',
  'start/gear/',
  'birds/dai-sheng/',
]) {
  test(path, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('./' + path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      360,
    );
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(
      violations
        .filter((v) => ['critical', 'serious'].includes(v.impact || ''))
        .map((v) => [v.id, v.nodes[0].failureSummary]),
    ).toEqual([]);
  });
}
test('主题与键盘', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.locator('#theme').selectOption('dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.locator('#theme').selectOption('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});
