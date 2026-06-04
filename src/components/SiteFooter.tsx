import { Link } from "@tanstack/react-router";
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-tvk-ink text-white">
      <div className="stripe-divider" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="TVK" width={48} height={48} className="h-12 w-12" />
            <div>
              <div className="font-display text-2xl text-tvk-yellow">TVK 2026</div>
              <div className="text-xs uppercase tracking-widest text-white/60">Vettri Kazhagam</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/70">
            Tamilaga Vettri Kazhagam — the people's movement for a victorious Tamil Nadu, founded under the leadership of Vijay.
          </p>
        </div>
        <div>
          <h4 className="font-display text-lg text-tvk-yellow">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            <li><Link to="/" className="hover:text-tvk-yellow">Home</Link></li>
            <li><Link to="/register/advocate" className="hover:text-tvk-yellow">Advocate Registration</Link></li>
            <li><Link to="/register/social" className="hover:text-tvk-yellow">Social Member</Link></li>
            <li><Link to="/admin/login" className="hover:text-tvk-yellow">Admin Portal</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg text-tvk-yellow">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-white/75">
            <li className="flex items-center gap-2"><MapPin size={16} /><span>Chennai, Tamil Nadu</span></li>
            <li className="flex items-center gap-2"><Phone size={16} /><span>+91 044 0000 0000</span></li>
            <li className="flex items-center gap-2"><Mail size={16} /><span>support@tvk2026.in</span></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg text-tvk-yellow">Follow the Movement</h4>
          <div className="mt-3 flex gap-3">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-tvk-red">
                <Icon size={18} />
              </a>
            ))}
          </div>
          <div className="mt-6 text-xs text-white/50">
            <Link to="/" className="hover:text-tvk-yellow">Privacy Policy</Link> · <Link to="/" className="hover:text-tvk-yellow">Terms</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © 2026 Tamilaga Vettri Kazhagam. All rights reserved.
      </div>
    </footer>
  );
}
