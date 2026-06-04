import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
function Field({ label, name, type = "text", required, placeholder, as = "input", options, pattern, value, onChange, maxLength, uppercase }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "mb-1.5 block text-sm font-semibold text-foreground", children: [
      label,
      " ",
      required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "*" })
    ] }),
    as === "select" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        name,
        required,
        value,
        onChange: (e) => onChange?.(e.target.value),
        className: "w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select…" }),
          options?.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o))
        ]
      }
    ) : as === "textarea" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        name,
        required,
        placeholder,
        maxLength,
        rows: 3,
        className: "w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      }
    ) : type === "file" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "file",
        name,
        required,
        accept: "image/*,.pdf",
        className: "block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-4 file:py-2 file:text-sm file:font-semibold file:text-tvk-ink hover:file:bg-tvk-yellow-dark"
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type,
        name,
        required,
        placeholder,
        pattern,
        maxLength,
        onInput: uppercase ? (e) => {
          const t = e.currentTarget;
          t.value = t.value.toUpperCase();
        } : void 0,
        className: `w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 ${uppercase ? "uppercase tracking-wider" : ""}`
      }
    )
  ] });
}
function FormSection({ title, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-6 shadow-card md:p-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-primary", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 grid gap-5 md:grid-cols-2", children })
  ] });
}
function useSubmit() {
  const [status, setStatus] = reactExports.useState(null);
  const onSubmit = (e, prefix) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const mobile = String(form.get("mobile") || "");
    if (!/^\d{10}$/.test(mobile)) {
      setStatus({ ok: false, msg: "Mobile must be a valid 10-digit number." });
      return;
    }
    const pan = String(form.get("pan") || "").toUpperCase();
    if (pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
      setStatus({ ok: false, msg: "PAN must be in format ABCDE1234F." });
      return;
    }
    const id = `${prefix}-${Date.now().toString(36).toUpperCase()}`;
    const fields = {};
    const files = {};
    for (const [k, v] of form.entries()) {
      if (v instanceof File) {
        if (v.name) files[k] = { name: v.name, size: v.size, type: v.type };
      } else {
        fields[k] = String(v);
      }
    }
    if (pan) fields.pan = pan;
    const type = prefix.includes("ADV") ? "Advocate" : "Social";
    import("./memberStore-QbnMsyYq.mjs").then(({ saveMember }) => {
      saveMember({ id, type, submittedAt: (/* @__PURE__ */ new Date()).toISOString(), fields, files });
    });
    setStatus({ ok: true, id, msg: "Registration successful! Save your membership number." });
    e.target.reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return { status, onSubmit, clear: () => setStatus(null) };
}
const TN_DISTRICTS = [
  "Ariyalur",
  "Chengalpattu",
  "Chennai",
  "Coimbatore",
  "Cuddalore",
  "Dharmapuri",
  "Dindigul",
  "Erode",
  "Kallakurichi",
  "Kanchipuram",
  "Kanyakumari",
  "Karur",
  "Krishnagiri",
  "Madurai",
  "Mayiladuthurai",
  "Nagapattinam",
  "Namakkal",
  "Nilgiris",
  "Perambalur",
  "Pudukkottai",
  "Ramanathapuram",
  "Ranipet",
  "Salem",
  "Sivaganga",
  "Tenkasi",
  "Thanjavur",
  "Theni",
  "Thoothukudi",
  "Tiruchirappalli",
  "Tirunelveli",
  "Tirupathur",
  "Tiruppur",
  "Tiruvallur",
  "Tiruvannamalai",
  "Tiruvarur",
  "Vellore",
  "Viluppuram",
  "Virudhunagar"
];
export {
  FormSection as F,
  TN_DISTRICTS as T,
  Field as a,
  useSubmit as u
};
