const KEY = "tvk_members";
function getMembers() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function saveMember(record) {
  if (typeof window === "undefined") return;
  const all = getMembers();
  all.unshift(record);
  localStorage.setItem(KEY, JSON.stringify(all));
}
function deleteMember(id) {
  if (typeof window === "undefined") return;
  const all = getMembers().filter((m) => m.id !== id);
  localStorage.setItem(KEY, JSON.stringify(all));
}
export {
  deleteMember,
  getMembers,
  saveMember
};
