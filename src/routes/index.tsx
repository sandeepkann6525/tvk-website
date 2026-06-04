import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { GraduationCap, Briefcase, HeartHandshake, Landmark, Cpu, Users, ShieldCheck, Network, UserPlus, Megaphone, Flag, Vote, Mic2, Trophy, CheckCircle2, Scale, Gavel, BookOpen } from "lucide-react";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import advocateHero from "@/assets/advocate-hero.jpg";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroSlider } from "@/components/HeroSlider";
import { Counter } from "@/components/Counter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TVK Membership Portal 2026 — Join the Movement" },
      { name: "description", content: "Welcome to Tamilaga Vettri Kazhagam. Register as Advocate or Social Member and stand with Vijay for Tamil Nadu 2026." },
      { property: "og:title", content: "TVK Membership Portal 2026" },
      { property: "og:description", content: "Vijay's people-powered movement. Register today." },
    ],
  }),
  component: Home,
});

const visionItems = [
  { icon: Users, title: "Youth Empowerment", desc: "Skill, voice and opportunity for every young Tamilian." },
  { icon: GraduationCap, title: "Education Development", desc: "Equal access, modern classrooms and world-class universities." },
  { icon: Briefcase, title: "Employment Opportunities", desc: "Jobs at home — industries, startups and dignified livelihoods." },
  { icon: HeartHandshake, title: "Social Welfare", desc: "Healthcare, housing and dignity for the last family in the village." },
  { icon: Landmark, title: "Good Governance", desc: "Transparent, accountable, corruption-free administration." },
  { icon: Cpu, title: "Digital Tamil Nadu", desc: "Technology that serves citizens, not the other way around." },
];

const features = [
  { icon: UserPlus, title: "Advocate Member Registration", desc: "A statewide network of legal minds defending the people." },
  { icon: Megaphone, title: "Social Member Registration", desc: "Volunteers, organisers and changemakers in every district." },
  { icon: ShieldCheck, title: "Secure Data Management", desc: "Encrypted records, document verification, privacy by design." },
  { icon: Network, title: "Statewide Membership Network", desc: "From Kanyakumari to Chennai — every constituency, connected." },
];

function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <SiteHeader />
      <HeroSlider />

      {/* About Vijay */}
      <section className="relative mx-auto max-w-7xl px-4 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-widest text-tvk-ink">
              About the Leader
            </span>
            <h2 className="mt-4 font-display text-5xl text-foreground md:text-6xl">
              Vijay — <span className="text-gradient-victory">Founder, TVK</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              From the silver screen to the political stage, Vijay carries one message: a Tamil Nadu built
              for its people. As Founder of <strong className="text-foreground">Tamilaga Vettri Kazhagam</strong>,
              he leads a generational movement rooted in youth empowerment, education, employment, social
              welfare, good governance and a digital, self-reliant state.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { k: "2024", v: "Party Founded" },
                { k: "234", v: "Constituencies" },
                { k: "2026", v: "Vettri Year" },
              ].map((s) => (
                <div key={s.v} className="rounded-xl border border-border bg-card p-4 text-center shadow-card">
                  <div className="font-display text-3xl text-primary">{s.k}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {visionItems.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-bold"
              >
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-victory text-white">
                  <v.icon size={22} />
                </div>
                <h3 className="mt-3 font-display text-lg">{v.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted/40 py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
              What You Get
            </span>
            <h2 className="mt-4 font-display text-5xl">A Portal Built for the People</h2>
            <p className="mt-3 text-muted-foreground">
              Two membership tracks. One movement. Designed for transparency, scale and trust.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-2xl bg-card p-6 shadow-card"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <f.icon size={22} />
                </div>
                <h3 className="mt-4 font-display text-xl">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-tvk-ink py-24 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-5xl text-white">The Movement, In Numbers</h2>
            <p className="mt-3 text-white/70">Live counters from every district of Tamil Nadu.</p>
          </div>
          <div className="mt-14 grid gap-8 text-center md:grid-cols-4">
            {[
              { v: 1248750, label: "Total Members", suffix: "+" },
              { v: 18420, label: "Advocate Members", suffix: "+" },
              { v: 1230330, label: "Social Members", suffix: "+" },
              { v: 38, label: "Districts Covered", suffix: "/38" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-8">
                <Counter to={s.v} suffix={s.suffix} />
                <div className="mt-2 text-sm uppercase tracking-widest text-white/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image + Content Two-Section */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl bg-gradient-victory" />
            <img
              src={hero2}
              alt="TVK rally with supporters"
              className="relative h-[480px] w-full rounded-3xl object-cover shadow-bold"
            />
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-tvk-ink p-6 text-white shadow-bold md:block">
              <div className="font-display text-4xl text-tvk-yellow">12.4L+</div>
              <div className="text-xs uppercase tracking-widest text-white/70">Strong Members</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
              Our Promise
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              A People's Party. <br />Built House by House.
            </h2>
            <p className="mt-5 text-muted-foreground">
              TVK is not just a party — it is a promise to every Tamil family. We organise in
              every village, every street, every college and every workplace. Real people, real
              change, real accountability.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Transparent membership records, verified digitally",
                "Direct line from booth volunteer to state leadership",
                "Welfare schemes designed with the community",
                "Zero tolerance for corruption and dynasty politics",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-primary" size={20} />
                  <span className="text-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Advocate Network — Parallax */}
      <AdvocateParallax />

      {/* 3-Card Registration Tracks */}
      <RegistrationTracks />



      {/* Journey — Circle Animation */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary">
            The Journey
          </span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">From Vision to Vettri</h2>
          <p className="mt-3 text-muted-foreground">
            The people's movement, mapped around one circle — from foundation to the 2026 victory.
          </p>
        </div>

        <JourneyCircle />
      </section>


      {/* Second Image + Content (reversed) */}
      <section className="bg-tvk-ink py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-2 md:order-1"
          >
            <span className="inline-block rounded-full bg-tvk-yellow px-3 py-1 text-xs font-bold uppercase tracking-widest text-tvk-ink">
              Join the Cadre
            </span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">
              Your District. <br />Your Booth. <span className="text-tvk-yellow">Your Victory.</span>
            </h2>
            <p className="mt-5 text-white/80">
              Every registered member is mapped to a booth and a district coordinator. You
              receive direct updates, training invitations and a verified TVK membership ID with
              QR code for every event and election duty.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[{ k: "38", v: "Districts" }, { k: "234", v: "Constituencies" }, { k: "68K+", v: "Booths" }].map((s) => (
                <div key={s.v} className="rounded-xl border border-white/15 bg-white/5 p-4 text-center">
                  <div className="font-display text-2xl text-tvk-yellow">{s.k}</div>
                  <div className="text-[11px] uppercase tracking-widest text-white/70">{s.v}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 md:order-2"
          >
            <img
              src={hero3}
              alt="TVK volunteers at a district event"
              className="h-[480px] w-full rounded-3xl object-cover shadow-bold"
            />
          </motion.div>
        </div>
      </section>



      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-hero py-24 text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-tvk-yellow/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-tvk-yellow/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-display text-5xl md:text-6xl">Vettri 2026 starts with you.</h2>
          <p className="mt-4 text-lg text-white/85">
            Pick your path. Stand with Vijay. Build the next Tamil Nadu.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/register/advocate" className="rounded-md bg-tvk-yellow px-7 py-3 text-sm font-bold uppercase tracking-wider text-tvk-ink shadow-bold hover:bg-tvk-yellow-dark">
              Register as Advocate
            </Link>
            <Link to="/register/social" className="rounded-md border-2 border-white bg-transparent px-7 py-3 text-sm font-bold uppercase tracking-wider text-white hover:bg-white hover:text-tvk-ink">
              Register as Social Member
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

const journey = [
  { year: "Feb 2024", icon: Flag, title: "TVK Founded", desc: "Vijay launches Tamilaga Vettri Kazhagam in Chennai with a manifesto for the people." },
  { year: "Oct 2024", icon: Mic2, title: "First State Conference", desc: "Vikravandi conference — lakhs of cadres rally behind the six pillars." },
  { year: "2025", icon: Users, title: "Membership Drive", desc: "Booth-level expansion across all 234 constituencies of Tamil Nadu." },
  { year: "Late 2025", icon: Vote, title: "Election Preparation", desc: "Candidate selection, alliance talks and policy white-papers released." },
  { year: "2026", icon: Trophy, title: "Vettri 2026", desc: "Tamil Nadu Legislative Assembly elections — a people's mandate." },
];

function JourneyCircle() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((p: number) => (p + 1) % journey.length), 2800);
    return () => clearInterval(t);
  }, []);

  const radius = 38; // % of container
  return (
    <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
      {/* Circle */}
      <div className="relative mx-auto aspect-square w-full max-w-[460px]">
        {/* rotating dashed ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        {/* inner ring */}
        <div className="absolute inset-[14%] rounded-full border border-border bg-card/70 backdrop-blur shadow-card" />

        {/* center — active milestone */}
        <div className="absolute inset-0 grid place-items-center px-10 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              transition={{ duration: 0.45 }}
            >
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-victory text-white shadow-bold">
                {(() => { const I = journey[active].icon; return <I size={22} />; })()}
              </div>
              <div className="mt-3 font-display text-xs uppercase tracking-widest text-primary">
                {journey[active].year}
              </div>
              <div className="mt-1 font-display text-xl leading-tight">{journey[active].title}</div>
              <p className="mt-2 text-xs text-muted-foreground">{journey[active].desc}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* milestone dots around circle */}
        {journey.map((m, idx) => {
          const angle = (idx / journey.length) * 2 * Math.PI - Math.PI / 2;
          const x = 50 + radius * Math.cos(angle);
          const y = 50 + radius * Math.sin(angle);
          const isActive = idx === active;
          return (
            <button
              key={m.year}
              onClick={() => setActive(idx)}
              aria-label={m.title}
              className="absolute"
              style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
            >
              <div
                className={`grid h-12 w-12 place-items-center rounded-full border-2 transition-all ${
                  isActive
                    ? "scale-110 border-tvk-yellow bg-primary text-white shadow-bold"
                    : "border-border bg-card text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                <m.icon size={18} />
              </div>
              {isActive && (
                <motion.span
                  layoutId="journey-pulse"
                  className="absolute inset-0 -z-10 rounded-full bg-primary/30 blur-xl"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend list */}
      <ul className="space-y-3">
        {journey.map((m, idx) => {
          const isActive = idx === active;
          return (
            <li key={m.year}>
              <button
                onClick={() => setActive(idx)}
                className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition ${
                  isActive
                    ? "border-primary bg-card shadow-card"
                    : "border-border bg-card/60 hover:border-primary/40"
                }`}
              >
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
                    isActive ? "bg-gradient-victory text-white" : "bg-muted text-muted-foreground"
                  }`}
                >
                  <m.icon size={16} />
                </span>
                <span>
                  <span className="block font-display text-xs uppercase tracking-widest text-primary">
                    {m.year}
                  </span>
                  <span className="block font-display text-lg leading-tight">{m.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{m.desc}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AdvocateParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1.15]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 0.65, 0.85]);

  const pillars = [
    { Icon: Scale, title: "Justice First", desc: "A legal arm built to defend every citizen of Tamil Nadu." },
    { Icon: Gavel, title: "Policy by People", desc: "Advocates draft, debate and refine every TVK policy." },
    { Icon: BookOpen, title: "Legal Literacy", desc: "Free clinics and awareness drives in every district." },
    { Icon: ShieldCheck, title: "Rights Watch", desc: "Standing guard against injustice — wherever it appears." },
  ];

  return (
    <section ref={ref} className="relative isolate overflow-hidden py-32 text-white">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-20">
        <img
          src={advocateHero}
          alt="TVK Advocate Wing"
          className="h-full w-full object-cover"
        />
      </motion.div>
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 -z-10 bg-gradient-to-b from-tvk-ink via-tvk-ink/80 to-tvk-ink"
      />

      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="inline-block rounded-full bg-tvk-yellow px-3 py-1 text-xs font-bold uppercase tracking-widest text-tvk-ink">
            Advocate Wing
          </span>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
            The Robe of <span className="text-tvk-yellow">Justice.</span> <br />
            The Voice of the People.
          </h2>
          <p className="mt-5 text-lg text-white/85">
            TVK's Advocate Wing is a statewide brotherhood of legal minds — standing with every
            citizen, defending every constitutional right, and shaping the laws of tomorrow's
            Tamil Nadu.
          </p>
          <Link
            to="/register/advocate"
            className="mt-8 inline-block rounded-md bg-tvk-yellow px-7 py-3 text-sm font-bold uppercase tracking-wider text-tvk-ink shadow-bold hover:bg-tvk-yellow-dark"
          >
            Join the Advocate Wing
          </Link>
        </motion.div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-tvk-yellow/60"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-tvk-yellow text-tvk-ink">
                <p.Icon size={22} />
              </div>
              <h3 className="mt-4 font-display text-xl">{p.title}</h3>
              <p className="mt-2 text-sm text-white/75">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RegistrationTracks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.02, 1.1]);

  const tracks = [
    {
      Icon: Scale,
      tag: "Track 01",
      title: "Advocate Member",
      desc: "Join the legal wing — defend rights, draft policy and shape Tamil Nadu's constitutional future.",
      bullets: ["Bar Council verified", "District legal cell", "Policy contributions"],
      to: "/register/advocate",
      cta: "Register as Advocate",
      accent: "from-tvk-red to-tvk-red/70",
    },
    {
      Icon: HeartHandshake,
      tag: "Track 02",
      title: "Social Member",
      desc: "Be the voice of your street. Organise booths, run welfare drives and grow the movement.",
      bullets: ["Booth-level mapping", "Volunteer training", "Direct cadre updates"],
      to: "/register/social",
      cta: "Register as Social Member",
      accent: "from-tvk-yellow to-tvk-yellow/70",
    },
  ];

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-tvk-ink py-28 text-white">
      {/* Subtle parallax tinted background */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 -z-20 opacity-20">
        <img src={advocateHero} alt="" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-tvk-ink via-tvk-ink/95 to-tvk-ink" />
      <div className="absolute -left-32 top-1/3 -z-10 h-96 w-96 rounded-full bg-tvk-red/20 blur-3xl" />
      <div className="absolute -right-32 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-tvk-yellow/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block rounded-full bg-tvk-yellow px-3 py-1 text-xs font-bold uppercase tracking-widest text-tvk-ink">
            Choose Your Path
          </span>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">
            Two Tracks. <span className="text-tvk-yellow">One Movement.</span>
          </h2>
          <p className="mt-3 text-white/80">
            Pick where you fit best — every track maps to a verified TVK membership ID.
          </p>
        </motion.div>


        <div className="mt-14 grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
          {tracks.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-xl transition hover:border-tvk-yellow/60"
            >
              <div
                className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${t.accent} opacity-30 blur-2xl transition group-hover:opacity-50`}
              />
              <div className="relative">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-tvk-yellow to-tvk-red text-white shadow-bold">
                  <t.Icon size={26} />
                </div>
                <div className="mt-5 text-[11px] font-bold uppercase tracking-widest text-tvk-yellow">
                  {t.tag}
                </div>
                <h3 className="mt-1 font-display text-2xl">{t.title}</h3>
                <p className="mt-3 text-sm text-white/75">{t.desc}</p>

                <ul className="mt-5 space-y-2">
                  {t.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-white/85">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-tvk-yellow" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={t.to}
                  className="mt-7 inline-flex w-full items-center justify-center rounded-md bg-tvk-yellow px-5 py-3 text-xs font-bold uppercase tracking-wider text-tvk-ink shadow-bold transition hover:bg-white"
                >
                  {t.cta}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}



