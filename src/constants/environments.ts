const configuredApiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_FRONTEND_BASE_URL ||
  '/api';

export const API_BASE_URL = import.meta.env.PROD
  ? '/api'
  : configuredApiBaseUrl;
