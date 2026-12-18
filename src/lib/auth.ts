import crypto from 'node:crypto';
import type { AstroCookies } from 'astro';
import { getSupabaseAuthClient, isSupabaseConfigured } from './supabase';

export const SESSION_COOKIE_NAME = 'next_admin_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

interface SessionPayload {
  email: string;
  exp: number;
}

function getSessionSecret(): string {
  return (
    import.meta.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_SESSION_SECRET ||
    'dev-only-insecure-secret-change-in-env'
  );
}

function signPayload(payloadB64: string): string {
  return crypto.createHmac('sha256', getSessionSecret()).update(payloadB64).digest('base64url');
}

export function createSessionToken(email: string): string {
  const payload: SessionPayload = {
    email,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = signPayload(payloadB64);
  return `${payloadB64}.${signature}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [payloadB64, signature] = token.split('.');
  if (!payloadB64 || !signature) return null;

  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as SessionPayload;
    if (!parsed.email || typeof parsed.exp !== 'number' || parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function getAdminSession(cookies: AstroCookies): SessionPayload | null {
  const token = cookies.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function setAdminSessionCookie(cookies: AstroCookies, email: string): void {
  const token = createSessionToken(email);
  cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: import.meta.env.PROD,
    path: '/',
    maxAge: SESSION_TTL_MS / 1000,
  });
}

export function clearAdminSessionCookie(cookies: AstroCookies): void {
  cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
}

export async function authenticateAdmin(
  email: string,
  password: string
): Promise<{ ok: boolean; email?: string; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !password) {
    return { ok: false, error: 'Email and password are required.' };
  }

  // 1. Prefer Supabase Auth when configured
  if (isSupabaseConfigured()) {
    const client = getSupabaseAuthClient();
    if (client) {
      const { data, error } = await client.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });
      if (!error && data.user?.email) {
        return { ok: true, email: data.user.email };
      }
      // If Supabase Auth fails, also check explicit env fallback only if configured
      const envEmail = (import.meta.env.ADMIN_EMAIL || process.env.ADMIN_EMAIL || '').trim().toLowerCase();
      const envPass = import.meta.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || '';
      if (envEmail && envPass && cleanEmail === envEmail && password === envPass) {
        return { ok: true, email: cleanEmail };
      }
      return { ok: false, error: 'Invalid credentials.' };
    }
  }

  // 2. Local env-based admin auth (when Supabase is not yet configured)
  const envEmail = (import.meta.env.ADMIN_EMAIL || process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const envPass = import.meta.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || '';

  if (!envEmail || !envPass) {
    return {
      ok: false,
      error:
        'Admin credentials are not configured. Set SUPABASE_URL + SUPABASE_ANON_KEY or ADMIN_EMAIL + ADMIN_PASSWORD in .env.',
    };
  }

  if (cleanEmail === envEmail && password === envPass) {
    return { ok: true, email: cleanEmail };
  }

  return { ok: false, error: 'Invalid credentials.' };
}
