// Pembantu pembuat Result (lihat types/common.ts). Dipakai repository dan service.
import type { ErrorCode, Result } from "@/types/common";

export function ok<T>(data: T): Result<T> {
  return { ok: true, data };
}

export function fail(code: ErrorCode, message: string, details?: unknown): Result<never> {
  return { ok: false, error: { code, message, details } };
}
