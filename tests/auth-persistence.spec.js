import { test, expect } from '@playwright/test';

function buildFirebaseMockScript() {
  return `
    (function () {
      if (window.__edurobotFirebaseMockInstalled) return;
      window.__edurobotFirebaseMockInstalled = true;

      const PERSISTENCE_KEY = '__mock_firebase_persistence';
      const USER_KEY = '__mock_firebase_user';
      const MODE_KEY = '__mock_firestore_mode';

      const listeners = [];
      let persistenceMode = localStorage.getItem(PERSISTENCE_KEY) || 'session';
      window.__mockPersistenceCalls = window.__mockPersistenceCalls || [];

      function readStoredUser() {
        const mode = localStorage.getItem(PERSISTENCE_KEY) || persistenceMode;
        const raw = mode === 'local'
          ? localStorage.getItem(USER_KEY)
          : sessionStorage.getItem(USER_KEY);
        if (!raw) return null;
        try {
          return JSON.parse(raw);
        } catch {
          return null;
        }
      }

      function writeStoredUser(user) {
        const mode = localStorage.getItem(PERSISTENCE_KEY) || persistenceMode;
        if (!user) {
          localStorage.removeItem(USER_KEY);
          sessionStorage.removeItem(USER_KEY);
          return;
        }
        const payload = JSON.stringify(user);
        if (mode === 'local') {
          localStorage.setItem(USER_KEY, payload);
          sessionStorage.removeItem(USER_KEY);
        } else {
          sessionStorage.setItem(USER_KEY, payload);
          localStorage.removeItem(USER_KEY);
        }
      }

      function makeUserObj(raw) {
        if (!raw) return null;
        return {
          uid: raw.uid,
          email: raw.email,
          displayName: raw.displayName || '',
          getIdToken: async () => 'mock-id-token'
        };
      }

      const authInstance = {
        get currentUser() {
          return makeUserObj(readStoredUser());
        },
        setPersistence: async (mode) => {
          persistenceMode = mode;
          localStorage.setItem(PERSISTENCE_KEY, mode);
          window.__mockPersistenceCalls.push(mode);
        },
        onAuthStateChanged: (cb) => {
          listeners.push(cb);
          setTimeout(() => {
            cb(makeUserObj(readStoredUser()));
          }, 15);
          return () => {
            const idx = listeners.indexOf(cb);
            if (idx >= 0) listeners.splice(idx, 1);
          };
        },
        signInWithEmailAndPassword: async (email) => {
          const user = {
            uid: 'uid_' + email.replace(/[^a-zA-Z0-9]/g, '_'),
            email: email,
            displayName: ''
          };
          writeStoredUser(user);
          const wrapped = makeUserObj(user);
          listeners.forEach((cb) => cb(wrapped));
          return { user: wrapped };
        },
        createUserWithEmailAndPassword: async (email) => {
          const user = {
            uid: 'uid_' + email.replace(/[^a-zA-Z0-9]/g, '_'),
            email: email,
            displayName: ''
          };
          writeStoredUser(user);
          const wrapped = makeUserObj(user);
          listeners.forEach((cb) => cb(wrapped));
          return { user: wrapped };
        },
        signOut: async () => {
          writeStoredUser(null);
          listeners.forEach((cb) => cb(null));
        }
      };

      const firestoreInstance = {
        collection: (colName) => {
          const makeDoc = (docId) => ({
            get: async () => {
              const fsMode = localStorage.getItem(MODE_KEY) || 'normal';
              if (colName === 'users' && fsMode === 'offline') {
                throw new Error('offline: Failed to get document because the client is offline.');
              }
              if (colName === 'users' && fsMode === 'email_slug_doc') {
                if (docId === 'nguyenthimychi51_edurobot_app') {
                  return {
                    exists: true,
                    data: () => ({
                      name: 'Nguyễn Thị Mỹ Chi',
                      studentClass: '5/1',
                      school: 'Tiểu học Đỗ Văn Nại',
                      email: 'nguyenthimychi51@edurobot.app',
                      role: 'student',
                      approved: true
                    })
                  };
                }
                return { exists: false, data: () => undefined };
              }
              return { exists: false, data: () => undefined };
            },
            set: async () => {},
            update: async () => {},
            delete: async () => {}
          });

          const emptyQuery = {
            limit: () => emptyQuery,
            orderBy: () => emptyQuery,
            get: async () => {
              const fsMode = localStorage.getItem(MODE_KEY) || 'normal';
              if (colName === 'users' && fsMode === 'offline') {
                throw new Error('offline: Failed to query because the client is offline.');
              }
              return { empty: true, docs: [], forEach: () => {} };
            },
            onSnapshot: () => () => {}
          };

          return {
            doc: makeDoc,
            where: () => emptyQuery,
            orderBy: () => emptyQuery,
            limit: () => emptyQuery,
            get: async () => ({ empty: true, docs: [], forEach: () => {} })
          };
        }
      };

      const firebaseMock = {
        apps: [],
        initializeApp: () => {
          if (!firebaseMock.apps.length) firebaseMock.apps.push({ name: '[DEFAULT]' });
          return firebaseMock.apps[0];
        },
        auth: Object.assign(() => authInstance, {
          Auth: { Persistence: { LOCAL: 'local', SESSION: 'session', NONE: 'none' } },
          EmailAuthProvider: { credential: () => ({}) }
        }),
        firestore: Object.assign(() => firestoreInstance, {
          FieldValue: { serverTimestamp: () => new Date() }
        }),
        storage: () => ({
          ref: () => ({})
        })
      };

      window.firebase = firebaseMock;
    })();
  `;
}

async function installFirebaseMockRoutes(context) {
  const mockScript = buildFirebaseMockScript();
  await context.route('https://www.gstatic.com/firebasejs/**', async (route) => {
    const url = route.request().url();
    if (url.includes('firebase-app.js')) {
      await route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: mockScript
      });
    } else {
      await route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: '/* mocked firebase sdk module */'
      });
    }
  });
}

test.describe('Student Auth Persistence', () => {
  test('enforces LOCAL persistence on init and keeps imported student logged in across reload and new tab', async ({ context }) => {
    await installFirebaseMockRoutes(context);
    const page = await context.newPage();

    await page.goto('/pages/auth.html');
    await page.evaluate(() => {
      localStorage.setItem('__mock_firestore_mode', 'missing_uid_doc');
    });

    const persistenceCalls = await page.evaluate(() => window.__mockPersistenceCalls);
    expect(persistenceCalls).toContain('local');

    await page.fill('#login-student-username', 'nguyenthimychi51');
    await page.fill('#login-password', '123456');
    await page.click('#btn-login');

    await page.waitForURL(/\/index\.html$/, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await expect(page.locator('#student-badge-li')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('#student-badge-name')).toContainText('Nguyễn Thị Mỹ Chi');
    await expect(page.locator('#auth-buttons-li')).toBeHidden();

    // Reload current tab -> student remains signed in
    await page.reload();
    await expect(page.locator('#student-badge-li')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('#student-badge-name')).toContainText('Nguyễn Thị Mỹ Chi');
    await expect(page.locator('#auth-buttons-li')).toBeHidden();

    // Close tab and open a brand new tab in the same browser context -> still signed in
    await page.close();
    const newTab = await context.newPage();
    await newTab.goto('/');
    await expect(newTab.locator('#student-badge-li')).toBeVisible({ timeout: 5000 });
    await expect(newTab.locator('#student-badge-name')).toContainText('Nguyễn Thị Mỹ Chi');
    await expect(newTab.locator('#auth-buttons-li')).toBeHidden();

    const storedState = await newTab.evaluate(() => ({
      role: localStorage.getItem('userRole'),
      approved: localStorage.getItem('userApproved'),
      name: localStorage.getItem('eduMathName'),
      cls: localStorage.getItem('eduMathClass'),
      lastUsername: localStorage.getItem('edurobot_last_student_username')
    }));
    expect(storedState).toEqual({
      role: 'student',
      approved: 'true',
      name: 'Nguyễn Thị Mỹ Chi',
      cls: '5/1',
      lastUsername: 'nguyenthimychi51'
    });
  });

  test('keeps @edurobot.app student logged in when Firestore fails offline without wiping localStorage', async ({ context }) => {
    await installFirebaseMockRoutes(context);
    const page = await context.newPage();

    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('__mock_firebase_persistence', 'local');
      localStorage.setItem('__mock_firebase_user', JSON.stringify({
        uid: 'uid_offline_student',
        email: 'phamhoangkhang51@edurobot.app',
        displayName: ''
      }));
      localStorage.setItem('__mock_firestore_mode', 'offline');
      localStorage.setItem('userRole', 'student');
      localStorage.setItem('userApproved', 'true');
      localStorage.setItem('eduMathUid', 'uid_offline_student');
      localStorage.setItem('userEmail', 'phamhoangkhang51@edurobot.app');
      localStorage.setItem('eduMathName', 'Phạm Hoàng Khang');
      localStorage.setItem('eduMathClass', '5/1');
      localStorage.setItem('eduMathSchool', 'Tiểu học Đỗ Văn Nại');
    });

    await page.reload();
    await expect(page.locator('#student-badge-li')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('#student-badge-name')).toContainText('Phạm Hoàng Khang');

    const stored = await page.evaluate(() => ({
      role: localStorage.getItem('userRole'),
      approved: localStorage.getItem('userApproved'),
      name: localStorage.getItem('eduMathName')
    }));
    expect(stored).toEqual({
      role: 'student',
      approved: 'true',
      name: 'Phạm Hoàng Khang'
    });
  });

  test('opening auth.html while already signed in as student auto-redirects to index.html', async ({ context }) => {
    await installFirebaseMockRoutes(context);
    const page = await context.newPage();

    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('__mock_firebase_persistence', 'local');
      localStorage.setItem('__mock_firebase_user', JSON.stringify({
        uid: 'uid_email_slug',
        email: 'nguyenthimychi51@edurobot.app',
        displayName: ''
      }));
      localStorage.setItem('__mock_firestore_mode', 'email_slug_doc');
    });

    await page.goto('/pages/auth.html');
    await page.waitForURL(/\/index\.html$/, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await expect(page.locator('#student-badge-li')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('#student-badge-name')).toContainText('Nguyễn Thị Mỹ Chi');
  });

  test('opening auth.html when logged out pre-fills last username and displays remember-login note', async ({ context }) => {
    await installFirebaseMockRoutes(context);
    const page = await context.newPage();

    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('edurobot_last_student_username', 'lenhatnam51');
    });

    await page.goto('/pages/auth.html');
    await expect(page.locator('#login-student-username')).toHaveValue('lenhatnam51');
    await expect(page.locator('#remember-login-note')).toBeVisible();
    await expect(page.locator('#remember-login-note')).toContainText('tự động lưu tài khoản');
  });

  test('logoutStudent awaits signOut and clears all auth localStorage keys cleanly', async ({ context }) => {
    await installFirebaseMockRoutes(context);
    const page = await context.newPage();

    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('__mock_firebase_persistence', 'local');
      localStorage.setItem('__mock_firebase_user', JSON.stringify({
        uid: 'uid_logout_test',
        email: 'nguyenthimychi51@edurobot.app',
        displayName: ''
      }));
      localStorage.setItem('__mock_firestore_mode', 'email_slug_doc');
    });

    await page.reload();
    await expect(page.locator('#student-badge-li')).toBeVisible({ timeout: 5000 });

    page.once('dialog', async (dialog) => {
      await dialog.accept();
    });

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'load' }),
      page.evaluate(() => window.logoutStudent())
    ]);

    await expect(page.locator('#auth-buttons-li')).toBeVisible({ timeout: 5000 });
    await expect(page.locator('#student-badge-li')).toBeHidden();

    const clearedState = await page.evaluate(() => ({
      role: localStorage.getItem('userRole'),
      approved: localStorage.getItem('userApproved'),
      name: localStorage.getItem('eduMathName'),
      cls: localStorage.getItem('eduMathClass'),
      school: localStorage.getItem('eduMathSchool'),
      email: localStorage.getItem('userEmail'),
      uid: localStorage.getItem('eduMathUid'),
      lastUsername: localStorage.getItem('edurobot_last_student_username'),
      mockUser: localStorage.getItem('__mock_firebase_user')
    }));
    expect(clearedState).toEqual({
      role: null,
      approved: null,
      name: null,
      cls: null,
      school: null,
      email: null,
      uid: null,
      lastUsername: null,
      mockUser: null
    });
  });
});
