export type MemberType = "Advocate" | "Social";

export type StoredMember = {
  id: string;
  type: MemberType;
  submittedAt: string;
  fields: Record<string, string>;
  files: Record<string, { name: string; size: number; type: string }>;
};

const KEY = "tvk_members";

export function getMembers(): StoredMember[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as StoredMember[]) : [];
  } catch {
    return [];
  }
}

export function saveMember(record: StoredMember) {
  if (typeof window === "undefined") return;
  const all = getMembers();
  all.unshift(record);
  localStorage.setItem(KEY, JSON.stringify(all));
}

export function deleteMember(id: string) {
  if (typeof window === "undefined") return;
  const all = getMembers().filter((m) => m.id !== id);
  localStorage.setItem(KEY, JSON.stringify(all));
}
