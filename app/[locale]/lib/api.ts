import { assets } from '@/app/[locale]/assets';

export async function fetchApi<T>(path: string): Promise<T> {
    const res = await fetch(`${assets.apiUrl}${path}`);
    return res.json();
}

/** Error of the public API: `{ error: { code, details? } }`; the text is translated by the client (`errors.*`). */
export class ApiError extends Error {
    code: string;
    status: number;
    details?: Record<string, unknown>;

    constructor(code: string, status: number, details?: Record<string, unknown>) {
        super(code);
        this.code = code;
        this.status = status;
        this.details = details;
    }
}

/** Request to the backend that throws `ApiError` (`NETWORK_ERROR` when the server is unreachable). */
export async function requestApi<T>(path: string, init?: RequestInit): Promise<T> {
    let res: Response;
    try {
        res = await fetch(`${assets.apiUrl}${path}`, init);
    } catch {
        throw new ApiError('NETWORK_ERROR', 0);
    }

    let body: unknown = null;
    try {
        body = await res.json();
    } catch {
        // not a JSON body: handled below by the status
    }

    if (!res.ok) {
        const error = (body as { error?: { code?: string; details?: Record<string, unknown> } } | null)?.error;
        throw new ApiError(error?.code ?? 'INTERNAL_ERROR', res.status, error?.details);
    }
    return body as T;
}
