import type { AuthProvider } from '@refinedev/core';
import callApi from './api';

export const TOKEN_KEY = 'refine-auth';

export const authProvider: AuthProvider = {
  login: async ({ email, password }) => {
    if (email && password) {
      await callApi('/auth/login', { username: email, password });
      localStorage.setItem(TOKEN_KEY, email);
      return { success: true, redirectTo: '/' };
    }
    return { success: false, error: { name: 'LoginError', message: 'Invalid username or password' } };
  },
  logout: async () => {
    await callApi('/auth/logout', {});
    localStorage.removeItem(TOKEN_KEY);
    return { success: true, redirectTo: '/login' };
  },
  check: async () => {
    try {
      await callApi('/auth/info', {});
      return { authenticated: true };
    } catch {
      return { authenticated: false, redirectTo: '/login' };
    }
  },
  getPermissions: async () => null,
  getIdentity: async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      return { username: token };
    }
    return null;
  },
  updatePassword: async ({ password, confirmPassword }) => {
    if (password === confirmPassword) {
      await callApi('/auth/change_password', { new_password: password });
      return { success: true, redirectTo: '/' };
    }
    return { success: false };
  },
  onError: async (error) => {
    console.error(error);
    if (error.code === 6) {
      return {
        success: false,
        error: { name: 'AuthenticationError', message: 'Authentication required' },
        redirectTo: '/login',
      };
    }
    return { success: false, error: new Error(`Error code: ${error.message}`) };
  },
};
