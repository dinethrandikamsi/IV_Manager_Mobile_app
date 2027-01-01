// ==========================================================================
// MODULE  : Core API Client
// FILE    : src/services/api.ts
// PURPOSE : Backend REST API calls (EXPO_PUBLIC_API_URL + dev auto-detect + cookies)
// ==========================================================================

import { TurboModuleRegistry } from 'react-native';
import { customerMessage } from './customerMessage';

// Singlish: Normal Error ekata HTTP status code ekath ekathu karanna custom interface eka
export interface HttpError extends Error {
  status?: number;
}

// Singlish: Dev mode eke .env URL eka naththam Expo Metro run wena laptop IP eka aragena port 5000 hadanawa
function developmentOrigin(): string {
  const sourceCode = TurboModuleRegistry.get('SourceCode') as
    | { getConstants?: () => { scriptURL?: string } }
    | null;
  const source = sourceCode?.getConstants?.()?.scriptURL;

  if (!__DEV__ || !source?.startsWith('http')) {
    return '';
  }
  return 'http://' + new URL(source).hostname + ':5000';
}

// Singlish: .env eke EXPO_PUBLIC_API_URL thiyenawa nam eka gannawa, naththam dev auto-detect karanawa; anthima '/' ain karanawa
export const origin: string = (
  process.env.EXPO_PUBLIC_API_URL || developmentOrigin()
).replace(/\/+$/, '');

/**
 * Singlish: Backend /api/* endpoints walata credentials: 'include' (cookies) saha 15s timeout ekka request yawanawa.
 */
export async function request<T = any>(
  path: string,
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' = 'GET',
  body?: unknown,
): Promise<T> {
  // Singlish: Backend origin URL eka hoyaganna bari unoth kalinma friendly error ekak denawa
  if (!origin) {
    throw new Error('IV Manager is unavailable. Ask your administrator for help.');
  }

  // Singlish: Request eka 15 seconds (15000ms) walata wada giyoth auto cancel karanna AbortController
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  let response: Response;
  try {
    // Singlish: credentials: 'include' nisa browser/mobile cookie session eka backend ekata yanawa
    response = await fetch(origin + '/api' + path, {
      method,
      credentials: 'include',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch {
    // Singlish: Network down unoth ho 15s timeout abort unoth status 0 message eka denawa
    throw new Error(customerMessage(0));
  } finally {
    // Singlish: Memory/timer leak nowenna response awath natath timeout eka clear karanawa
    clearTimeout(timeout);
  }

  // Singlish: 204 No Content (e.g., logout / delete) awoth JSON parse nokara undefined return karanawa
  if (response.status === 204) {
    return undefined as T;
  }

  // Singlish: Response body eka JSON parse karanawa; 200 OK wela valid JSON nathi unoth 500 error denawa
  const json = await response.json().catch(() => {
    if (response.ok) {
      throw new Error(customerMessage(500));
    }
    return {};
  });

  // Singlish: Error response ekak nam status + backend message eka customerMessage() haraha translate karala throw karanawa
  if (!response.ok) {
    const err: HttpError = new Error(
      customerMessage(response.status, json?.message, path === '/auth'),
    );
    err.status = response.status;
    throw err;
  }

  return json as T;
}
