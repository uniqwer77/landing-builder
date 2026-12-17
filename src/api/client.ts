const API_BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '');
const API_TOKEN = import.meta.env.VITE_API_TOKEN ?? (import.meta.env.DEV ? 'local-a' : '');

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (!headers.has('Accept')) {
    headers.set('Accept', 'application/json');
  }
  if (API_TOKEN && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${API_TOKEN}`);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers,
      credentials: init.credentials ?? 'include',
    });
  } catch {
    throw new ApiError('Не удалось связаться с сервером API', 0);
  }

  if (!response.ok) {
    let message = `Ошибка запроса (${response.status})`;
    const contentType = response.headers.get('content-type') ?? '';
    if (contentType.includes('json')) {
      const problem = (await response.json().catch(() => null)) as {
        title?: string;
        detail?: string;
      } | null;
      message = problem?.detail ?? problem?.title ?? message;
    }
    throw new ApiError(message, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('json')) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export function postJson<T>(path: string, body: unknown): Promise<T> {
  return request<T>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}
