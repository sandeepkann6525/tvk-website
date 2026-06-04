import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { a as advocateHero } from "./advocate-hero-C_aH8kjh.mjs";
import { S as SiteHeader, a as SiteFooter } from "./SiteFooter-BsnC-eM0.mjs";
import { m as motion, A as AnimatePresence, u as useInView, a as useScroll, b as useTransform } from "../_libs/framer-motion.mjs";
import { U as Users, G as GraduationCap, B as Briefcase, H as HeartHandshake, L as Landmark, C as Cpu, a as UserPlus, M as Megaphone, S as ShieldCheck, N as Network, b as CircleCheck, c as ChevronLeft, d as ChevronRight, P as Pause, e as Play, f as Scale, g as Gavel, h as BookOpen, F as Flag, i as MicVocal, V as Vote, T as Trophy } from "../_libs/lucide-react.mjs";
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
import "./logo-DCF6D-9E.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const hero2 = "/assets/hero-2-BpSXDOm-.jpg";
const hero3 = "/assets/hero-3-wmVrGOuW.jpg";
const hero1 = "/assets/hero-1-DY7GYP6k.jpg";
const slides = [
  { img: hero1, kicker: "Vettri 2026", title: "Welcome to TVK Membership Portal 2026", sub: "Join Vijay's movement. Build the next Tamil Nadu." },
  { img: hero2, kicker: "Makkalin Kazhagam", title: "Every Voice. Every District. One Victory.", sub: "From village panchayats to the Assembly — a people-powered party." },
  { img: hero3, kicker: "Volunteer · Lead · Win", title: "Youth, Skill and Service for Tomorrow", sub: "Register today as Advocate or Social Member." }
];
function HeroSlider() {
  const [i, setI] = reactExports.useState(0);
  const [playing, setPlaying] = reactExports.useState(true);
  reactExports.useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5e3);
    return () => clearInterval(t);
  }, [playing]);
  const s = slides[i];
  const prev = () => setI((p) => (p - 1 + slides.length) % slides.length);
  const next = () => setI((p) => (p + 1) % slides.length);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[88vh] min-h-[560px] w-full overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "sync", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.img,
      {
        src: s.img,
        alt: s.title,
        width: 1920,
        height: 1080,
        initial: { opacity: 0, scale: 1.08 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0 },
        transition: { duration: 1.2, ease: "easeOut" },
        className: "absolute inset-0 h-full w-full object-cover"
      },
      i
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-tvk-ink/85 via-tvk-ink/50 to-transparent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-tvk-ink/80 via-transparent to-transparent" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 mx-auto flex h-full max-w-7xl items-end px-4 pb-20 md:items-center md:pb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -10 },
          transition: { duration: 0.6 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block rounded-full bg-tvk-yellow px-4 py-1 text-xs font-bold uppercase tracking-widest text-tvk-ink", children: s.kicker }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-4 font-display text-5xl leading-[0.95] md:text-7xl", children: s.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-xl text-base text-white/85 md:text-lg", children: s.sub })
          ]
        },
        i
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/register/advocate",
            className: "rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-bold transition hover:bg-tvk-red-dark",
            children: "Register as Advocate"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/register/social",
            className: "rounded-md bg-tvk-yellow px-6 py-3 text-sm font-bold uppercase tracking-wider text-tvk-ink transition hover:bg-tvk-yellow-dark",
            children: "Register as Social Member"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: prev,
        "aria-label": "Previous slide",
        className: "absolute left-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur transition hover:bg-tvk-red md:left-6 md:h-14 md:w-14",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 24 })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: next,
        "aria-label": "Next slide",
        className: "absolute right-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur transition hover:bg-tvk-red md:right-6 md:h-14 md:w-14",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 24 })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setPlaying((p) => !p),
          "aria-label": playing ? "Pause slider" : "Play slider",
          className: "grid h-8 w-8 place-items-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur hover:bg-tvk-red",
          children: playing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { size: 14 })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: slides.map((_, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => setI(idx),
          "aria-label": `Slide ${idx + 1}`,
          className: `h-1.5 rounded-full transition-all ${idx === i ? "w-10 bg-tvk-yellow" : "w-4 bg-white/40 hover:bg-white/70"}`
        },
        idx
      )) })
    ] })
  ] });
}
function Counter({ to, suffix = "", duration = 2 }) {
  const ref = reactExports.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t) => {
      const p = Math.min((t - start) / (duration * 1e3), 1);
      setN(Math.floor(p * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.span, { ref, className: "block font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gradient-victory leading-tight tabular-nums whitespace-nowrap", children: [
    n.toLocaleString("en-IN"),
    suffix
  ] });
}
const visionItems = [{
  icon: Users,
  title: "Youth Empowerment",
  desc: "Skill, voice and opportunity for every young Tamilian."
}, {
  icon: GraduationCap,
  title: "Education Development",
  desc: "Equal access, modern classrooms and world-class universities."
}, {
  icon: Briefcase,
  title: "Employment Opportunities",
  desc: "Jobs at home — industries, startups and dignified livelihoods."
}, {
  icon: HeartHandshake,
  title: "Social Welfare",
  desc: "Healthcare, housing and dignity for the last family in the village."
}, {
  icon: Landmark,
  title: "Good Governance",
  desc: "Transparent, accountable, corruption-free administration."
}, {
  icon: Cpu,
  title: "Digital Tamil Nadu",
  desc: "Technology that serves citizens, not the other way around."
}];
const features = [{
  icon: UserPlus,
  title: "Advocate Member Registration",
  desc: "A statewide network of legal minds defending the people."
}, {
  icon: Megaphone,
  title: "Social Member Registration",
  desc: "Volunteers, organisers and changemakers in every district."
}, {
  icon: ShieldCheck,
  title: "Secure Data Management",
  desc: "Encrypted records, document verification, privacy by design."
}, {
  icon: Network,
  title: "Statewide Membership Network",
  desc: "From Kanyakumari to Chennai — every constituency, connected."
}];
function Home() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen overflow-x-hidden bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(HeroSlider, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "relative mx-auto max-w-7xl px-4 py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid items-center gap-12 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: -30
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.6
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block rounded-full bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-widest text-tvk-ink", children: "About the Leader" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-4 font-display text-5xl text-foreground md:text-6xl", children: [
          "Vijay — ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-victory", children: "Founder, TVK" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6 text-lg leading-relaxed text-muted-foreground", children: [
          "From the silver screen to the political stage, Vijay carries one message: a Tamil Nadu built for its people. As Founder of ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "Tamilaga Vettri Kazhagam" }),
          ", he leads a generational movement rooted in youth empowerment, education, employment, social welfare, good governance and a digital, self-reliant state."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid grid-cols-3 gap-4", children: [{
          k: "2024",
          v: "Party Founded"
        }, {
          k: "234",
          v: "Constituencies"
        }, {
          k: "2026",
          v: "Vettri Year"
        }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 text-center shadow-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl text-primary", children: s.k }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: s.v })
        ] }, s.v)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4", children: visionItems.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.4,
        delay: i * 0.08
      }, className: "group rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-bold", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-11 w-11 place-items-center rounded-lg bg-gradient-victory text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx(v.icon, { size: 22 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-3 font-display text-lg", children: v.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: v.desc })
      ] }, v.title)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary", children: "What You Get" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 font-display text-5xl", children: "A Portal Built for the People" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground", children: "Two membership tracks. One movement. Designed for transparency, scale and trust." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4", children: features.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.4,
        delay: i * 0.08
      }, className: "rounded-2xl bg-card p-6 shadow-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { size: 22 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display text-xl", children: f.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: f.desc })
      ] }, f.title)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-tvk-ink py-24 text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-5xl text-white", children: "The Movement, In Numbers" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-white/70", children: "Live counters from every district of Tamil Nadu." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid gap-8 text-center md:grid-cols-4", children: [{
        v: 1248750,
        label: "Total Members",
        suffix: "+"
      }, {
        v: 18420,
        label: "Advocate Members",
        suffix: "+"
      }, {
        v: 1230330,
        label: "Social Members",
        suffix: "+"
      }, {
        v: 38,
        label: "Districts Covered",
        suffix: "/38"
      }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-white/10 bg-white/5 p-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Counter, { to: s.v, suffix: s.suffix }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 text-sm uppercase tracking-widest text-white/70", children: s.label })
      ] }, s.label)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto max-w-7xl px-4 py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid items-center gap-12 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: -40
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.7
      }, className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -left-4 -top-4 h-full w-full rounded-3xl bg-gradient-victory" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: hero2, alt: "TVK rally with supporters", className: "relative h-[480px] w-full rounded-3xl object-cover shadow-bold" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -bottom-6 -right-6 hidden rounded-2xl bg-tvk-ink p-6 text-white shadow-bold md:block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl text-tvk-yellow", children: "12.4L+" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-white/70", children: "Strong Members" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: 40
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.7
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary", children: "Our Promise" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-4 font-display text-4xl leading-tight md:text-5xl", children: [
          "A People's Party. ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "Built House by House."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-muted-foreground", children: "TVK is not just a party — it is a promise to every Tamil family. We organise in every village, every street, every college and every workplace. Real people, real change, real accountability." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 space-y-3", children: ["Transparent membership records, verified digitally", "Direct line from booth volunteer to state leadership", "Welfare schemes designed with the community", "Zero tolerance for corruption and dynasty politics"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "mt-0.5 shrink-0 text-primary", size: 20 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: t })
        ] }, t)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AdvocateParallax, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(RegistrationTracks, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto max-w-6xl px-4 py-24", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-2xl text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary", children: "The Journey" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 font-display text-4xl md:text-5xl", children: "From Vision to Vettri" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground", children: "The people's movement, mapped around one circle — from foundation to the 2026 victory." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(JourneyCircle, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-tvk-ink py-24 text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: -40
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.7
      }, className: "order-2 md:order-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block rounded-full bg-tvk-yellow px-3 py-1 text-xs font-bold uppercase tracking-widest text-tvk-ink", children: "Join the Cadre" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-4 font-display text-4xl md:text-5xl", children: [
          "Your District. ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "Your Booth. ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-tvk-yellow", children: "Your Victory." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-white/80", children: "Every registered member is mapped to a booth and a district coordinator. You receive direct updates, training invitations and a verified TVK membership ID with QR code for every event and election duty." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid grid-cols-3 gap-4", children: [{
          k: "38",
          v: "Districts"
        }, {
          k: "234",
          v: "Constituencies"
        }, {
          k: "68K+",
          v: "Booths"
        }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-white/15 bg-white/5 p-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl text-tvk-yellow", children: s.k }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] uppercase tracking-widest text-white/70", children: s.v })
        ] }, s.v)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0,
        x: 40
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.7
      }, className: "order-1 md:order-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: hero3, alt: "TVK volunteers at a district event", className: "h-[480px] w-full rounded-3xl object-cover shadow-bold" }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden bg-gradient-hero py-24 text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-32 -top-32 h-96 w-96 rounded-full bg-tvk-yellow/30 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-tvk-yellow/20 blur-3xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-4xl px-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-5xl md:text-6xl", children: "Vettri 2026 starts with you." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-lg text-white/85", children: "Pick your path. Stand with Vijay. Build the next Tamil Nadu." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap justify-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register/advocate", className: "rounded-md bg-tvk-yellow px-7 py-3 text-sm font-bold uppercase tracking-wider text-tvk-ink shadow-bold hover:bg-tvk-yellow-dark", children: "Register as Advocate" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register/social", className: "rounded-md border-2 border-white bg-transparent px-7 py-3 text-sm font-bold uppercase tracking-wider text-white hover:bg-white hover:text-tvk-ink", children: "Register as Social Member" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteFooter, {})
  ] });
}
const journey = [{
  year: "Feb 2024",
  icon: Flag,
  title: "TVK Founded",
  desc: "Vijay launches Tamilaga Vettri Kazhagam in Chennai with a manifesto for the people."
}, {
  year: "Oct 2024",
  icon: MicVocal,
  title: "First State Conference",
  desc: "Vikravandi conference — lakhs of cadres rally behind the six pillars."
}, {
  year: "2025",
  icon: Users,
  title: "Membership Drive",
  desc: "Booth-level expansion across all 234 constituencies of Tamil Nadu."
}, {
  year: "Late 2025",
  icon: Vote,
  title: "Election Preparation",
  desc: "Candidate selection, alliance talks and policy white-papers released."
}, {
  year: "2026",
  icon: Trophy,
  title: "Vettri 2026",
  desc: "Tamil Nadu Legislative Assembly elections — a people's mandate."
}];
function JourneyCircle() {
  const [active, setActive] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % journey.length), 2800);
    return () => clearInterval(t);
  }, []);
  const radius = 38;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-16 grid items-center gap-10 md:grid-cols-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto aspect-square w-full max-w-[460px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { className: "absolute inset-0 rounded-full border-2 border-dashed border-primary/30", animate: {
        rotate: 360
      }, transition: {
        duration: 40,
        repeat: Infinity,
        ease: "linear"
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-[14%] rounded-full border border-border bg-card/70 backdrop-blur shadow-card" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 grid place-items-center px-10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        scale: 0.85,
        y: 10
      }, animate: {
        opacity: 1,
        scale: 1,
        y: 0
      }, exit: {
        opacity: 0,
        scale: 0.9,
        y: -10
      }, transition: {
        duration: 0.45
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-victory text-white shadow-bold", children: (() => {
          const I = journey[active].icon;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(I, { size: 22 });
        })() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 font-display text-xs uppercase tracking-widest text-primary", children: journey[active].year }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 font-display text-xl leading-tight", children: journey[active].title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-xs text-muted-foreground", children: journey[active].desc })
      ] }, active) }) }),
      journey.map((m, idx) => {
        const angle = idx / journey.length * 2 * Math.PI - Math.PI / 2;
        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);
        const isActive = idx === active;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setActive(idx), "aria-label": m.title, className: "absolute", style: {
          left: `${x}%`,
          top: `${y}%`,
          transform: "translate(-50%, -50%)"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `grid h-12 w-12 place-items-center rounded-full border-2 transition-all ${isActive ? "scale-110 border-tvk-yellow bg-primary text-white shadow-bold" : "border-border bg-card text-muted-foreground hover:border-primary hover:text-primary"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(m.icon, { size: 18 }) }),
          isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { layoutId: "journey-pulse", className: "absolute inset-0 -z-10 rounded-full bg-primary/30 blur-xl" })
        ] }, m.year);
      })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: journey.map((m, idx) => {
      const isActive = idx === active;
      return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setActive(idx), className: `flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition ${isActive ? "border-primary bg-card shadow-card" : "border-border bg-card/60 hover:border-primary/40"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `grid h-10 w-10 shrink-0 place-items-center rounded-full ${isActive ? "bg-gradient-victory text-white" : "bg-muted text-muted-foreground"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(m.icon, { size: 16 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block font-display text-xs uppercase tracking-widest text-primary", children: m.year }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block font-display text-lg leading-tight", children: m.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-1 block text-sm text-muted-foreground", children: m.desc })
        ] })
      ] }) }, m.year);
    }) })
  ] });
}
function AdvocateParallax() {
  const ref = reactExports.useRef(null);
  const {
    scrollYProgress
  } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1.15]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 0.65, 0.85]);
  const pillars = [{
    Icon: Scale,
    title: "Justice First",
    desc: "A legal arm built to defend every citizen of Tamil Nadu."
  }, {
    Icon: Gavel,
    title: "Policy by People",
    desc: "Advocates draft, debate and refine every TVK policy."
  }, {
    Icon: BookOpen,
    title: "Legal Literacy",
    desc: "Free clinics and awareness drives in every district."
  }, {
    Icon: ShieldCheck,
    title: "Rights Watch",
    desc: "Standing guard against injustice — wherever it appears."
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { ref, className: "relative isolate overflow-hidden py-32 text-white", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { style: {
      y,
      scale
    }, className: "absolute inset-0 -z-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: advocateHero, alt: "TVK Advocate Wing", className: "h-full w-full object-cover" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { style: {
      opacity: overlayOpacity
    }, className: "absolute inset-0 -z-10 bg-gradient-to-b from-tvk-ink via-tvk-ink/80 to-tvk-ink" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 40
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.7
      }, className: "max-w-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block rounded-full bg-tvk-yellow px-3 py-1 text-xs font-bold uppercase tracking-widest text-tvk-ink", children: "Advocate Wing" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-4 font-display text-4xl leading-tight md:text-6xl", children: [
          "The Robe of ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-tvk-yellow", children: "Justice." }),
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "The Voice of the People."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-lg text-white/85", children: "TVK's Advocate Wing is a statewide brotherhood of legal minds — standing with every citizen, defending every constitutional right, and shaping the laws of tomorrow's Tamil Nadu." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register/advocate", className: "mt-8 inline-block rounded-md bg-tvk-yellow px-7 py-3 text-sm font-bold uppercase tracking-wider text-tvk-ink shadow-bold hover:bg-tvk-yellow-dark", children: "Join the Advocate Wing" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4", children: pillars.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 40
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true,
        margin: "-80px"
      }, transition: {
        duration: 0.5,
        delay: i * 0.1
      }, className: "rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md transition hover:-translate-y-1 hover:border-tvk-yellow/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-12 w-12 place-items-center rounded-xl bg-tvk-yellow text-tvk-ink", children: /* @__PURE__ */ jsxRuntimeExports.jsx(p.Icon, { size: 22 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display text-xl", children: p.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-white/75", children: p.desc })
      ] }, p.title)) })
    ] })
  ] });
}
function RegistrationTracks() {
  const ref = reactExports.useRef(null);
  const {
    scrollYProgress
  } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.02, 1.1]);
  const tracks = [{
    Icon: Scale,
    tag: "Track 01",
    title: "Advocate Member",
    desc: "Join the legal wing — defend rights, draft policy and shape Tamil Nadu's constitutional future.",
    bullets: ["Bar Council verified", "District legal cell", "Policy contributions"],
    to: "/register/advocate",
    cta: "Register as Advocate",
    accent: "from-tvk-red to-tvk-red/70"
  }, {
    Icon: HeartHandshake,
    tag: "Track 02",
    title: "Social Member",
    desc: "Be the voice of your street. Organise booths, run welfare drives and grow the movement.",
    bullets: ["Booth-level mapping", "Volunteer training", "Direct cadre updates"],
    to: "/register/social",
    cta: "Register as Social Member",
    accent: "from-tvk-yellow to-tvk-yellow/70"
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { ref, className: "relative isolate overflow-hidden bg-tvk-ink py-28 text-white", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { style: {
      y: bgY,
      scale: bgScale
    }, className: "absolute inset-0 -z-20 opacity-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: advocateHero, alt: "", className: "h-full w-full object-cover" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 -z-10 bg-gradient-to-b from-tvk-ink via-tvk-ink/95 to-tvk-ink" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -left-32 top-1/3 -z-10 h-96 w-96 rounded-full bg-tvk-red/20 blur-3xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-32 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-tvk-yellow/20 blur-3xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        duration: 0.6
      }, className: "mx-auto max-w-2xl text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block rounded-full bg-tvk-yellow px-3 py-1 text-xs font-bold uppercase tracking-widest text-tvk-ink", children: "Choose Your Path" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mt-4 font-display text-4xl md:text-5xl", children: [
          "Two Tracks. ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-tvk-yellow", children: "One Movement." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-white/80", children: "Pick where you fit best — every track maps to a verified TVK membership ID." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-14 grid gap-6 md:grid-cols-2 max-w-5xl mx-auto", children: tracks.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 60
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true,
        margin: "-100px"
      }, transition: {
        duration: 0.6,
        delay: i * 0.15,
        ease: "easeOut"
      }, whileHover: {
        y: -8
      }, className: "group relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] p-7 backdrop-blur-xl transition hover:border-tvk-yellow/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${t.accent} opacity-30 blur-2xl transition group-hover:opacity-50` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-tvk-yellow to-tvk-red text-white shadow-bold", children: /* @__PURE__ */ jsxRuntimeExports.jsx(t.Icon, { size: 26 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 text-[11px] font-bold uppercase tracking-widest text-tvk-yellow", children: t.tag }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-1 font-display text-2xl", children: t.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-white/75", children: t.desc }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-5 space-y-2", children: t.bullets.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2 text-sm text-white/85", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 16, className: "mt-0.5 shrink-0 text-tvk-yellow" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: b })
          ] }, b)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: t.to, className: "mt-7 inline-flex w-full items-center justify-center rounded-md bg-tvk-yellow px-5 py-3 text-xs font-bold uppercase tracking-wider text-tvk-ink shadow-bold transition hover:bg-white", children: t.cta })
        ] })
      ] }, t.title)) })
    ] })
  ] });
}
export {
  Home as component
};
