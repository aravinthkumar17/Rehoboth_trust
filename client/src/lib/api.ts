export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

export async function apiFetch(path: string, init?: RequestInit) {
  return fetch(`${API_URL}${path}`, {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
}

export async function apiJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await apiFetch(path, init);
  const data = (await res.json().catch(() => null)) as
    T | { error: string } | null;
  if (!res.ok) {
    const message =
      data && typeof data === "object" && "error" in data
        ? data.error
        : "Request failed";
    throw new Error(message);
  }
  return data as T;
}
