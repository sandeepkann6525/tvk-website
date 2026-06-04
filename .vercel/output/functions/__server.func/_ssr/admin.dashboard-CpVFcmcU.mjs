import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { l as logo } from "./logo-DCF6D-9E.mjs";
import { getMembers, deleteMember } from "./memberStore-QbnMsyYq.mjs";
import { U as Users, q as UserCheck, H as HeartHandshake, k as MapPin, r as LogOut, s as Search, D as Download, E as Eye, t as Trash2, X, u as Copy, v as FileDown } from "../_libs/lucide-react.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const seed = [{
  id: "TVK-ADV-DEMO1",
  type: "Advocate",
  submittedAt: "2026-02-14T09:00:00Z",
  fields: {
    name: "Karthik Subramanian",
    father: "Subramanian R",
    dob: "1988-05-12",
    gender: "Male",
    mobile: "9876543210",
    email: "k.sub@tvk.in",
    address: "12, Mount Road",
    district: "Chennai",
    constituency: "Royapuram",
    state: "Tamil Nadu",
    pincode: "600002",
    bar: "TN/1234/2015",
    enrollment: "2015-06-01",
    experience: "11",
    spec: "Constitutional",
    pan: "ABCDE1234F",
    panName: "KARTHIK SUBRAMANIAN",
    aadhaarNo: "123412341234"
  },
  files: {
    aadhaar: {
      name: "aadhaar.pdf",
      size: 215300,
      type: "application/pdf"
    },
    panDoc: {
      name: "pan.jpg",
      size: 88200,
      type: "image/jpeg"
    }
  }
}, {
  id: "TVK-SOC-DEMO1",
  type: "Social",
  submittedAt: "2026-02-10T10:30:00Z",
  fields: {
    name: "Arun Pandian",
    dob: "1995-09-22",
    gender: "Male",
    mobile: "9001112233",
    email: "arun@tvk.in",
    address: "44, Anna Nagar",
    district: "Madurai",
    constituency: "Madurai East",
    state: "Tamil Nadu",
    pincode: "625020",
    interests: "Youth Outreach",
    skills: "Public speaking, design",
    availability: "Weekends",
    activities: "Booth Management",
    pan: "FGHIJ5678K",
    panName: "ARUN PANDIAN",
    aadhaarNo: "432143214321"
  },
  files: {
    photo: {
      name: "arun.jpg",
      size: 120400,
      type: "image/jpeg"
    }
  }
}];
const FIELD_LABELS = {
  name: "Full Name",
  father: "Father's Name",
  dob: "Date of Birth",
  gender: "Gender",
  mobile: "Mobile",
  email: "Email",
  address: "Address",
  district: "District",
  constituency: "Constituency",
  state: "State",
  pincode: "Pincode",
  bar: "Bar Council #",
  enrollment: "Enrollment Date",
  experience: "Experience (yrs)",
  spec: "Specialization",
  interests: "Interests",
  skills: "Skills",
  availability: "Availability",
  activities: "Preferred Activities",
  pan: "PAN Number",
  panName: "Name as per PAN",
  aadhaarNo: "Aadhaar Number"
};
const FILE_LABELS = {
  aadhaar: "Aadhaar Card",
  panDoc: "PAN Card",
  barCert: "Bar Council Certificate",
  advId: "Advocate ID Card",
  photo: "Profile Photo"
};
function Dashboard() {
  const navigate = useNavigate();
  const [members, setMembers] = reactExports.useState([]);
  const [q, setQ] = reactExports.useState("");
  const [type, setType] = reactExports.useState("all");
  const [district, setDistrict] = reactExports.useState("all");
  const [selected, setSelected] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (typeof window !== "undefined" && !sessionStorage.getItem("tvk_admin")) {
      navigate({
        to: "/admin/login"
      });
      return;
    }
    const stored = getMembers();
    setMembers(stored.length > 0 ? stored : seed);
  }, [navigate]);
  const districts = reactExports.useMemo(() => ["all", ...Array.from(new Set(members.map((m) => m.fields.district).filter(Boolean)))], [members]);
  const filtered = members.filter((m) => {
    const haystack = [m.id, m.fields.name, m.fields.mobile, m.fields.email, m.fields.constituency, m.fields.pan, m.fields.aadhaarNo].filter(Boolean).join(" ").toLowerCase();
    const matchQ = !q || haystack.includes(q.toLowerCase());
    const matchT = type === "all" || m.type === type;
    const matchD = district === "all" || m.fields.district === district;
    return matchQ && matchT && matchD;
  });
  const stats = [{
    icon: Users,
    label: "Total Members",
    value: members.length,
    color: "bg-primary"
  }, {
    icon: UserCheck,
    label: "Advocate Members",
    value: members.filter((m) => m.type === "Advocate").length,
    color: "bg-tvk-red-dark"
  }, {
    icon: HeartHandshake,
    label: "Social Members",
    value: members.filter((m) => m.type === "Social").length,
    color: "bg-tvk-yellow-dark text-tvk-ink"
  }, {
    icon: MapPin,
    label: "Districts Covered",
    value: new Set(members.map((m) => m.fields.district).filter(Boolean)).size,
    color: "bg-tvk-ink"
  }];
  const exportCSV = () => {
    const allKeys = /* @__PURE__ */ new Set(["id", "type", "submittedAt"]);
    filtered.forEach((m) => Object.keys(m.fields).forEach((k) => allKeys.add(k)));
    const headers = Array.from(allKeys);
    const fileHeaders = ["uploaded_files"];
    const rows = [[...headers, ...fileHeaders], ...filtered.map((m) => [...headers.map((h) => h === "id" ? m.id : h === "type" ? m.type : h === "submittedAt" ? m.submittedAt : m.fields[h] ?? ""), Object.entries(m.files).map(([k, f]) => `${k}:${f.name}`).join(" | ")])];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], {
      type: "text/csv"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `tvk-members-${Date.now()}.csv`;
    a.click();
  };
  const remove = (id) => {
    deleteMember(id);
    setMembers((ms) => ms.filter((x) => x.id !== id));
    if (selected?.id === id) setSelected(null);
  };
  const logout = () => {
    sessionStorage.removeItem("tvk_admin");
    navigate({
      to: "/admin/login"
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-muted/30", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between px-4 py-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logo, alt: "TVK", width: 40, height: 40, className: "h-10 w-10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-lg text-primary leading-none", children: "TVK Admin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-widest text-muted-foreground", children: "Super Admin" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: logout, className: "flex items-center gap-2 rounded-md border border-input px-3 py-2 text-sm font-semibold hover:bg-muted", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 16 }),
        " Logout"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-7xl px-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl", children: "Dashboard Overview" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Membership across Tamil Nadu, live." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4", children: stats.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 20
      }, animate: {
        opacity: 1,
        y: 0
      }, transition: {
        duration: 0.3,
        delay: i * 0.05
      }, className: "rounded-2xl bg-card p-5 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid h-11 w-11 place-items-center rounded-lg text-white ${s.color}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { size: 20 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 font-display text-4xl", children: s.value.toLocaleString("en-IN") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: s.label })
      ] }, s.label)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 rounded-2xl bg-card p-5 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[220px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-2.5 text-muted-foreground", size: 18 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "Search by name, ID, mobile, PAN…", className: "w-full rounded-md border border-input bg-background pl-10 pr-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: type, onChange: (e) => setType(e.target.value), className: "rounded-md border border-input bg-background px-3 py-2.5 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "All Members" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Advocate", children: "Advocate" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Social", children: "Social" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: district, onChange: (e) => setDistrict(e.target.value), className: "rounded-md border border-input bg-background px-3 py-2.5 text-sm", children: districts.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: d, children: d === "all" ? "All Districts" : d }, d)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: exportCSV, className: "ml-auto flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground hover:bg-tvk-red-dark", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 16 }),
            " Export CSV"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 pr-3", children: "Membership #" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 pr-3", children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 pr-3", children: "Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 pr-3", children: "District" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 pr-3", children: "Constituency" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 pr-3", children: "Mobile" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 pr-3", children: "Submitted" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 pr-3", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
            filtered.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/60 hover:bg-muted/40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-3 font-mono text-xs text-primary", children: m.id }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-3 font-semibold", children: m.fields.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `rounded-full px-2.5 py-0.5 text-xs font-bold ${m.type === "Advocate" ? "bg-primary/10 text-primary" : "bg-secondary text-tvk-ink"}`, children: m.type }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-3", children: m.fields.district }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-3", children: m.fields.constituency }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-3 font-mono text-xs", children: m.fields.mobile }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-3 text-muted-foreground", children: m.submittedAt.slice(0, 10) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 pr-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setSelected(m), className: "rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-tvk-ink", "aria-label": "View details", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(m.id), className: "rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive", "aria-label": "Delete", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 }) })
              ] }) })
            ] }, m.id)),
            filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 8, className: "py-10 text-center text-muted-foreground", children: "No members match the current filters." }) })
          ] })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DetailDrawer, { member: selected, onClose: () => setSelected(null) })
  ] });
}
function DetailDrawer({
  member,
  onClose
}) {
  const sections = member ? buildSections(member) : [];
  const copyId = () => member && navigator.clipboard.writeText(member.id);
  const exportJSON = () => {
    if (!member) return;
    const blob = new Blob([JSON.stringify(member, null, 2)], {
      type: "application/json"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${member.id}.json`;
    a.click();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: member && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0
    }, animate: {
      opacity: 1
    }, exit: {
      opacity: 0
    }, className: "fixed inset-0 z-50 bg-tvk-ink/60 backdrop-blur-sm", onClick: onClose }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.aside, { initial: {
      x: "100%"
    }, animate: {
      x: 0
    }, exit: {
      x: "100%"
    }, transition: {
      type: "spring",
      damping: 28,
      stiffness: 240
    }, className: "fixed right-0 top-0 z-50 h-full w-full max-w-xl overflow-y-auto bg-background shadow-bold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-6 py-4 backdrop-blur", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: [
            member.type,
            " Member"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-sm font-bold text-primary", children: member.id })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: onClose, className: "rounded-md p-2 text-muted-foreground hover:bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20 }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl", children: member.fields.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1 text-sm text-muted-foreground", children: [
          "Submitted ",
          new Date(member.submittedAt).toLocaleString("en-IN")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: copyId, className: "flex items-center gap-2 rounded-md border border-input px-3 py-2 text-xs font-semibold hover:bg-muted", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 14 }),
            " Copy ID"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: exportJSON, className: "flex items-center gap-2 rounded-md border border-input px-3 py-2 text-xs font-semibold hover:bg-muted", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileDown, { size: 14 }),
            " Export JSON"
          ] })
        ] }),
        sections.map((s) => s.items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-7", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm uppercase tracking-widest text-primary", children: s.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("dl", { className: "mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2", children: s.items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border bg-card p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-[11px] uppercase tracking-wider text-muted-foreground", children: it.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "mt-1 break-words text-sm font-medium text-foreground", children: it.value || "—" })
          ] }, it.label)) })
        ] }, s.title)),
        Object.keys(member.files).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mt-7", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-sm uppercase tracking-widest text-primary", children: "Uploaded Documents" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 space-y-2", children: Object.entries(member.files).map(([key, f]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center justify-between rounded-lg border border-border bg-card p-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-wider text-muted-foreground", children: FILE_LABELS[key] ?? key }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium", children: f.name })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
              (f.size / 1024).toFixed(1),
              " KB"
            ] })
          ] }, key)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-[11px] text-muted-foreground", children: "File contents aren't transferred in local-only mode — only metadata is recorded." })
        ] })
      ] })
    ] })
  ] }) });
}
function buildSections(m) {
  const f = m.fields;
  const pick = (...keys) => keys.filter((k) => f[k] !== void 0 && f[k] !== "").map((k) => ({
    label: FIELD_LABELS[k] ?? k,
    value: f[k]
  }));
  return [{
    title: "Personal",
    items: pick("name", "father", "dob", "gender")
  }, {
    title: "Contact",
    items: pick("mobile", "email")
  }, {
    title: "Address",
    items: pick("address", "district", "constituency", "state", "pincode")
  }, {
    title: "Professional (Advocate)",
    items: pick("bar", "enrollment", "experience", "spec")
  }, {
    title: "Volunteer (Social)",
    items: pick("interests", "skills", "availability", "activities")
  }, {
    title: "Identity & PAN",
    items: pick("pan", "panName", "aadhaarNo")
  }];
}
export {
  Dashboard as component
};
