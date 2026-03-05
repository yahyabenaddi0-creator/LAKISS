/* =============================================
   AUTH.JS — Authentication & Session Management
   ============================================= */

const AUTH_KEY = 'ziz_session';
const USERS_KEY = 'ziz_users';

// Default Admin account if none exists
const DEFAULT_ADMIN = {
  id: 'admin_root',
  username: 'Amin',
  pin: '1234', // Default PIN - user should change it
  role: 'admin'
};

/**
 * Initialize users if not present
 */
function initAuth() {
  let users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  
  // Always ensure Admin exists
  if (!users.find(u => u.role === 'admin')) {
    users.push(DEFAULT_ADMIN);
  }

  // Migrate old staff from 'ziz_staff' if available
  const oldStaff = JSON.parse(localStorage.getItem('ziz_staff') || '[]');
  oldStaff.forEach(name => {
    if (!users.find(u => u.username === name)) {
      users.push({
        id: 'u_' + Math.random().toString(36).substr(2, 9),
        username: name,
        pin: '0000', // Default PIN for migrated staff
        role: 'srbay'
      });
    }
  });

  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/**
 * Login function
 */
function login(username, pin) {
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const user = users.find(u => u.username === username && u.pin === pin);
  
  if (user) {
    const session = {
      user: {
        id: user.id,
        username: user.username,
        role: user.role
      },
      expires: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    return { success: true, role: user.role };
  }
  return { success: false, message: 'PIN awla s-miya ghalat!' };
}

/**
 * Logout function
 */
function logout() {
  localStorage.removeItem(AUTH_KEY);
  window.location.href = 'login.html';
}

/**
 * Get current session user
 */
function getCurrentUser() {
  const sessionStr = localStorage.getItem(AUTH_KEY);
  if (!sessionStr) return null;
  
  const session = JSON.parse(sessionStr);
  if (Date.now() > session.expires) {
    localStorage.removeItem(AUTH_KEY);
    return null;
  }
  return session.user;
}

/**
 * Check if authorized for a specific role
 */
function checkAuth(requiredRole = null) {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'login.html';
    return false;
  }
  
  if (requiredRole && user.role !== 'admin' && user.role !== requiredRole) {
    alert('⚠️ Ma-3ndekch l-7aq t-dkheel hna!');
    window.location.href = 'pos.html';
    return false;
  }
  return true;
}

// Auto-init on script load
initAuth();
