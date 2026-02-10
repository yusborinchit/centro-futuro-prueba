import { getCookie } from '@/utils/get-cookie';
import ky, { type AfterResponseHook, type BeforeRequestHook } from 'ky';

const handleXsrfToken: BeforeRequestHook = (request) => {
  const token = getCookie('XSRF-TOKEN');
  if (token) {
    request.headers.set('X-XSRF-TOKEN', token);
  }
};

const handleAuthErrors: AfterResponseHook = async (
  _request,
  _options,
  response
) => {
  if (response.status === 401 || response.status === 403) {
    if (!window.location.pathname.includes('/login')) {
      window.location.href = '/login';
    }
  }
};

const api = ky.create({
  prefixUrl: 'http://localhost:8000',
  credentials: 'include',
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
    Accept: 'application/json',
  },
  hooks: {
    beforeRequest: [handleXsrfToken],
    afterResponse: [handleAuthErrors],
  },
});

export default api;
