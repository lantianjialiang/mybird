import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it('默认在本地根路径生成带尾斜杠的静态站点', async () => {
  vi.stubEnv('SITE_URL', undefined);
  vi.stubEnv('BASE_PATH', undefined);
  const { default: config } = await import('../../astro.config.mjs');
  expect(config).toMatchObject({
    site: 'http://localhost:4321',
    base: '/',
    output: 'static',
    trailingSlash: 'always',
  });
});

it('接受部署域名和仓库子路径', async () => {
  vi.stubEnv('SITE_URL', 'https://example.test');
  vi.stubEnv('BASE_PATH', '/mybird');
  const { default: config } = await import('../../astro.config.mjs');
  expect(config).toMatchObject({ site: 'https://example.test', base: '/mybird' });
});
