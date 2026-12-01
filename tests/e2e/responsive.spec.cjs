const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://kimyeong-works.github.io/';
const devices = [
  { name: 'desktop-1440', width: 1440, height: 1000 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
];

const diagnosticsByPage = new WeakMap();

test.describe('deployed portfolio responsive E2E', () => {
  test.setTimeout(90000);

  test.beforeEach(async ({ page }) => {
    const diagnostics = {
      consoleErrors: [],
      pageErrors: [],
      failedRequests: [],
      canceledRequests: [],
      badResponses: [],
    };
    diagnosticsByPage.set(page, diagnostics);
    page.on('console', (message) => {
      if (message.type() === 'error') diagnostics.consoleErrors.push(message.text());
    });
    page.on('pageerror', (error) => diagnostics.pageErrors.push(error.message));
    page.on('requestfailed', (request) => {
      const failure = {
        url: request.url(),
        error: request.failure()?.errorText || 'request failed',
      };
      if (failure.error === 'net::ERR_ABORTED') diagnostics.canceledRequests.push(failure);
      else diagnostics.failedRequests.push(failure);
    });
    page.on('response', (response) => {
      if (response.status() >= 400) {
        diagnostics.badResponses.push({ status: response.status(), url: response.url() });
      }
    });
  });

  test.afterEach(async ({ page }, testInfo) => {
    const diagnostics = diagnosticsByPage.get(page);
    if (!diagnostics) return;
    await testInfo.attach('browser-diagnostics.json', {
      body: Buffer.from(JSON.stringify(diagnostics, null, 2)),
      contentType: 'application/json',
    });
    expect(diagnostics.pageErrors, 'uncaught browser exceptions').toEqual([]);
    expect(diagnostics.consoleErrors, 'browser console errors').toEqual([]);
    expect(diagnostics.failedRequests, 'failed network requests').toEqual([]);
    expect(diagnostics.badResponses, 'HTTP responses >= 400').toEqual([]);
  });

  for (const device of devices) {
    test(`${device.name}: layout, screenshots, and interactions`, async ({ page, context }) => {
      await page.setViewportSize({ width: device.width, height: device.height });
      await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE_URL });

      const response = await page.goto(BASE_URL, { waitUntil: 'networkidle' });
      expect(response?.status(), 'deployed URL HTTP status').toBe(200);
      await expect(page).toHaveTitle(/KIM YEONG/i);
      await expect(page.getByRole('heading', { level: 1, name: 'KIM YEONG' })).toBeVisible();
      await expect(page.getByRole('heading', { name: 'WORKS' })).toBeAttached();

      await page.waitForFunction(() =>
        Array.from(document.images).every((image) => image.complete && image.naturalWidth > 0)
      );
      await page.evaluate(() => document.fonts.ready);
      await page.locator('#contact').scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect(page.getByRole('heading', { level: 1, name: 'KIM YEONG' })).toBeVisible();

      const screenshotPath = `artifacts/screenshots/${device.name}-home-full.png`;
      await page.screenshot({ path: screenshotPath, fullPage: true, animations: 'disabled' });
      await test.info().attach(`${device.name}-home-full`, {
        path: screenshotPath,
        contentType: 'image/png',
      });

      const layout = await page.evaluate(() => {
        const headings = [...document.querySelectorAll('h1,h2,h3')].filter((element) => {
          const rect = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden';
        });
        const clippedHeadings = headings
          .filter((element) => {
            const style = getComputedStyle(element);
            const hasOverflow = element.scrollWidth > element.clientWidth + 1 ||
              element.scrollHeight > element.clientHeight + 1;
            const clipsContent = ['hidden', 'clip'].includes(style.overflowX) ||
              ['hidden', 'clip'].includes(style.overflowY);
            const truncatesText = style.textOverflow === 'ellipsis' ||
              Number(style.webkitLineClamp) > 0;
            return hasOverflow && (clipsContent || truncatesText);
          })
          .map((element) => element.textContent?.trim());
        const controls = [...document.querySelectorAll('header a, header button')].filter((element) => {
          const rect = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden';
        });
        const headerOverlaps = [];
        for (let i = 0; i < controls.length; i += 1) {
          for (let j = i + 1; j < controls.length; j += 1) {
            if (controls[i].contains(controls[j]) || controls[j].contains(controls[i])) continue;
            const a = controls[i].getBoundingClientRect();
            const b = controls[j].getBoundingClientRect();
            const overlapWidth = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const overlapHeight = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (overlapWidth > 1 && overlapHeight > 1) {
              headerOverlaps.push([
                controls[i].textContent?.trim() || controls[i].getAttribute('aria-label'),
                controls[j].textContent?.trim() || controls[j].getAttribute('aria-label'),
              ]);
            }
          }
        }
        return {
          viewportWidth: window.innerWidth,
          documentWidth: document.documentElement.scrollWidth,
          bodyWidth: document.body.scrollWidth,
          clippedHeadings,
          headerOverlaps,
          images: [...document.images].map((image) => ({
            alt: image.alt,
            complete: image.complete,
            naturalWidth: image.naturalWidth,
          })),
          emptyLinks: [...document.querySelectorAll('a')].filter((link) => !link.href).length,
          brokenHashLinks: [...document.querySelectorAll('a[href^="#"]')]
            .map((link) => link.getAttribute('href'))
            .filter((hash) => hash.length > 1 && !document.querySelector(hash)),
        };
      });

      expect(layout.documentWidth, 'document horizontal overflow').toBeLessThanOrEqual(device.width + 1);
      expect(layout.bodyWidth, 'body horizontal overflow').toBeLessThanOrEqual(device.width + 1);
      expect(layout.clippedHeadings, 'clipped headings').toEqual([]);
      expect(layout.headerOverlaps, 'overlapping header controls').toEqual([]);
      expect(layout.images.length, 'homepage project images').toBeGreaterThan(0);
      expect(layout.images.every((image) => image.complete && image.naturalWidth > 0), 'broken homepage images').toBe(true);
      expect(layout.emptyLinks, 'links without destinations').toBe(0);
      expect(layout.brokenHashLinks, 'internal links without matching sections').toEqual([]);

      if (device.width < 768) {
        await page.getByRole('button', { name: 'Open menu' }).click();
        const mobileNav = page.getByRole('navigation', { name: 'Mobile Navigation' });
        await expect(mobileNav).toBeVisible();
        await mobileNav.getByRole('link', { name: 'WORKS', exact: true }).click();
        await expect(page).toHaveURL(/#works$/);
        await expect(page.getByRole('navigation', { name: 'Mobile Navigation' })).toHaveCount(0);
      } else {
        const primaryNav = page.getByRole('navigation', { name: 'Primary Navigation' });
        await expect(primaryNav).toBeVisible();
        await primaryNav.getByRole('link', { name: 'WORKS', exact: true }).click();
        await expect(page).toHaveURL(/#works$/);
      }

      const projectCard = page.getByRole('button', { name: /Brand Beacon/ });
      await projectCard.click();
      await expect(page).toHaveURL(/#brand-beacon$/);
      await expect(page.getByRole('heading', { name: 'Brand Beacon', exact: true })).toBeVisible();
      await expect(page.getByText('1 / 6', { exact: true })).toBeVisible();

      const projectLinks = await page.locator('a').evaluateAll((links) =>
        links.map((link) => ({ text: link.textContent?.trim(), href: link.href }))
      );
      expect(projectLinks.some((link) => link.href.startsWith('https://github.com/'))).toBe(true);
      expect(projectLinks.some((link) => link.href.startsWith('https://youtu.be/'))).toBe(true);

      const detailImage = page.locator('#project-gallery-section img').first();
      await expect.poll(() => detailImage.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
      await page.getByRole('button', { name: 'Next slide' }).click();
      await expect(page.getByText('2 / 6', { exact: true })).toBeVisible();
      await page.getByRole('button', { name: 'Previous slide' }).click();
      await expect(page.getByText('1 / 6', { exact: true })).toBeVisible();

      const detailScreenshotPath = `artifacts/screenshots/${device.name}-brand-beacon-full.png`;
      await page.screenshot({ path: detailScreenshotPath, fullPage: true, animations: 'disabled' });
      await test.info().attach(`${device.name}-brand-beacon-full`, {
        path: detailScreenshotPath,
        contentType: 'image/png',
      });

      await page.getByRole('button', { name: '확대해서 보기' }).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.getByRole('button', { name: '닫기' }).click();
      await expect(page.getByRole('dialog')).toHaveCount(0);

      await page.getByRole('button', { name: /NEXT/ }).click();
      await expect(page).toHaveURL(/#mallang$/);
      await expect(page.getByRole('heading', { name: '말랑말랑', exact: true })).toBeVisible();
      await expect(page.getByText('1 / 4', { exact: true })).toBeVisible();
      await expect.poll(() => page.locator('#project-gallery-section img').first().evaluate((image) => image.naturalWidth))
        .toBeGreaterThan(0);
      await page.getByRole('button', { name: /WORKS/ }).click();
      await expect(page).toHaveURL(/#works$/);

      if (device.width < 768) {
        await page.getByRole('button', { name: 'Open menu' }).click();
        const mobileNav = page.getByRole('navigation', { name: 'Mobile Navigation' });
        await mobileNav.getByRole('link', { name: 'ABOUT', exact: true }).click();
      } else {
        await page.getByRole('navigation', { name: 'Primary Navigation' })
          .getByRole('link', { name: 'ABOUT', exact: true }).click();
      }
      await expect(page).toHaveURL(/#about$/);

      if (device.width < 768) {
        await page.getByRole('button', { name: 'Open menu' }).click();
        const mobileNav = page.getByRole('navigation', { name: 'Mobile Navigation' });
        await mobileNav.getByRole('link', { name: 'CONTACT', exact: true }).click();
      } else {
        await page.getByRole('navigation', { name: 'Primary Navigation' })
          .getByRole('link', { name: 'CONTACT', exact: true }).click();
      }
      await expect(page).toHaveURL(/#contact$/);
      await expect(page.getByRole('link', { name: /kimyeong\.kr@gmail\.com/ }))
        .toHaveAttribute('href', /^mailto:/);
      await page.getByRole('button', { name: '이메일 복사' }).click();
      await expect(page.getByRole('status')).toHaveText('복사 완료');

    });
  }
});
