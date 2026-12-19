import { useEffect, useState } from 'react';

const AUTH_STORAGE_KEY = 'foodSaverAuthUser';
const AUTH_CHANGE_EVENT = 'foodsaver-auth-change';

export function getAuthUser() {
  if (typeof window === 'undefined') return null;

  try {
    const raw =
      sessionStorage.getItem(AUTH_STORAGE_KEY) ||
      localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && parsed.email) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function setAuthUser(user, remember = false) {
  if (typeof window === 'undefined') return;

  const payload = JSON.stringify({
    name: user.name || user.email.split('@')[0],
    email: user.email,
    role: user.role || 'konsumen',
  });

  if (remember) {
    localStorage.setItem(AUTH_STORAGE_KEY, payload);
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  } else {
    sessionStorage.setItem(AUTH_STORAGE_KEY, payload);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }

  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function clearAuthUser() {
  if (typeof window === 'undefined') return;

  sessionStorage.removeItem(AUTH_STORAGE_KEY);
  localStorage.removeItem(AUTH_STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
}

export function getSafeRedirect(redirectParam) {
  if (
    typeof redirectParam === 'string' &&
    redirectParam.startsWith('/') &&
    !redirectParam.startsWith('//')
  ) {
    return redirectParam;
  }
  return null;
}

export function useAuthUser() {
  const [authUser, setAuthUserState] = useState(() => getAuthUser());

  useEffect(() => {
    const syncAuth = () => {
      setAuthUserState(getAuthUser());
    };

    window.addEventListener(AUTH_CHANGE_EVENT, syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  return authUser;
}
