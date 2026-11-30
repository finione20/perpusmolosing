// Implementasi Supabase BELUM ADA (Tahap 10). Mode SUPABASE hanya mengembalikan error `not_implemented`,
// bukan data palsu dan bukan klaim terkoneksi.
import { fail } from "@/lib/result";
import type { Repositories } from "../interfaces";

const MESSAGE = "Mode SUPABASE belum diimplementasikan (Tahap 10). Gunakan DATA_MODE=MOCK.";

// Setiap metode (apa pun namanya) mengembalikan Result gagal `not_implemented`.
function notImplemented<R extends object>(): R {
  return new Proxy({} as R, {
    get(_target, prop) {
      if (prop === "then") return undefined; // jangan dianggap Promise bila di-await
      return async () => fail("not_implemented", MESSAGE);
    },
  });
}

export function createSupabaseRepositories(): Repositories {
  return {
    books: notImplemented(),
    bookCopies: notImplemented(),
    posts: notImplemented(),
    announcements: notImplemented(),
    events: notImplemented(),
    galleries: notImplemented(),
    faqs: notImplemented(),
    libraryProfile: notImplemented(),
    staffProfiles: notImplemented(),
  };
}
