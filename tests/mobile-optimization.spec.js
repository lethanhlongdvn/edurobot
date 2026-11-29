import { test, expect } from '@playwright/test';

test.describe('EduRobot Mobile Student Experience (375x667)', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('Home dashboard fits 375px width, shows compact cards, and avoids FAB/bottom-nav overlap', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('body')).toHaveClass(/mobile-mode/);
    await expect(page.locator('#dashboard-lesson-list')).toBeVisible();
    await expect(page.locator('#mobile-bottom-nav')).toBeVisible();
    await expect(page.locator('#dashboard-mistake-card')).toBeVisible();
    await expect(page.locator('#edurobot-floating-group')).toBeVisible();

    const layout = await page.evaluate(() => {
      const nav = document.getElementById('mobile-bottom-nav').getBoundingClientRect();
      const fab = document.getElementById('edurobot-floating-group').getBoundingClientRect();
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        navTop: nav.top,
        fabBottom: fab.bottom,
      };
    });

    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.innerWidth + 1);
    expect(layout.fabBottom).toBeLessThanOrEqual(layout.navTop + 1);
  });

  test('Math Lesson 1 renders compact tabs, touch-friendly quiz options, and zero horizontal overflow', async ({ page }) => {
    await page.goto('/#/lesson/math/1');
    await expect(page.locator('#lesson-study-container')).toBeVisible({ timeout: 10000 });

    const studyMetrics = await page.evaluate(() => {
      const tabsBar = document.querySelector('.lesson-tabs-bar')?.getBoundingClientRect();
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        tabsHeight: tabsBar ? tabsBar.height : 0,
      };
    });
    expect(studyMetrics.scrollWidth).toBeLessThanOrEqual(studyMetrics.innerWidth + 1);
    expect(studyMetrics.tabsHeight).toBeGreaterThan(0);
    expect(studyMetrics.tabsHeight).toBeLessThanOrEqual(72);

    await page.click('#tab-practice');
    await expect(page.locator('#lesson-practice-container')).toBeVisible({ timeout: 10000 });
    const practiceOverflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(practiceOverflow.scrollWidth).toBeLessThanOrEqual(practiceOverflow.innerWidth + 1);

    await page.click('#tab-quiz');
    const firstOpt = page.locator('.quiz-opt-btn').first();
    await expect(firstOpt).toBeVisible({ timeout: 10000 });

    const quizMetrics = await page.evaluate(() => {
      const opt = document.querySelector('.quiz-opt-btn')?.getBoundingClientRect();
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        optHeight: opt ? opt.height : 0,
        optRight: opt ? opt.right : 0,
      };
    });
    expect(quizMetrics.scrollWidth).toBeLessThanOrEqual(quizMetrics.innerWidth + 1);
    expect(quizMetrics.optHeight).toBeGreaterThanOrEqual(48);
    expect(quizMetrics.optRight).toBeLessThanOrEqual(quizMetrics.innerWidth + 1);
  });

  test('Vietnamese Lesson 1 has zero horizontal overflow on Study and Practice tabs', async ({ page }) => {
    await page.goto('/#/lesson/vietnamese/1');
    await expect(page.locator('#lesson-study-container')).toBeVisible({ timeout: 10000 });

    const studyMetrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(studyMetrics.scrollWidth).toBeLessThanOrEqual(studyMetrics.innerWidth + 1);

    await page.click('#tab-practice');
    await expect(page.locator('#lesson-practice-container')).toBeVisible({ timeout: 10000 });
    const practiceMetrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(practiceMetrics.scrollWidth).toBeLessThanOrEqual(practiceMetrics.innerWidth + 1);
  });

  test('Student Auth page prevents iOS input zoom (>=16px) and disables username autocapitalize', async ({ page }) => {
    await page.goto('/pages/auth.html');
    const usernameInput = page.locator('#login-student-username');
    await expect(usernameInput).toBeVisible();
    await expect(usernameInput).toHaveAttribute('autocapitalize', 'none');

    const metrics = await page.evaluate(() => {
      const inp = document.getElementById('login-student-username');
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        fontSize: parseFloat(window.getComputedStyle(inp).fontSize),
      };
    });
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth + 1);
    expect(metrics.fontSize).toBeGreaterThanOrEqual(16);
  });
});
