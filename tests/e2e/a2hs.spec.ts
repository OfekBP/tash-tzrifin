// הכפתור ״הוספה למסך הבית״ מוצג רק למי שפתח את האתר בדפדפן רגיל בטלפון, ולא כשפתח אותו מהמסך הבית.
import { base as test, expect } from './helpers';

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1';
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36';
const DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

const buttons = ['', 'rights/', 'guides/'];

test.describe('כפתור הוספה למסך הבית', () => {
  for (const [name, ua] of [['אייפון', IPHONE], ['אנדרואיד', ANDROID]] as const) {
    for (const path of buttons) {
      test(`${name}, דפדפן רגיל: מוצג (${path || 'בית'})`, async ({ browser }) => {
        const ctx = await browser.newContext({ userAgent: ua, viewport: { width: 375, height: 812 } });
        const page = await ctx.newPage();
        await page.goto(`/tash-tzrifin/${path}`);
        await expect(page.locator('.a2hs-chip, .a2hs-btn')).toBeVisible();
        await ctx.close();
      });
    }
  }

  test('אייפון: נפתח מהמסך הבית (navigator.standalone): לא מוצג', async ({ browser }) => {
    const ctx = await browser.newContext({ userAgent: IPHONE, viewport: { width: 375, height: 812 } });
    await ctx.addInitScript(() => Object.defineProperty(navigator, 'standalone', { value: true }));
    const page = await ctx.newPage();
    for (const path of buttons) {
      await page.goto(`/tash-tzrifin/${path}`);
      await page.waitForTimeout(400);
      await expect(page.locator('.a2hs-chip, .a2hs-btn')).toBeHidden();
    }
    await ctx.close();
  });

  test('אנדרואיד: נפתח כאפליקציה (display-mode: standalone): לא מוצג', async ({ browser }) => {
    const ctx = await browser.newContext({ userAgent: ANDROID, viewport: { width: 375, height: 812 } });
    await ctx.addInitScript(() => {
      const orig = window.matchMedia.bind(window);
      window.matchMedia = (q: string) => (q.includes('display-mode: standalone') ? ({ ...orig('all'), matches: true, media: q }) as MediaQueryList : orig(q));
    });
    const page = await ctx.newPage();
    for (const path of buttons) {
      await page.goto(`/tash-tzrifin/${path}`);
      await page.waitForTimeout(400);
      await expect(page.locator('.a2hs-chip, .a2hs-btn')).toBeHidden();
    }
    await ctx.close();
  });

  test('אנדרואיד: האפליקציה כבר מותקנת (getInstalledRelatedApps): לא מוצג', async ({ browser }) => {
    const ctx = await browser.newContext({ userAgent: ANDROID, viewport: { width: 375, height: 812 } });
    await ctx.addInitScript(() => Object.defineProperty(navigator, 'getInstalledRelatedApps', { value: async () => [{ platform: 'webapp' }] }));
    const page = await ctx.newPage();
    await page.goto('/tash-tzrifin/');
    await page.waitForTimeout(400);
    await expect(page.locator('.a2hs-chip')).toBeHidden();
    await ctx.close();
  });

  test('אחרי ״לא להציג שוב״: לא מוצג יותר', async ({ browser }) => {
    const ctx = await browser.newContext({ userAgent: ANDROID, viewport: { width: 375, height: 812 } });
    const page = await ctx.newPage();
    await page.goto('/tash-tzrifin/');
    await page.locator('.a2hs-chip').click();
    await page.locator('.tour-extra').click();
    await expect(page.locator('.a2hs-chip')).toBeHidden();
    await page.reload();
    await page.waitForTimeout(400);
    await expect(page.locator('.a2hs-chip')).toBeHidden();
    await ctx.close();
  });

  test('מחשב: לא מוצג', async ({ browser }) => {
    const ctx = await browser.newContext({ userAgent: DESKTOP, viewport: { width: 1200, height: 800 } });
    const page = await ctx.newPage();
    await page.goto('/tash-tzrifin/');
    await page.waitForTimeout(400);
    await expect(page.locator('.a2hs-chip, .a2hs-btn')).toBeHidden();
    await ctx.close();
  });
});
