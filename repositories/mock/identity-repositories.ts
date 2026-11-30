import type { LibraryProfile, StaffProfile } from "@/types/identity";
import type { Result, UpdateInput } from "@/types/common";
import type { StaffPublicItem } from "@/types/views";
import { fail, ok } from "@/lib/result";
import type { LibraryProfileRepository, StaffProfileRepository } from "../interfaces/identity";
import { BaseMockRepository } from "./base-mock-repository";
import { sortRows } from "./helpers";
import type { MockData } from "./mock-data";

export class MockLibraryProfileRepository implements LibraryProfileRepository {
  constructor(private readonly rows: LibraryProfile[]) {}

  async get(): Promise<Result<LibraryProfile>> {
    const row = this.rows[0];
    return row ? ok({ ...row }) : fail("not_found", "Profil perpustakaan belum diisi.");
  }

  async update(input: UpdateInput<LibraryProfile>): Promise<Result<LibraryProfile>> {
    const row = this.rows[0];
    if (!row) return fail("not_found", "Profil perpustakaan belum diisi.");
    for (const [key, value] of Object.entries(input)) {
      if (value !== undefined) (row as unknown as Record<string, unknown>)[key] = value;
    }
    row.updated_at = new Date().toISOString();
    return ok({ ...row });
  }
}

type StaffLookup = Pick<MockData, "users" | "staff_positions" | "organization_units">;

export class MockStaffProfileRepository extends BaseMockRepository<StaffProfile> implements StaffProfileRepository {
  constructor(
    rows: StaffProfile[],
    private readonly lookup: StaffLookup,
  ) {
    super(rows, { entity: "Profil petugas", searchFields: ["staff_number"], uniqueFields: ["user_id"], softDelete: true, defaultSort: "sort_order" });
  }

  async listPublic(): Promise<Result<StaffPublicItem[]>> {
    const { users, staff_positions, organization_units } = this.lookup;
    const visible = sortRows(
      this.live().filter((s) => s.show_on_public_page && s.employment_status === "active"),
      "sort_order",
    );
    const items: StaffPublicItem[] = [];
    for (const s of visible) {
      const user = users.find((u) => u.id === s.user_id && u.deleted_at === null && u.status === "active");
      if (!user) continue; // akun nonaktif/terhapus tidak ditampilkan
      items.push({
        id: s.id,
        full_name: user.full_name,
        position_name: staff_positions.find((p) => p.id === s.position_id)?.name ?? null,
        unit_name: organization_units.find((u) => u.id === s.unit_id)?.name ?? null,
        photo_url: s.photo_url,
        bio: s.bio,
      });
    }
    return ok(items);
  }
}
