import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const slides = [
  { img: hero1, kicker: "Vettri 2026", title: "Welcome to TVK Membership Portal 2026", sub: "Join Vijay's movement. Build the next Tamil Nadu." },
  { img: hero2, kicker: "Makkalin Kazhagam", title: "Every Voice. Every District. One Victory.", sub: "From village panchayats to the Assembly — a people-powered party." },
  { img: hero3, kicker: "Volunteer · Lead · Win", title: "Youth, Skill and Service for Tomorrow", sub: "Register today as Advocate or Social Member." },
];

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [playing]);
  const s = slides[i];
  const prev = () => setI((p) => (p - 1 + slides.length) % slides.length);
  const next = () => setI((p) => (p + 1) % slides.length);
  return (
    <section className="relative h-[88vh] min-h-[560px] w-full overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.img
          key={i}
          src={s.img}
          alt={s.title}
          width={1920}
          height={1080}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-tvk-ink/85 via-tvk-ink/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-tvk-ink/80 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-4 pb-20 md:items-center md:pb-0">
        <div className="max-w-3xl text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block rounded-full bg-tvk-yellow px-4 py-1 text-xs font-bold uppercase tracking-widest text-tvk-ink">
                {s.kicker}
              </span>
              <h1 className="mt-4 font-display text-5xl leading-[0.95] md:text-7xl">
                {s.title}
              </h1>
              <p className="mt-4 max-w-xl text-base text-white/85 md:text-lg">{s.sub}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/register/advocate"
              className="rounded-md bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-bold transition hover:bg-tvk-red-dark"
            >
              Register as Advocate
            </Link>
            <Link
              to="/register/social"
              className="rounded-md bg-tvk-yellow px-6 py-3 text-sm font-bold uppercase tracking-wider text-tvk-ink transition hover:bg-tvk-yellow-dark"
            >
              Register as Social Member
            </Link>
          </div>
        </div>
      </div>

      {/* Prev/Next arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur transition hover:bg-tvk-red md:left-6 md:h-14 md:w-14"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur transition hover:bg-tvk-red md:right-6 md:h-14 md:w-14"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots + play/pause */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause slider" : "Play slider"}
          className="grid h-8 w-8 place-items-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur hover:bg-tvk-red"
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-10 bg-tvk-yellow" : "w-4 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
