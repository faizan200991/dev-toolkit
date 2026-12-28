import vercelConfig from '../../vercel.json';
import { TOOLS } from '@/registry';

describe('Vercel routing', () => {
  it('rewrites every app route and tool route without a catch-all', () => {
    const sources = vercelConfig.rewrites.map((rewrite) => rewrite.source);
    const expectedRoutes = [
      '/',
      '/tools',
      '/about',
      '/contribute',
      '/privacy',
      ...TOOLS.map((tool) => `/tools/${tool.slug}`),
    ];

    expect([...sources].sort()).toEqual([...expectedRoutes].sort());
    expect(vercelConfig.rewrites.every((rewrite) => rewrite.destination === '/index.html')).toBe(
      true,
    );
    expect(sources).not.toContain('/(.*)');
  });
});
