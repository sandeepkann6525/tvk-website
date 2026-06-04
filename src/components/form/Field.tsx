import { useState, type ReactNode } from "react";

export type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  as?: "input" | "select" | "textarea";
  options?: string[];
  pattern?: string;
  value?: string;
  onChange?: (v: string) => void;
  maxLength?: number;
  uppercase?: boolean;
};

export function Field({ label, name, type = "text", required, placeholder, as = "input", options, pattern, value, onChange, maxLength, uppercase }: FieldProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-foreground">
        {label} {required && <span className="text-primary">*</span>}
      </span>
      {as === "select" ? (
        <select
          name={name}
          required={required}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="">Select…</option>
          {options?.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : as === "textarea" ? (
        <textarea
          name={name}
          required={required}
          placeholder={placeholder}
          maxLength={maxLength}
          rows={3}
          className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      ) : type === "file" ? (
        <input
          type="file"
          name={name}
          required={required}
          accept="image/*,.pdf"
          className="block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-4 file:py-2 file:text-sm file:font-semibold file:text-tvk-ink hover:file:bg-tvk-yellow-dark"
        />
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          placeholder={placeholder}
          pattern={pattern}
          maxLength={maxLength}
          onInput={uppercase ? (e) => { const t = e.currentTarget; t.value = t.value.toUpperCase(); } : undefined}
          className={`w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 ${uppercase ? "uppercase tracking-wider" : ""}`}
        />
      )}
    </label>
  );
}


export function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-card md:p-8">
      <h3 className="font-display text-2xl text-primary">{title}</h3>
      <div className="mt-6 grid gap-5 md:grid-cols-2">{children}</div>
    </div>
  );
}

export function useSubmit() {
  const [status, setStatus] = useState<null | { ok: boolean; id?: string; msg: string }>(null);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>, prefix: string) => {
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

    // Collect every field + file metadata
    const fields: Record<string, string> = {};
    const files: Record<string, { name: string; size: number; type: string }> = {};
    for (const [k, v] of form.entries()) {
      if (v instanceof File) {
        if (v.name) files[k] = { name: v.name, size: v.size, type: v.type };
      } else {
        fields[k] = String(v);
      }
    }
    if (pan) fields.pan = pan;

    const type: "Advocate" | "Social" = prefix.includes("ADV") ? "Advocate" : "Social";

    // Persist (lazy import keeps SSR clean)
    import("@/lib/memberStore").then(({ saveMember }) => {
      saveMember({ id, type, submittedAt: new Date().toISOString(), fields, files });
    });

    setStatus({ ok: true, id, msg: "Registration successful! Save your membership number." });
    (e.target as HTMLFormElement).reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return { status, onSubmit, clear: () => setStatus(null) };
}


export const TN_DISTRICTS = [
  "Ariyalur","Chengalpattu","Chennai","Coimbatore","Cuddalore","Dharmapuri","Dindigul","Erode","Kallakurichi","Kanchipuram","Kanyakumari","Karur","Krishnagiri","Madurai","Mayiladuthurai","Nagapattinam","Namakkal","Nilgiris","Perambalur","Pudukkottai","Ramanathapuram","Ranipet","Salem","Sivaganga","Tenkasi","Thanjavur","Theni","Thoothukudi","Tiruchirappalli","Tirunelveli","Tirupathur","Tiruppur","Tiruvallur","Tiruvannamalai","Tiruvarur","Vellore","Viluppuram","Virudhunagar",
];
