import { test, expect } from '@playwright/test';

test.describe('EduRobot Upgrade Verification (Math & Vietnamese)', () => {
  test('students_data.json has 223 clean student records across 8 classes without PII leaks', async ({ page }) => {
    const res = await page.request.get('/students_data.json');
    expect(res.ok()).toBeTruthy();

    const students = await res.json();
    expect(Array.isArray(students)).toBeTruthy();
    expect(students.length).toBe(223);

    const classes = [...new Set(students.map(s => s.studentClass))].sort();
    expect(classes).toEqual(['5/1', '5/2', '5/3', '5/4', '5/5', '5/6', '5/7', '5/8']);

    for (const s of students) {
      expect(s).not.toHaveProperty('dob');
      expect(s).not.toHaveProperty('tempPassword');
    }
  });

  test('home dashboard shows Math & Vietnamese, hides Science/History, and displays Mistake Notebook', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#dashboard-lesson-list')).toBeVisible();

    const bodyText = await page.locator('#app-content').innerText();
    expect(bodyText).toContain('Toán học');
    expect(bodyText).toContain('Tiếng Việt');
    expect(bodyText).not.toContain('Khoa học');
    expect(bodyText).not.toContain('Lịch sử - Địa lý');

    await expect(page.locator('#dashboard-mistake-card')).toBeVisible();
    await expect(page.locator('#dashboard-mistake-card')).toContainText('Sổ tay lỗi sai của em');
  });

  test('Math Lesson 1: Teacher E quick prompts, XSS escaping, and Circular 27 wrong-question retry flow', async ({ page }) => {
    await page.goto('/#/lesson/math/1');
    await expect(page.locator('#tab-content')).toBeVisible();

    // Open Teacher E chat and verify Math quick prompts
    await page.evaluate(() => window.AIInteraction && window.AIInteraction.toggleChat());
    const chatWin = page.locator('#ai-chat-window');
    await expect(chatWin).toBeVisible();
    await expect(chatWin).toContainText('Thầy E - Trợ lý học tập');
    await expect(chatWin).toContainText('Nhắc công thức');
    await expect(chatWin).toContainText('Cho 1 ví dụ tương tự');
    await expect(chatWin).toContainText('Kiểm tra cách làm');

    // Verify XSS escaping helper
    const xssRes = await page.evaluate(() => ({
      escaped: window.AIInteraction.escapeHtml('<script>alert(1)</script>'),
      safeFormatted: window.AIInteraction.formatSafeAiText('<img src=x onerror=alert(1)> **Tốt lắm**')
    }));
    expect(xssRes.escaped).toBe('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(xssRes.safeFormatted).not.toContain('<img');
    expect(xssRes.safeFormatted).toContain('&lt;img');
    expect(xssRes.safeFormatted).toContain('<b>Tốt lắm</b>');

    // Close chat and switch to Quiz tab
    await page.evaluate(() => window.AIInteraction && window.AIInteraction.toggleChat());
    await page.click('#tab-quiz');
    await expect(page.locator('.quiz-opt-btn').first()).toBeVisible({ timeout: 10000 });

    // Jump to last question, pick a guaranteed wrong option, and wait for finishQuiz
    const wrongChosenText = await page.evaluate(() => {
      window.Quiz.currentIndex = window.Quiz.currentQuiz.length - 1;
      window.Quiz.renderCurrentQuestion();
      const wrongIdx = (window.Quiz._currentShuffledAnswer + 1) % window.Quiz._currentShuffledOptions.length;
      const chosen = window.Quiz._currentShuffledOptions[wrongIdx];
      window.Quiz.selectAnswer(wrongIdx);
      return chosen;
    });

    await expect(page.locator('#quiz-content')).toContainText('Thử thách kết thúc!', { timeout: 6000 });
    await expect(page.locator('#quiz-content')).toContainText('Làm lại các câu sai (1)');
    await expect(page.locator('#quiz-content')).toContainText('Các câu em cần suy nghĩ lại');
    await expect(page.locator('#quiz-content')).toContainText(wrongChosenText);
  });

  test('Vietnamese Lesson 1: Teacher E displays Vietnamese-specific quick prompts', async ({ page }) => {
    await page.goto('/#/lesson/vietnamese/1');
    await expect(page.locator('#tab-content')).toBeVisible();

    await page.evaluate(() => window.AIInteraction && window.AIInteraction.toggleChat());
    const chatWin = page.locator('#ai-chat-window');
    await expect(chatWin).toBeVisible();
    await expect(chatWin).toContainText('Giải nghĩa từ khó');
    await expect(chatWin).toContainText('Gợi ý ý tưởng viết');
    await expect(chatWin).toContainText('Cách làm câu hay hơn');
  });
});
