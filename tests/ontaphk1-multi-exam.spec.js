import { test, expect } from '@playwright/test';

test.describe('OntapHK1 Multi-Exam Portal (De 1, De 2 & De 3)', () => {
  test('home page renders 6 subjects with De 1, De 2 & De 3 ready (/1800) on desktop & mobile without errors or overflow', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/ontaphocky1.html');

    await expect(page.locator('#ontap-home-root article')).toHaveCount(6);
    await expect(page.locator('#ontap-home-root')).toContainText('/1800');
    await expect(page.locator('#ontap-home-root')).toContainText('/18 đề');
    await expect(page.locator('#ontap-home-root a[href="ontap-toan.html?de=de2"]')).toHaveCount(1);
    await expect(page.locator('#ontap-home-root a[href="ontap-toan.html?de=de3"]')).toHaveCount(1);
    await expect(page.locator('#home-leaderboard-section')).toContainText('Tất cả đề (3 đề)');
    await expect(page.locator('#home-leaderboard-section')).toContainText('Đề 2');
    await expect(page.locator('#home-leaderboard-section')).toContainText('Đề 3');

    const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(desktopOverflow).toBe(false);

    await page.setViewportSize({ width: 375, height: 667 });
    const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(mobileOverflow).toBe(false);

    expect(pageErrors).toEqual([]);
  });

  test('De 1 grading preserves backward-compatible localStorage key and updates home summary', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/ontap-toan.html');

    const examBar = page.locator('#exam-switcher-bar');
    await expect(examBar.locator('button[data-exam-id="de1"]')).toContainText('Đề 1');
    await expect(examBar.locator('button[data-exam-id="de2"]')).toContainText('Đề 2');
    await expect(examBar.locator('button[data-exam-id="de3"]')).toContainText('Đề 3');

    await page.locator('#btn-start-exam').click();

    await page.locator('#input-ex-1').fill('17,7');
    await page.locator('#card-ex-1 button[title="Kiểm tra Bài 1"]').click();

    await expect(page.locator('#header-score')).toHaveText('2/100');
    await expect(page.locator('#status-ex-1')).toContainText('+2 điểm');

    const saved = await page.evaluate(() => {
      const raw = localStorage.getItem('edurobot_ontaphk1_v1_toan_guest');
      return raw ? JSON.parse(raw) : null;
    });
    expect(saved).not.toBeNull();
    expect(saved.bestScore).toBe(2);
    expect(saved.answers['1']?.isCorrect).toBe(true);

    await page.goto('/ontaphocky1.html');
    await expect(page.locator('#ontap-home-root')).toContainText('2/100 đ');

    expect(pageErrors).toEqual([]);
  });

  test('Toan De 2 supports tableHtml, list fill_blanks, partial score & separate storage', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/ontap-toan.html?de=de2');
    await expect(page.locator('#header-exam-badge')).toContainText('Đề 2 • 10 câu • 100đ');

    await page.locator('#btn-start-exam').click();

    // Solve Exercise 1 (MCQ: B) -> +10 pts
    await page.locator('#card-ex-1 button[data-opt-key="B"]').click();
    await page.locator('#card-ex-1 button[title="Kiểm tra Bài 1"]').click();
    await expect(page.locator('#header-score')).toHaveText('10/100');

    // Exercise 6 (tableHtml + list fill_blanks): 1 right + 1 wrong -> partial 5/10 pts
    await expect(page.locator('#card-ex-6 table')).toBeVisible();
    await page.locator('#input-ex-6-blank-0').fill('Nghệ An');
    await page.locator('#input-ex-6-blank-1').fill('17000');
    await page.locator('#card-ex-6 button[title="Kiểm tra Bài 6"]').click();
    await expect(page.locator('#status-ex-6')).toContainText('+5/10 điểm');
    await expect(page.locator('#header-score')).toHaveText('15/100');

    // Fix blank 1 -> full 10/10 pts
    await page.locator('#input-ex-6-blank-1').fill('16000');
    await page.locator('#card-ex-6 button[title="Kiểm tra Bài 6"]').click();
    await expect(page.locator('#status-ex-6')).toContainText('+10 điểm');
    await expect(page.locator('#header-score')).toHaveText('20/100');

    // Switch to Part II and test Exercise 7 (4 numeric operations)
    await page.locator('#part-tabs button', { hasText: 'Phần II' }).click();
    await page.locator('#input-ex-7-blank-0').fill('42,45');
    await page.locator('#input-ex-7-blank-1').fill('56,84');
    await page.locator('#input-ex-7-blank-2').fill('61,37');
    await page.locator('#input-ex-7-blank-3').fill('10,4');
    await page.locator('#card-ex-7 button[title="Kiểm tra Bài 7"]').click();
    await expect(page.locator('#status-ex-7')).toContainText('+20 điểm');
    await expect(page.locator('#header-score')).toHaveText('40/100');

    const keys = await page.evaluate(() => ({
      de1: localStorage.getItem('edurobot_ontaphk1_v1_toan_guest'),
      de2: JSON.parse(localStorage.getItem('edurobot_ontaphk1_v1_toan_de2_guest') || '{}')
    }));
    expect(keys.de1).toBeNull();
    expect(keys.de2.bestScore).toBe(40);

    expect(pageErrors).toEqual([]);
  });

  test('Khoa hoc De 2 supports wordBank, match, truefalse, diagram & multi_select on mobile without overflow', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/ontap-khoahoc.html?de=de2');
    await expect(page.locator('#header-exam-badge')).toContainText('Đề 2 • 12 câu • 100đ');

    await page.locator('#btn-start-exam').click();

    // Exercise 6: fill_blanks with wordBank
    for (const w of ['thụ tinh', 'phôi', 'hạt', 'quả']) {
      await page.locator('#card-ex-6 button', { hasText: w }).first().click();
    }
    await page.locator('#card-ex-6 button[title="Kiểm tra Bài 6"]').click();
    await expect(page.locator('#status-ex-6')).toContainText('+10 điểm');

    // Exercise 7: match
    const matchCard = page.locator('#card-ex-7');
    const matchRows = matchCard.locator('div.p-3\\.5.rounded-2xl.border-2');
    await matchRows.nth(0).locator('button', { hasText: 'c' }).click();
    await matchRows.nth(1).locator('button', { hasText: 'd' }).click();
    await matchRows.nth(2).locator('button', { hasText: 'a' }).click();
    await matchRows.nth(3).locator('button', { hasText: 'b' }).click();
    await matchCard.locator('button[title="Kiểm tra Bài 7"]').click();
    await expect(page.locator('#status-ex-7')).toContainText('+10 điểm');

    // Exercise 8: truefalse
    const tfCard = page.locator('#card-ex-8');
    const tfRows = tfCard.locator('div.p-3\\.5.rounded-2xl.border-2');
    await tfRows.nth(0).locator('button', { hasText: /^Đ$/ }).click();
    await tfRows.nth(1).locator('button', { hasText: /^S$/ }).click();
    await tfRows.nth(2).locator('button', { hasText: /^S$/ }).click();
    await tfRows.nth(3).locator('button', { hasText: /^Đ$/ }).click();
    await tfCard.locator('button[title="Kiểm tra Bài 8"]').click();
    await expect(page.locator('#status-ex-8')).toContainText('+10 điểm');

    // Exercise 9: diagram
    for (const w of ['Trứng', 'Sâu bướm', 'Nhộng', 'Bướm']) {
      await page.locator('#card-ex-9').getByRole('button', { name: w, exact: true }).click();
    }
    await page.locator('#card-ex-9 button[title="Kiểm tra Bài 9"]').click();
    await expect(page.locator('#status-ex-9')).toContainText('+10 điểm');

    const overflowPart1 = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflowPart1).toBe(false);

    // Part II: multi_select
    await page.locator('#part-tabs button', { hasText: 'Phần II' }).click();
    await page.locator('#card-ex-10 button', { hasText: 'A.' }).click();
    await page.locator('#card-ex-10 button', { hasText: 'B.' }).click();
    await page.locator('#card-ex-10 button', { hasText: 'D.' }).click();
    await page.locator('#card-ex-10 button[title="Kiểm tra Bài 10"]').click();
    await expect(page.locator('#status-ex-10')).toContainText('+10 điểm');
    await expect(page.locator('#header-score')).toHaveText('50/100');

    const khStorage = await page.evaluate(() => JSON.parse(localStorage.getItem('edurobot_ontaphk1_v1_khoahoc_de2_guest') || '{}'));
    expect(khStorage.bestScore).toBe(50);

    expect(pageErrors).toEqual([]);
  });

  test('remaining 4 subjects load De 2 cleanly without console or page errors', async ({ page }) => {
    const subjects = [
      'ontap-tiengviet.html?de=de2',
      'ontap-lichsu-diali.html?de=de2',
      'ontap-congnghe.html?de=de2',
      'ontap-tienganh.html?de=de2'
    ];

    for (const url of subjects) {
      const pageErrors = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));
      await page.goto(`/${url}`);
      await expect(page.locator('#header-exam-badge')).toContainText('Đề 2 • 12 câu • 100đ');
      await expect(page.locator('#btn-start-exam')).toBeVisible();
      expect(pageErrors).toEqual([]);
    }
  });

  test('Toan De 3 supports tableHtml, list fill_blanks & separate storage', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/ontap-toan.html?de=de3');
    await expect(page.locator('#header-exam-badge')).toContainText('Đề 3 • 10 câu • 100đ');

    await page.locator('#btn-start-exam').click();

    await page.locator('#card-ex-1 button[data-opt-key="B"]').click();
    await page.locator('#card-ex-1 button[title="Kiểm tra Bài 1"]').click();
    await expect(page.locator('#header-score')).toHaveText('10/100');

    await expect(page.locator('#card-ex-6 table')).toBeVisible();
    await page.locator('#input-ex-6-blank-0').fill('Tháng 8');
    await page.locator('#input-ex-6-blank-1').fill('848,5');
    await page.locator('#card-ex-6 button[title="Kiểm tra Bài 6"]').click();
    await expect(page.locator('#status-ex-6')).toContainText('+10 điểm');

    await page.locator('#part-tabs button', { hasText: 'Phần II' }).click();
    await page.locator('#input-ex-7-blank-0').fill('78,34');
    await page.locator('#input-ex-7-blank-1').fill('62,75');
    await page.locator('#input-ex-7-blank-2').fill('63,7');
    await page.locator('#input-ex-7-blank-3').fill('14,5');
    await page.locator('#card-ex-7 button[title="Kiểm tra Bài 7"]').click();
    await expect(page.locator('#status-ex-7')).toContainText('+20 điểm');
    await expect(page.locator('#header-score')).toHaveText('40/100');

    const keys = await page.evaluate(() => ({
      de1: localStorage.getItem('edurobot_ontaphk1_v1_toan_guest'),
      de2: localStorage.getItem('edurobot_ontaphk1_v1_toan_de2_guest'),
      de3: JSON.parse(localStorage.getItem('edurobot_ontaphk1_v1_toan_de3_guest') || '{}')
    }));
    expect(keys.de1).toBeNull();
    expect(keys.de2).toBeNull();
    expect(keys.de3.bestScore).toBe(40);

    expect(pageErrors).toEqual([]);
  });

  test('remaining 5 subjects load De 3 cleanly and Khoa hoc De 3 works on mobile without overflow', async ({ page }) => {
    const subjects = [
      'ontap-tiengviet.html?de=de3',
      'ontap-khoahoc.html?de=de3',
      'ontap-lichsu-diali.html?de=de3',
      'ontap-congnghe.html?de=de3',
      'ontap-tienganh.html?de=de3'
    ];

    for (const url of subjects) {
      const pageErrors = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));
      await page.goto(`/${url}`);
      await expect(page.locator('#header-exam-badge')).toContainText('Đề 3 • 12 câu • 100đ');
      await expect(page.locator('#btn-start-exam')).toBeVisible();
      expect(pageErrors).toEqual([]);
    }

    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/ontap-khoahoc.html?de=de3');
    await page.locator('#btn-start-exam').click();
    for (const w of ['Trứng', 'Nòng nọc', 'Nòng nọc mọc chân', 'Ếch trưởng thành']) {
      await page.locator('#card-ex-9').getByRole('button', { name: w, exact: true }).click();
    }
    await page.locator('#card-ex-9 button[title="Kiểm tra Bài 9"]').click();
    await expect(page.locator('#status-ex-9')).toContainText('+10 điểm');

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow).toBe(false);
  });

  test('timer stays at 00:00 until Start button is clicked and resets on exam switch', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/ontap-toan.html');

    await expect(page.locator('#btn-start-exam')).toBeVisible();
    await expect(page.locator('#card-ex-1')).toHaveCount(0);
    await expect(page.locator('#header-timer')).toHaveText('00:00');

    await page.waitForTimeout(1500);
    await expect(page.locator('#header-timer')).toHaveText('00:00');

    // Can still view summary & leaderboard without starting the timer
    await page.locator('#part-tabs button', { hasText: 'Tổng kết' }).click();
    await expect(page.locator('#subject-leaderboard-section')).toBeVisible();
    await expect(page.locator('#header-timer')).toHaveText('00:00');

    // Return to Part 1 and verify no horizontal overflow on mobile start screen
    await page.locator('#part-tabs button').first().click();
    await page.setViewportSize({ width: 375, height: 667 });
    const mobileStartOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(mobileStartOverflow).toBe(false);

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.locator('#btn-start-exam').click();
    await expect(page.locator('#btn-start-exam')).toHaveCount(0);
    await expect(page.locator('#card-ex-1')).toBeVisible();

    await page.waitForTimeout(2200);
    const timerAfterStart = await page.locator('#header-timer').textContent();
    const parts = String(timerAfterStart || '00:00').trim().split(':').map(Number);
    const elapsedAfterStart = (parts[0] || 0) * 60 + (parts[1] || 0);
    expect(elapsedAfterStart).toBeGreaterThanOrEqual(1);

    // Switching to De 2 resets and pauses timer until Start is clicked again
    await page.locator('#exam-switcher-bar button[data-exam-id="de2"]').click();
    await expect(page.locator('#btn-start-exam')).toBeVisible();
    await expect(page.locator('#header-timer')).toHaveText('00:00');
    await page.waitForTimeout(1500);
    await expect(page.locator('#header-timer')).toHaveText('00:00');

    expect(pageErrors).toEqual([]);
  });
});
