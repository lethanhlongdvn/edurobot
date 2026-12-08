/**
 * Authentication UI Orchestration for auth.html
 */

import { showError, clearErrors, showToast, togglePasswordVisibility, generateStudentEmail } from './utils.js';
import { loginTeacher, loginStudent, registerUser, sendPasswordReset } from './auth-logic.js';

// Bind globals for HTML event handlers
window.togglePasswordVisibility = togglePasswordVisibility;

let isAuthActionInProgress = false;

function escapeAuthText(str) {
    if (typeof window !== 'undefined' && typeof window.escapeHTML === 'function') {
        return window.escapeHTML(str);
    }
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

window.handleSwitchAccount = async function() {
    if (typeof window.clearAuthStorage === 'function') {
        window.clearAuthStorage({ clearLastUsername: true });
    }
    try {
        if (window.firebase && typeof firebase.auth === 'function') {
            await firebase.auth().signOut();
        }
    } catch (e) {
        console.warn('Switch account sign out failed:', e);
    }
    const banner = document.getElementById('already-logged-in-banner');
    const loginForm = document.getElementById('form-login');
    const usernameInput = document.getElementById('login-student-username');
    if (banner) {
        banner.classList.add('hidden');
        banner.innerHTML = '';
    }
    if (loginForm) loginForm.classList.remove('hidden');
    if (usernameInput) usernameInput.value = '';
};

/**
 * Tab Switching
 */
window.switchAuthTab = function(tab) {
    const loginTab = document.getElementById('tab-login');
    const registerTab = document.getElementById('tab-register');
    const loginForm = document.getElementById('form-login');
    const registerForm = document.getElementById('form-register');

    const activeClasses = ['text-white', 'bg-blue-600/80'];
    const inactiveClasses = ['text-slate-400', 'hover:text-white'];

    if (tab === 'login') {
        loginTab.classList.remove(...inactiveClasses);
        loginTab.classList.add(...activeClasses);
        registerTab.classList.remove(...activeClasses);
        registerTab.classList.add(...inactiveClasses);
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    } else {
        registerTab.classList.remove(...inactiveClasses);
        registerTab.classList.add(...activeClasses);
        loginTab.classList.remove(...activeClasses);
        loginTab.classList.add(...inactiveClasses);
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
    }
    clearErrors('login-general-error');
    clearErrors('register-general-error');
};

/**
 * Login Mode (Teacher vs Student)
 */
window.switchLoginMode = function(mode) {
    const teacherBtn = document.getElementById('login-mode-teacher');
    const studentBtn = document.getElementById('login-mode-student');
    const emailGroup = document.getElementById('login-teacher-fields');
    const userGroup = document.getElementById('login-student-fields');

    const activeClasses = ['text-white', 'bg-blue-600/80'];
    const inactiveClasses = ['text-slate-400', 'hover:text-white'];

    if (mode === 'teacher') {
        teacherBtn.classList.remove(...inactiveClasses);
        teacherBtn.classList.add(...activeClasses);
        studentBtn.classList.remove(...activeClasses);
        studentBtn.classList.add(...inactiveClasses);
        emailGroup.classList.remove('hidden');
        userGroup.classList.add('hidden');
        window.currentLoginMode = 'teacher';
    } else {
        studentBtn.classList.remove(...inactiveClasses);
        studentBtn.classList.add(...activeClasses);
        teacherBtn.classList.remove(...activeClasses);
        teacherBtn.classList.add(...inactiveClasses);
        userGroup.classList.remove('hidden');
        emailGroup.classList.add('hidden');
        window.currentLoginMode = 'student';
    }
};

/**
 * Role Selection (Registration)
 */
window.selectRole = function(role) {
    const teacherBtn = document.getElementById('role-teacher');
    const studentBtn = document.getElementById('role-student');
    const teacherFields = document.getElementById('register-email-field');
    const studentFields = document.getElementById('student-fields');

    if (role === 'teacher') {
        teacherBtn.classList.add('active');
        studentBtn.classList.remove('active');
        teacherFields.classList.remove('hidden');
        studentFields.classList.add('hidden');
    } else {
        studentBtn.classList.add('active');
        teacherBtn.classList.remove('active');
        studentFields.classList.remove('hidden');
        teacherFields.classList.add('hidden');
    }
    window.selectedRegisterRole = role;
};

/**
 * Form Submission Handlers
 */
window.handleLogin = async function(event) {
    if (event) event.preventDefault();
    const btn = document.getElementById('btn-login');
    const originalText = btn.textContent;
    
    isAuthActionInProgress = true;
    btn.disabled = true;
    btn.textContent = 'Đang đăng nhập...';
    clearErrors('login-general-error');

    try {
        if (window.currentLoginMode === 'teacher') {
            const email = document.getElementById('login-email').value.trim();
            const pass = document.getElementById('login-password').value;
            await loginTeacher(email, pass);
            
            // Fetch role again to be absolutely sure for redirection
            const role = localStorage.getItem('userRole');
            if (role === 'admin') {
                window.location.replace('admin.html');
            } else {
                window.location.replace('teacher.html'); // General teacher dashboard
            }
        } else {
            const user = document.getElementById('login-student-username').value.trim();
            const pass = document.getElementById('login-password').value;
            await loginStudent(user, pass);
            window.location.replace('../index.html'); // Go back to student landing
        }
    } catch (e) {
        isAuthActionInProgress = false;
        showError('login-general-error', e.message);
    } finally {
        btn.disabled = false;
        btn.textContent = originalText;
    }
};

window.handleRegister = async function(event) {
    if (event) event.preventDefault();
    const btn = document.getElementById('btn-register');
    isAuthActionInProgress = true;
    btn.disabled = true;
    btn.textContent = 'Đang tạo tài khoản...';
    clearErrors('register-general-error');

    const role = window.selectedRegisterRole || 'student';
    const name = document.getElementById('register-name').value;
    const pass = document.getElementById('register-password').value;
    const school = document.getElementById('register-school') ? document.getElementById('register-school').value : '';

    try {
        let email;
        let studentClass = "";
        if (role === 'teacher') {
            email = document.getElementById('register-email').value;
        } else {
            const userElem = document.getElementById('register-username');
            const user = userElem ? userElem.value : name.toLowerCase().replace(/\s+/g, ''); // default if missing
            email = generateStudentEmail(user);
            studentClass = document.getElementById('register-class') ? document.getElementById('register-class').value : '';
        }

        await registerUser({ email, password: pass, name, role, school, studentClass });
        if (role === 'student') {
            showToast('Đăng ký thành công! Đang vào học...');
            setTimeout(() => window.location.replace('../index.html'), 800);
        } else {
            isAuthActionInProgress = false;
            showToast('Đăng ký thành công! Vui lòng chờ Admin duyệt tài khoản.');
        }
    } catch (e) {
        isAuthActionInProgress = false;
        showError('register-general-error', e.message);
    } finally {
        btn.disabled = false;
        btn.textContent = 'Đăng ký ngay';
    }
};

window.handleForgotPassword = async function() {
    const email = prompt("Vui lòng nhập Email của bạn để nhận hướng dẫn khôi phục mật khẩu:");
    if (!email) return;
    try {
        await sendPasswordReset(email);
        alert("Một email khôi phục mật khẩu đã được gửi đến: " + email);
    } catch (e) {
        alert(e.message);
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Determine initial state from UI or set defaults properly
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('mode') === 'register') {
        window.switchAuthTab('register');
    } else {
        window.switchAuthTab('login');
    }
    
    // Explicitly set the UI to match the currentMode
    window.switchLoginMode('student'); // Force UI to match 'student' since the HTML defaults to student having the blue background
    window.selectRole('student');

    // Pre-fill last student username if available
    const usernameInput = document.getElementById('login-student-username');
    const lastUsername = localStorage.getItem('edurobot_last_student_username');
    if (usernameInput && !usernameInput.value && lastUsername) {
        usernameInput.value = lastUsername;
    }

    // Auto-resume existing session when opening auth.html
    if (window.firebase && typeof firebase.auth === 'function') {
        firebase.auth().onAuthStateChanged(async (user) => {
            if (!user || isAuthActionInProgress) return;
            if (urlParams.get('mode') === 'register' || urlParams.get('switch') === '1') return;

            const profile = typeof window.resolveEduUserProfile === 'function'
                ? await window.resolveEduUserProfile(user)
                : null;
            if (!profile || profile.offlineError || !profile.approved) return;

            if (typeof window.syncAuthProfileToStorage === 'function') {
                window.syncAuthProfileToStorage(profile);
            }

            const banner = document.getElementById('already-logged-in-banner');
            const loginForm = document.getElementById('form-login');
            const safeName = escapeAuthText(profile.name || 'Học sinh');

            if (profile.role === 'student') {
                if (banner) {
                    banner.innerHTML = `
                        <div class="flex items-center justify-between gap-3">
                            <span>✅ Đang tự động vào học với tài khoản <strong>${safeName}</strong>...</span>
                        </div>
                    `;
                    banner.classList.remove('hidden');
                }
                window.location.replace('../index.html');
            } else if (['teacher', 'admin', 'teacher-admin'].includes(profile.role)) {
                const targetUrl = profile.role === 'admin' ? 'admin.html' : 'teacher.html';
                if (loginForm) loginForm.classList.add('hidden');
                if (banner) {
                    banner.innerHTML = `
                        <p>Bạn đang đăng nhập với tài khoản <strong>${safeName}</strong>.</p>
                        <div class="flex flex-wrap gap-2">
                            <a href="${targetUrl}" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-black uppercase tracking-wider transition-all">Tiếp tục vào hệ thống</a>
                            <button type="button" onclick="window.handleSwitchAccount()" class="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-black uppercase tracking-wider transition-all">Đổi tài khoản</button>
                        </div>
                    `;
                    banner.classList.remove('hidden');
                }
            }
        });
    }
});
