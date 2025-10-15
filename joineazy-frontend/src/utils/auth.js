export function getCurrentUser() {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
}

export function getToken() {
  return localStorage.getItem('token');
}

export function isAuthenticated() {
  return !!getToken();
}

export function getUserRole() {
  const user = getCurrentUser();
  return user?.role || null;
}

export function isProfessor() {
  return getUserRole() === 'professor';
}

export function isStudent() {
  return getUserRole() === 'student';
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
}