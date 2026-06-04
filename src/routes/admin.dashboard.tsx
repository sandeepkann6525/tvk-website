import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, UserCheck, HeartHandshake, MapPin, Search, Download, LogOut, Trash2, Eye, X, Copy, FileDown } from "lucide-react";
import logo from "@/assets/logo.png";
import { getMembers, deleteMember, type StoredMember } from "@/lib/memberStore";

export const Route = createFileRoute("/admin/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — TVK Admin" }] }),
  component: Dashboard,
});

// Demo seed (shown only when no real submissions exist yet)
const seed: StoredMember[] = [
  {
    id: "TVK-ADV-DEMO1", type: "Advocate", submittedAt: "2026-02-14T09:00:00Z",
    fields: { name: "Karthik Subramanian", father: "Subramanian R", dob: "1988-05-12", gender: "Male", mobile: "9876543210", email: "k.sub@tvk.in", address: "12, Mount Road", district: "Chennai", constituency: "Royapuram", state: "Tamil Nadu", pincode: "600002", bar: "TN/1234/2015", enrollment: "2015-06-01", experience: "11", spec: "Constitutional", pan: "ABCDE1234F", panName: "KARTHIK SUBRAMANIAN", aadhaarNo: "123412341234" },
    files: { aadhaar: { name: "aadhaar.pdf", size: 215300, type: "application/pdf" }, panDoc: { name: "pan.jpg", size: 88200, type: "image/jpeg" } },
  },
  {
    id: "TVK-SOC-DEMO1", type: "Social", submittedAt: "2026-02-10T10:30:00Z",
    fields: { name: "Arun Pandian", dob: "1995-09-22", gender: "Male", mobile: "9001112233", email: "arun@tvk.in", address: "44, Anna Nagar", district: "Madurai", constituency: "Madurai East", state: "Tamil Nadu", pincode: "625020", interests: "Youth Outreach", skills: "Public speaking, design", availability: "Weekends", activities: "Booth Management", pan: "FGHIJ5678K", panName: "ARUN PANDIAN", aadhaarNo: "432143214321" },
    files: { photo: { name: "arun.jpg", size: 120400, type: "image/jpeg" } },
  },
];

const FIELD_LABELS: Record<string, string> = {
  name: "Full Name", father: "Father's Name", dob: "Date of Birth", gender: "Gender",
  mobile: "Mobile", email: "Email", address: "Address", district: "District",
  constituency: "Constituency", state: "State", pincode: "Pincode",
  bar: "Bar Council #", enrollment: "Enrollment Date", experience: "Experience (yrs)", spec: "Specialization",
  interests: "Interests", skills: "Skills", availability: "Availability", activities: "Preferred Activities",
  pan: "PAN Number", panName: "Name as per PAN", aadhaarNo: "Aadhaar Number",
};

const FILE_LABELS: Record<string, string> = {
  aadhaar: "Aadhaar Card", panDoc: "PAN Card", barCert: "Bar Council Certificate",
  advId: "Advocate ID Card", photo: "Profile Photo",
};

function Dashboard() {
  const navigate = useNavigate();
  const [members, setMembers] = useState<StoredMember[]>([]);
  const [q, setQ] = useState("");
  const [type, setType] = useState<"all" | "Advocate" | "Social">("all");
  const [district, setDistrict] = useState("all");
  const [selected, setSelected] = useState<StoredMember | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && !sessionStorage.getItem("tvk_admin")) {
      navigate({ to: "/admin/login" });
      return;
    }
    const stored = getMembers();
    setMembers(stored.length > 0 ? stored : seed);
  }, [navigate]);

  const districts = useMemo(
    () => ["all", ...Array.from(new Set(members.map((m) => m.fields.district).filter(Boolean)))],
    [members],
  );

  const filtered = members.filter((m) => {
    const haystack = [m.id, m.fields.name, m.fields.mobile, m.fields.email, m.fields.constituency, m.fields.pan, m.fields.aadhaarNo]
      .filter(Boolean).join(" ").toLowerCase();
    const matchQ = !q || haystack.includes(q.toLowerCase());
    const matchT = type === "all" || m.type === type;
    const matchD = district === "all" || m.fields.district === district;
    return matchQ && matchT && matchD;
  });

  const stats = [
    { icon: Users, label: "Total Members", value: members.length, color: "bg-primary" },
    { icon: UserCheck, label: "Advocate Members", value: members.filter((m) => m.type === "Advocate").length, color: "bg-tvk-red-dark" },
    { icon: HeartHandshake, label: "Social Members", value: members.filter((m) => m.type === "Social").length, color: "bg-tvk-yellow-dark text-tvk-ink" },
    { icon: MapPin, label: "Districts Covered", value: new Set(members.map((m) => m.fields.district).filter(Boolean)).size, color: "bg-tvk-ink" },
  ];

  const exportCSV = () => {
    const allKeys = new Set<string>(["id", "type", "submittedAt"]);
    filtered.forEach((m) => Object.keys(m.fields).forEach((k) => allKeys.add(k)));
    const headers = Array.from(allKeys);
    const fileHeaders = ["uploaded_files"];
    const rows = [
      [...headers, ...fileHeaders],
      ...filtered.map((m) => [
        ...headers.map((h) => h === "id" ? m.id : h === "type" ? m.type : h === "submittedAt" ? m.submittedAt : m.fields[h] ?? ""),
        Object.entries(m.files).map(([k, f]) => `${k}:${f.name}`).join(" | "),
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `tvk-members-${Date.now()}.csv`;
    a.click();
  };

  const remove = (id: string) => {
    deleteMember(id);
    setMembers((ms) => ms.filter((x) => x.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  const logout = () => { sessionStorage.removeItem("tvk_admin"); navigate({ to: "/admin/login" }); };

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="TVK" width={40} height={40} className="h-10 w-10" />
            <div>
              <div className="font-display text-lg text-primary leading-none">TVK Admin</div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Super Admin</div>
            </div>
          </Link>
          <button onClick={logout} className="flex items-center gap-2 rounded-md border border-input px-3 py-2 text-sm font-semibold hover:bg-muted">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="font-display text-4xl">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">Membership across Tamil Nadu, live.</p>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="rounded-2xl bg-card p-5 shadow-card"
            >
              <div className={`grid h-11 w-11 place-items-center rounded-lg text-white ${s.color}`}>
                <s.icon size={20} />
              </div>
              <div className="mt-3 font-display text-4xl">{s.value.toLocaleString("en-IN")}</div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl bg-card p-5 shadow-card">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3 top-2.5 text-muted-foreground" size={18} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by name, ID, mobile, PAN…"
                className="w-full rounded-md border border-input bg-background pl-10 pr-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <select value={type} onChange={(e) => setType(e.target.value as "all" | "Advocate" | "Social")} className="rounded-md border border-input bg-background px-3 py-2.5 text-sm">
              <option value="all">All Members</option>
              <option value="Advocate">Advocate</option>
              <option value="Social">Social</option>
            </select>
            <select value={district} onChange={(e) => setDistrict(e.target.value)} className="rounded-md border border-input bg-background px-3 py-2.5 text-sm">
              {districts.map((d) => <option key={d} value={d}>{d === "all" ? "All Districts" : d}</option>)}
            </select>
            <button onClick={exportCSV} className="ml-auto flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:bg-tvk-red-dark">
              <Download size={16} /> Export CSV
            </button>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="py-3 pr-3">Membership #</th>
                  <th className="py-3 pr-3">Name</th>
                  <th className="py-3 pr-3">Type</th>
                  <th className="py-3 pr-3">District</th>
                  <th className="py-3 pr-3">Constituency</th>
                  <th className="py-3 pr-3">Mobile</th>
                  <th className="py-3 pr-3">Submitted</th>
                  <th className="py-3 pr-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((m) => (
                  <tr key={m.id} className="border-b border-border/60 hover:bg-muted/40">
                    <td className="py-3 pr-3 font-mono text-xs text-primary">{m.id}</td>
                    <td className="py-3 pr-3 font-semibold">{m.fields.name}</td>
                    <td className="py-3 pr-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${m.type === "Advocate" ? "bg-primary/10 text-primary" : "bg-secondary text-tvk-ink"}`}>
                        {m.type}
                      </span>
                    </td>
                    <td className="py-3 pr-3">{m.fields.district}</td>
                    <td className="py-3 pr-3">{m.fields.constituency}</td>
                    <td className="py-3 pr-3 font-mono text-xs">{m.fields.mobile}</td>
                    <td className="py-3 pr-3 text-muted-foreground">{m.submittedAt.slice(0, 10)}</td>
                    <td className="py-3 pr-3">
                      <div className="flex gap-2">
                        <button onClick={() => setSelected(m)} className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-tvk-ink" aria-label="View details">
                          <Eye size={16} />
                        </button>
                        <button onClick={() => remove(m.id)} className="rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive" aria-label="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={8} className="py-10 text-center text-muted-foreground">No members match the current filters.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <DetailDrawer member={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

function DetailDrawer({ member, onClose }: { member: StoredMember | null; onClose: () => void }) {
  const sections = member ? buildSections(member) : [];

  const copyId = () => member && navigator.clipboard.writeText(member.id);
  const exportJSON = () => {
    if (!member) return;
    const blob = new Blob([JSON.stringify(member, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${member.id}.json`;
    a.click();
  };

  return (
    <AnimatePresence>
      {member && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-tvk-ink/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 240 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-xl overflow-y-auto bg-background shadow-bold"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-6 py-4 backdrop-blur">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{member.type} Member</div>
                <div className="font-mono text-sm font-bold text-primary">{member.id}</div>
              </div>
              <button onClick={onClose} className="rounded-md p-2 text-muted-foreground hover:bg-muted">
                <X size={20} />
              </button>
            </div>

            <div className="px-6 py-6">
              <h2 className="font-display text-3xl">{member.fields.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Submitted {new Date(member.submittedAt).toLocaleString("en-IN")}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={copyId} className="flex items-center gap-2 rounded-md border border-input px-3 py-2 text-xs font-semibold hover:bg-muted">
                  <Copy size={14} /> Copy ID
                </button>
                <button onClick={exportJSON} className="flex items-center gap-2 rounded-md border border-input px-3 py-2 text-xs font-semibold hover:bg-muted">
                  <FileDown size={14} /> Export JSON
                </button>
              </div>

              {sections.map((s) => s.items.length > 0 && (
                <section key={s.title} className="mt-7">
                  <h3 className="font-display text-sm uppercase tracking-widest text-primary">{s.title}</h3>
                  <dl className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {s.items.map((it) => (
                      <div key={it.label} className="rounded-lg border border-border bg-card p-3">
                        <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">{it.label}</dt>
                        <dd className="mt-1 break-words text-sm font-medium text-foreground">{it.value || "—"}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}

              {Object.keys(member.files).length > 0 && (
                <section className="mt-7">
                  <h3 className="font-display text-sm uppercase tracking-widest text-primary">Uploaded Documents</h3>
                  <ul className="mt-3 space-y-2">
                    {Object.entries(member.files).map(([key, f]) => (
                      <li key={key} className="flex items-center justify-between rounded-lg border border-border bg-card p-3">
                        <div>
                          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{FILE_LABELS[key] ?? key}</div>
                          <div className="text-sm font-medium">{f.name}</div>
                        </div>
                        <div className="text-xs text-muted-foreground">{(f.size / 1024).toFixed(1)} KB</div>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-[11px] text-muted-foreground">
                    File contents aren't transferred in local-only mode — only metadata is recorded.
                  </p>
                </section>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function buildSections(m: StoredMember) {
  const f = m.fields;
  const pick = (...keys: string[]) =>
    keys.filter((k) => f[k] !== undefined && f[k] !== "").map((k) => ({ label: FIELD_LABELS[k] ?? k, value: f[k] }));

  return [
    { title: "Personal", items: pick("name", "father", "dob", "gender") },
    { title: "Contact", items: pick("mobile", "email") },
    { title: "Address", items: pick("address", "district", "constituency", "state", "pincode") },
    { title: "Professional (Advocate)", items: pick("bar", "enrollment", "experience", "spec") },
    { title: "Volunteer (Social)", items: pick("interests", "skills", "availability", "activities") },
    { title: "Identity & PAN", items: pick("pan", "panName", "aadhaarNo") },
  ];
}
