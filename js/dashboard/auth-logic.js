/**
 * Authentication Business Logic (Firebase Service Layer)
 */

import { getVietnameseError, generateStudentEmail } from './utils.js';

async function ensureLocalPersistence() {
    if (typeof window !== 'undefined' && typeof window.ensureLocalAuthPersistence === 'function') {
        await window.ensureLocalAuthPersistence();
        return;
    }
    if (typeof firebase !== 'undefined' && typeof firebase.auth === 'function' && firebase.auth.Auth?.Persistence?.LOCAL) {
        await firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});
    }
}

async function settleAuthPersistence(user) {
    if (user && typeof user.getIdToken === 'function') {
        await user.getIdToken().catch(() => {});
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
}

/**
 * Login a teacher via Email/Password.
 */
export async function loginTeacher(email, password) {
    if (!email || !password) throw new Error("Vui lòng nhập đầy đủ email và mật khẩu.");
    try {
        // Set explicit persistence to LOCAL so user stays logged in after closing the browser
        await ensureLocalPersistence();
        const userCredential = await firebase.auth().signInWithEmailAndPassword(email, password);
        const user = userCredential.user;
        
        // Verify role and approval status
        const doc = await firebase.firestore().collection('users').doc(user.uid).get();
        if (!doc.exists) {
            await firebase.auth().signOut();
            throw new Error("Tài khoản không tồn tại trong hệ thống.");
        }

        const userData = doc.data();
        const role = userData.role;
        const isApproved = userData.approved === true;
        
        if (role !== 'teacher' && role !== 'admin' && role !== 'teacher-admin') {
            await firebase.auth().signOut();
            throw new Error("Tài khoản không có quyền truy cập vùng giáo viên.");
        }
        
        if (!isApproved) {
            await firebase.auth().signOut();
            throw new Error("Tài khoản của bạn chưa được Admin duyệt kích hoạt. Vui lòng liên hệ Admin.");
        }
        
        localStorage.setItem('userRole', role);
        localStorage.setItem('teacherName', userData.displayName || userData.name || user.email);
        localStorage.setItem('userApproved', 'true');
        localStorage.setItem('userEmail', user.email || email);
        localStorage.setItem('eduMathUid', user.uid || '');
        await settleAuthPersistence(user);
        return user;
    } catch (e) {
        throw new Error(getVietnameseError(e));
    }
}

/**
 * Login a student via Username/Password.
 */
export async function loginStudent(username, password) {
    if (!username || !password) throw new Error("Vui lòng nhập tên đăng nhập và mật khẩu.");
    const email = generateStudentEmail(username);
    try {
        // Set explicit persistence to LOCAL so user stays logged in after closing the browser
        await ensureLocalPersistence();
        const userCredential = await firebase.auth().signInWithEmailAndPassword(email, password);
        const user = userCredential.user;

        let profile = null;
        if (typeof window !== 'undefined' && typeof window.resolveEduUserProfile === 'function') {
            profile = await window.resolveEduUserProfile(user);
        } else {
            const doc = await firebase.firestore().collection('users').doc(user.uid).get();
            if (doc.exists) {
                const data = doc.data();
                profile = {
                    role: data.role || 'student',
                    approved: data.approved !== false,
                    name: data.name || data.displayName || username,
                    studentClass: data.studentClass || "",
                    school: data.school || "",
                    email: user.email || email,
                    uid: user.uid
                };
            } else {
                profile = {
                    role: 'student',
                    approved: true,
                    name: username,
                    studentClass: "",
                    school: "",
                    email: user.email || email,
                    uid: user.uid
                };
            }
        }

        if (profile && profile.approved === false) {
            await firebase.auth().signOut();
            throw new Error("Tài khoản học sinh của bạn đang tạm khóa. Vui lòng liên hệ Thầy/Cô.");
        }

        if (typeof window !== 'undefined' && typeof window.syncAuthProfileToStorage === 'function' && profile) {
            window.syncAuthProfileToStorage(profile);
        } else {
            localStorage.setItem('eduMathName', profile?.name || username);
            localStorage.setItem('eduMathSchool', profile?.school || "");
            localStorage.setItem('eduMathClass', profile?.studentClass || "");
            localStorage.setItem('userRole', 'student');
            localStorage.setItem('userApproved', 'true');
            localStorage.setItem('userEmail', user.email || email);
            localStorage.setItem('eduMathUid', user.uid || '');
            localStorage.setItem('edurobot_last_student_username', (user.email || email).split('@')[0]);
        }

        await settleAuthPersistence(user);
        return user;
    } catch (e) {
        throw new Error(getVietnameseError(e));
    }
}

/**
 * Register a new user (Teacher or Student).
 */
export async function registerUser(userData) {
    const { email, password, name, role, school, studentClass } = userData;
    try {
        await ensureLocalPersistence();
        const userCredential = await firebase.auth().createUserWithEmailAndPassword(email, password);
        const user = userCredential.user;
        
        await firebase.firestore().collection('users').doc(user.uid).set({
            name, email, role, school, studentClass,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        // Store metadata in localStorage for immediate UI update
        localStorage.setItem('userRole', role);
        localStorage.setItem('userEmail', user.email || email);
        localStorage.setItem('eduMathUid', user.uid || '');
        if (role === 'student') {
            localStorage.setItem('eduMathName', name);
            localStorage.setItem('eduMathSchool', school || "");
            localStorage.setItem('eduMathClass', studentClass || "");
            localStorage.setItem('userApproved', 'true'); // Auto-approve for practice
            if ((user.email || email || '').toLowerCase().endsWith('@edurobot.app')) {
                localStorage.setItem('edurobot_last_student_username', (user.email || email).split('@')[0]);
            }
        } else {
            localStorage.setItem('teacherName', name);
            localStorage.setItem('userApproved', 'false'); // Teachers need manual approval
        }
        
        await settleAuthPersistence(user);
        return user;
    } catch (e) {
        throw new Error(getVietnameseError(e));
    }
}

/**
 * Send Password Reset Email.
 */
export async function sendPasswordReset(email) {
    if (!email) throw new Error("Vui lòng nhập email.");
    try {
        await firebase.auth().sendPasswordResetEmail(email);
    } catch (e) {
        throw new Error(getVietnameseError(e));
    }
}

/**
 * Update current user's password.
 */
export async function updateCurrentUserPassword(currentPassword, newPassword) {
    const user = firebase.auth().currentUser;
    if (!user) throw new Error("Chưa đăng nhập.");
    
    try {
        // Re-authenticate user first (required for security-sensitive actions)
        const credential = firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
        await user.reauthenticateWithCredential(credential);
        await user.updatePassword(newPassword);
    } catch (e) {
        throw new Error(getVietnameseError(e));
    }
}
