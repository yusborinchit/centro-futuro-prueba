import api from '@/lib/api-client';
import type { ApiDataResponse, UserApiResource } from '@/types/api';
import z from 'zod';

export const authSchemas = {
  loginSchema: z.object({
    email: z.email(),
    password: z.string().min(8).max(64),
  }),
};

export const authService = {
  getCsrfCookie: async () => {
    return await api.get('sanctum/csrf-cookie');
  },

  getCurrentUser: async () => {
    try {
      return await api.get('api/user').json<UserApiResource>();
    } catch {
      return null;
    }
  },

  login: async (credentials: z.infer<typeof authSchemas.loginSchema>) => {
    await authService.getCsrfCookie();
    return await api
      .post('login', { json: credentials })
      .json<ApiDataResponse<UserApiResource>>();
  },

  logout: async () => {
    return await api.post('logout').json();
  },
};
