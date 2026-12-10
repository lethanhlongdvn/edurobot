import { test, expect } from '@playwright/test';

test.describe('EduRobot LMS Upgrade Verification', () => {
  test('dashboard displays search input, status filter chips, and week progress bar', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#lesson-search')).toBeVisible();
    await expect(page.locator('#dashboard-week-progress')).toBeVisible();
    await expect(page.locator('#dashboard-week-progress')).toContainText('Hoàn thành');

    for (const status of ['all', 'not_started', 'in_progress', 'completed']) {
      await expect(page.locator(`[data-status-filter="${status}"]`)).toBeVisible();
    }
  });

  test('accent-insensitive search finds matching lessons across weeks and clearing restores week view', async ({ page }) => {
    await page.goto('/');
    const searchInput = page.locator('#lesson-search');
    await expect(searchInput).toBeVisible();

    const defaultCount = await page.locator('#dashboard-lesson-list .clay-card').count();
    expect(defaultCount).toBeGreaterThan(0);

    await searchInput.fill('hinh thang');
    await expect(page.locator('#dashboard-search-meta')).toBeVisible({ timeout: 3000 });
    const searchResultText = await page.locator('#dashboard-lesson-list').innerText();
    expect(searchResultText.toLowerCase()).toContain('hình thang');

    await searchInput.fill('');
    await expect(page.locator('#dashboard-search-meta')).toBeHidden({ timeout: 3000 });
    const restoredCount = await page.locator('#dashboard-lesson-list .clay-card').count();
    expect(restoredCount).toBe(defaultCount);
  });

  test('ProgressService updates card badge, week progress bar, and Continue Learning card across reload', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#dashboard-lesson-list')).toBeVisible();

    const firstLessonPeriod = await page.evaluate(() => {
      const list = window.lessons?.math || [];
      const first = list.find(l => !l.hidden && parseInt(l.week) === window.router.currentWeek) || list[0];
      const period = String(first.period || first.id);
      window.ProgressService.setLastVisited({
        subject: 'math',
        week: first.week,
        period,
        title: first.title
      });
      window.ProgressService.markStudyDone('math', period);
      window.ProgressService.recordPractice('math', period, 100);
      window.ProgressService.recordQuiz('math', period, 90);
      return period;
    });

    await page.reload();
    await expect(page.locator('#dashboard-continue-card')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('#dashboard-continue-card')).toContainText(`Tiết ${firstLessonPeriod}`);
    await expect(page.locator('#dashboard-lesson-list')).toContainText('Hoàn thành');
    await expect(page.locator('#dashboard-week-progress')).not.toContainText('Hoàn thành 0/');
  });

  test('auth hardening blocks localStorage.userRole spoofing when logged out', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('userRole', 'admin');
      localStorage.setItem('userApproved', 'true');
    });
    await page.reload();
    await expect(page.locator('#dashboard-lesson-list')).toBeVisible();

    const authState = await page.evaluate(() => ({
      isAdmin: window.router.isAdmin(),
      isStaffVerified: window.router.isStaffVerified(),
      teacherControlsHidden: document.getElementById('teacher-mode-controls')?.classList.contains('hidden')
    }));

    expect(authState.isAdmin).toBe(false);
    expect(authState.isStaffVerified).toBe(false);
    expect(authState.teacherControlsHidden).toBe(true);
  });

  test('LessonMetaService.isSafeAttachmentUrl accepts safe URLs and rejects javascript:', async ({ page }) => {
    await page.goto('/');
    const results = await page.evaluate(() => ({
      httpsOk: window.LessonMetaService.isSafeAttachmentUrl('https://example.com/worksheet.pdf'),
      relOk: window.LessonMetaService.isSafeAttachmentUrl('/docs/phieu-bai-tap.pdf'),
      jsBlocked: window.LessonMetaService.isSafeAttachmentUrl('javascript:alert(1)'),
      dataBlocked: window.LessonMetaService.isSafeAttachmentUrl('data:text/html,<script>alert(1)</script>')
    }));

    expect(results.httpsOk).toBe(true);
    expect(results.relOk).toBe(true);
    expect(results.jsBlocked).toBe(false);
    expect(results.dataBlocked).toBe(false);
  });

  test('Vietnamese Lesson 95 XEM TRANH opens full image zoom modal instead of broken math feedback modal', async ({ page }) => {
    await page.goto('/#/lesson/vietnamese/95-96');
    await expect(page.locator('#lesson-study-container')).toBeVisible({ timeout: 10000 });

    const xemTranhCard = page.locator('#lesson-study-container [onclick*="openZoom"]').first();
    await expect(xemTranhCard).toBeVisible();
    await xemTranhCard.click();

    await expect(page.locator('#edu-zoom-modal')).toBeVisible();
    const zoomImg = page.locator('#edu-zoom-img');
    await expect(zoomImg).toBeVisible();
    await expect(zoomImg).toHaveAttribute('src', /assets\/images\/tiengviet_5_1\/95-96\/127\.png/);
    await expect.poll(async () => zoomImg.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);

    const mathModalVisible = await page.locator('#math-modal-overlay').isVisible().catch(() => false);
    expect(mathModalVisible).toBe(false);
  });

  test('solution buttons ("Hiện bài giải") are only visible and functional for verified teachers', async ({ page }) => {
    await page.goto('/#/lesson/math/66');
    await expect(page.locator('#tab-practice')).toBeVisible({ timeout: 10000 });
    await page.locator('#tab-practice').click();
    await expect(page.locator('#lesson-practice-container')).toBeVisible({ timeout: 10000 });

    const solBtns = page.locator('.teacher-only-solution-btn');
    await expect.poll(async () => solBtns.count()).toBeGreaterThan(0);

    // 1. Logged out / student: button and solution panel are hidden, toggleSolution is blocked
    await expect(solBtns.first()).toBeHidden();
    await page.evaluate(() => {
      if (typeof window.toggleSolution === 'function') {
        window.toggleSolution('sol-66-bt1');
      }
    });
    await expect(page.locator('#sol-66-bt1')).toBeHidden();

    // 2. localStorage spoofing does NOT reveal solution buttons
    await page.evaluate(() => {
      localStorage.setItem('userRole', 'teacher');
      localStorage.setItem('userApproved', 'true');
      if (window.router && typeof window.router.updateTeacherModeUI === 'function') {
        window.router.updateTeacherModeUI();
      }
    });
    await expect(solBtns.first()).toBeHidden();

    // 3. Verified teacher in active teacher mode: button is visible and toggles solution
    await page.evaluate(() => {
      window.router.setVerifiedAuth('teacher', true);
    });
    await expect(page.locator('body')).toHaveClass(/is-teacher-mode/);
    await expect(solBtns.first()).toBeVisible();
    await solBtns.first().click();
    await expect(page.locator('#sol-66-bt1')).toBeVisible();

    // 4. Switching to "Xem như HS" preview mode hides solution buttons again
    await page.evaluate(() => {
      window.router.toggleTeacherPreviewMode();
    });
    await expect(page.locator('#tab-practice')).toBeVisible({ timeout: 10000 });
    await page.locator('#tab-practice').click();
    await expect(page.locator('#lesson-practice-container')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('.teacher-only-solution-btn').first()).toBeHidden();
  });
});
