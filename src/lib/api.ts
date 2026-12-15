const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

const CSRF_HEADER_NAME = 'X-CSRF-TOKEN';
const ACCESS_CSRF_COOKIE_NAME = 'csrf_access_token';
const REFRESH_CSRF_COOKIE_NAME = 'csrf_refresh_token';

const REFRESH_PATH = '/auth/refresh';
const LOGOUT_PATH = '/auth/logout';

const PUBLIC_PATHS = new Set(['/carrossel', '/api/carrossel']);

const BASE_URL = (import.meta.env.VITE_FRONTEND_BASE_URL || '/api').replace(
  /\/+$/,
  '',
);

interface ApiFetchOptions extends RequestInit {
  skipRefresh?: boolean;
}

let refreshPromise: Promise<boolean> | null = null;

function getCookie(name: string): string | null {
  const cookies = document.cookie ? document.cookie.split('; ') : [];

  for (const cookie of cookies) {
    const [key, ...value] = cookie.split('=');
    if (key === name) {
      return decodeURIComponent(value.join('='));
    }
  }

  return null;
}

function resolveUrl(path: string): string {
  return path.startsWith('http')
    ? path
    : `${BASE_URL}/${path.replace(/^\/+/, '')}`;
}

function buildHeaders(options: RequestInit, csrfCookieName: string): Headers {
  const headers = new Headers(options.headers);
  const method = (options.method ?? 'GET').toUpperCase();

  if (!SAFE_METHODS.has(method)) {
    const csrfToken = getCookie(csrfCookieName);
    if (csrfToken) {
      headers.set(CSRF_HEADER_NAME, csrfToken);
    }
  }

  const isFormData =
    typeof FormData !== 'undefined' && options.body instanceof FormData;

  if (options.body && !isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  return headers;
}

function send(
  path: string,
  options: RequestInit,
  csrfCookieName: string,
): Promise<Response> {
  return fetch(resolveUrl(path), {
    ...options,
    headers: buildHeaders(options, csrfCookieName),
    credentials: 'include',
  });
}

async function refreshAccessToken(): Promise<boolean> {
  try {
    const response = await send(
      REFRESH_PATH,
      { method: 'POST' },
      REFRESH_CSRF_COOKIE_NAME,
    );
    return response.ok;
  } catch {
    return false;
  }
}

export async function apiFetch(
  path: string,
  options: ApiFetchOptions = {},
): Promise<Response> {
  const { skipRefresh = false, ...fetchOptions } = options;
  const response = await send(path, fetchOptions, ACCESS_CSRF_COOKIE_NAME);

  const isPublicPath = PUBLIC_PATHS.has(path);
  const canRefresh =
    !skipRefresh &&
    !isPublicPath &&
    path !== REFRESH_PATH &&
    path !== LOGOUT_PATH;

  if (response.status !== 401 || !canRefresh) {
    return response;
  }

  refreshPromise ??= refreshAccessToken().finally(() => {
    refreshPromise = null;
  });

  const refreshed = await refreshPromise;

  if (!refreshed) {
    return response;
  }

  return send(path, fetchOptions, ACCESS_CSRF_COOKIE_NAME);
}
