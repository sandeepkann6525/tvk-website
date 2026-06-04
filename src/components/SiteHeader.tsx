import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/register/advocate", label: "Advocate" },
  { to: "/register/social", label: "Social Member" },
  { to: "/admin/login", label: "Admin" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="TVK" width={44} height={44} className="h-11 w-11" />
          <div className="leading-tight">
            <div className="font-display text-xl text-primary">TVK 2026</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Tamilaga Vettri Kazhagam</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-md px-3 py-2 text-sm font-semibold text-foreground/80 transition hover:bg-secondary/40 hover:text-foreground"
              activeProps={{ className: "rounded-md px-3 py-2 text-sm font-semibold text-primary bg-secondary/60" }}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/register/advocate"
            className="ml-2 rounded-md bg-primary px-4 py-2 text-sm font-bold text-primary-foreground shadow-card transition hover:bg-tvk-red-dark"
          >
            Join Now
          </Link>
        </nav>
        <button className="md:hidden" onClick={() => setOpen((s) => !s)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-semibold text-foreground/80 hover:bg-secondary/40"
              >
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
