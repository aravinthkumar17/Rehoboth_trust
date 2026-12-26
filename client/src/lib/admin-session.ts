import { cookies } from "next/headers";
import { API_URL } from "./api";

export interface AdminSession {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "superadmin";
}

async function cookieHeader() {
  const cookieStore = await cookies();
  return cookieStore.toString();
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookie = await cookieHeader();
  if (!cookie) return null;

  try {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: { Cookie: cookie },
      cache: "no-store",
    });
    if (!res.ok) return null;

    const data = (await res.json()) as { admin: AdminSession };
    return data.admin;
  } catch {
    // API server unreachable (not running, network blip, etc.) — treat the
    // same as "not logged in" so every /admin page redirects to the login
    // screen instead of crashing with an uncaught fetch error.
    return null;
  }
}

export async function adminFetch(path: string, init?: RequestInit) {
  const cookie = await cookieHeader();
  return fetch(`${API_URL}${path}`, {
    ...init,
    headers: { Cookie: cookie, ...init?.headers },
    cache: "no-store",
  });
}

export async function adminJson<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const res = await adminFetch(path, init);
  if (!res.ok) {
    throw new Error(`Request to ${path} failed with ${res.status}`);
  }
  return res.json() as Promise<T>;
}

// For read-only page loads (dashboard/list/detail pages): the API being
// unreachable is a real, expected possibility (not running yet, briefly
// restarting), and should show a friendly notice instead of crashing the
// whole page with an uncaught fetch error. adminJson itself still throws
// as-is — forms and delete actions need to know a save/delete really
// failed, so those call sites keep using it directly.
export async function adminJsonSafe<T>(
  path: string,
  init?: RequestInit
): Promise<T | null> {
  try {
    return await adminJson<T>(path, init);
  } catch {
    return null;
  }
}
