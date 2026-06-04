import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import logo from "@/assets/logo.png";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin Login — TVK Portal" },
      { name: "description", content: "TVK admin portal login." },
    ],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const u = String(f.get("username"));
    const p = String(f.get("password"));
    // demo auth (frontend only)
    if (u === "admin" && p === "tvk2026") {
      sessionStorage.setItem("tvk_admin", "1");
      navigate({ to: "/admin/dashboard" });
    } else {
      setErr("Invalid credentials. Try admin / tvk2026 (demo).");
    }
  };
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="relative hidden bg-gradient-hero p-12 text-white md:block">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-tvk-yellow/30 blur-3xl" />
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="TVK" width={48} height={48} className="h-12 w-12" />
          <div className="font-display text-2xl">TVK 2026</div>
        </Link>
        <div className="relative mt-32">
          <h2 className="font-display text-5xl">Admin Control Centre</h2>
          <p className="mt-4 max-w-md text-white/85">
            Manage advocate and social memberships, district statistics and exports — all in one secure portal.
          </p>
          <div className="mt-10 flex items-center gap-3 text-sm text-white/80">
            <ShieldCheck className="text-tvk-yellow" /> JWT-secured · Role-based access
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center bg-background p-6">
        <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-card">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Lock />
          </div>
          <h1 className="mt-4 font-display text-3xl">Sign in</h1>
          <p className="mt-1 text-sm text-muted-foreground">Access the TVK admin dashboard.</p>

          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold">Username</span>
              <input name="username" required className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold">Password</span>
              <input name="password" type="password" required className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" />
            </label>
          </div>

          {err && <p className="mt-3 text-sm text-destructive">{err}</p>}

          <button className="mt-6 w-full rounded-md bg-primary py-2.5 text-sm font-bold uppercase tracking-wider text-primary-foreground hover:bg-tvk-red-dark">
            Sign in
          </button>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Demo: <span className="font-mono">admin / tvk2026</span>
          </p>
        </form>
      </div>
    </div>
  );
}
