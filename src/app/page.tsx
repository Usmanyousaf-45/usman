"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";

/* -------------------------------------------------------------------------- */
/*  Utility: scroll-reveal hook                                               */
/* -------------------------------------------------------------------------- */

function useReveal<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-10 blur-sm"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Praise", href: "#praise" },
  { label: "Studio", href: "#studio" },
];

const STATS = [
  { value: "12", suffix: "yrs", label: "In practice" },
  { value: "180", suffix: "+", label: "Projects shipped" },
  { value: "34", suffix: "", label: "Design awards" },
  { value: "98", suffix: "%", label: "Client retention" },
];

const WORK_ITEMS = [
  {
    title: "Meridian Bank",
    tag: "Brand & Product",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Solace Wellness",
    tag: "Web Platform",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Northbound Coffee",
    tag: "Identity & Packaging",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Vantage Studio",
    tag: "Design System",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1487014679447-9f8336841d58?q=80&w=1600&auto=format&fit=crop",
  },
];

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discover",
    body: "We dig into your users, market, and constraints before a single pixel moves — clarity first, decoration later.",
  },
  {
    number: "02",
    title: "Define",
    body: "A sharp brief and a design language: type, color, motion, and voice, all documented and defensible.",
  },
  {
    number: "03",
    title: "Design",
    body: "High-fidelity systems built in the browser, not just in Figma — so what you approve is what ships.",
  },
  {
    number: "04",
    title: "Deliver",
    body: "Handoff with real engineering rigor: component libraries, tokens, and documentation your team can own.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "They rebuilt our entire product experience in twelve weeks — and it outperformed every internal effort we'd tried for two years.",
    name: "Amara Whitfield",
    role: "VP Product, Meridian Bank",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
  },
  {
    quote:
      "Rare to find a studio that treats engineering and design as one discipline. The handoff was seamless.",
    name: "Daniel Osei",
    role: "Founder, Solace Wellness",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
  },
  {
    quote:
      "Sharp, fast, opinionated in all the right ways. Our conversion rate jumped 41% after launch.",
    name: "Priya Chandrasekar",
    role: "CMO, Northbound Coffee",
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop",
  },
];

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeWork, setActiveWork] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setCursorPos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0b0a08] text-[#f3ede3] selection:bg-[#e8934a] selection:text-[#0b0a08]">
      {/* ---------------------------------------------------------------- */}
      {/*  Global texture / grain                                          */}
      {/* ---------------------------------------------------------------- */}
      <div
        className="pointer-events-none fixed inset-0 z-[60] opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* ---------------------------------------------------------------- */}
      {/*  Nav                                                              */}
      {/* ---------------------------------------------------------------- */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#f3ede3]/10 bg-[#0b0a08]/80 backdrop-blur-xl py-4"
            : "border-b border-transparent bg-transparent py-7"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#e8934a]/60">
              <span className="h-2 w-2 rounded-full bg-[#e8934a] transition-transform duration-500 group-hover:scale-150" />
            </span>
            <span className="font-serif text-lg tracking-tight">
              Aurelio<span className="text-[#e8934a]">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-10 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative text-sm font-medium text-[#f3ede3]/70 transition-colors hover:text-[#f3ede3]"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#e8934a] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden rounded-full border border-[#f3ede3]/20 px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:border-[#e8934a] hover:bg-[#e8934a] hover:text-[#0b0a08] md:inline-flex"
          >
            Start a project
          </a>

          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`h-px w-6 bg-[#f3ede3] transition-all duration-300 ${
                menuOpen ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-6 bg-[#f3ede3] transition-all duration-300 ${
                menuOpen ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-[#0b0a08] transition-all duration-500 md:hidden ${
            menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: `${i * 60}ms` }}
              className={`font-serif text-3xl transition-all duration-500 ${
                menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 rounded-full border border-[#e8934a] px-6 py-3 text-sm font-medium text-[#e8934a]"
          >
            Start a project
          </a>
        </div>
      </header>

      {/* ---------------------------------------------------------------- */}
      {/*  Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section
        id="top"
        ref={heroRef}
        className="relative flex min-h-screen items-center overflow-hidden px-6 pt-32 pb-20 lg:px-10"
      >
        {/* Ambient gradient that follows cursor */}
        <div
          className="pointer-events-none absolute inset-0 opacity-40 transition-all duration-700"
          style={{
            background: `radial-gradient(600px circle at ${cursorPos.x}% ${cursorPos.y}%, rgba(232,147,74,0.18), transparent 60%)`,
          }}
        />
        {/* Static base glow */}
        <div className="pointer-events-none absolute -top-40 right-0 h-[600px] w-[600px] rounded-full bg-[#e8934a]/10 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-[#8a5cf5]/10 blur-[120px]" />

        {/* Grid lines overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(243,237,227,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(243,237,227,0.04)_1px,transparent_1px)] bg-[size:64px_64px]" />

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#f3ede3]/15 bg-[#f3ede3]/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#f3ede3]/60">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e8934a] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#e8934a]" />
                </span>
                Booking Q4 2026 projects
              </div>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="font-serif text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] tracking-tight">
                Design that
                <br />
                <span className="relative inline-block italic text-[#e8934a]">
                  compounds
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 300 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 9.5C60 3 180 2 298 8"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <br />
                over time.
              </h1>
            </Reveal>

            <Reveal delay={220}>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-[#f3ede3]/60">
                A boutique product studio building brand, web, and interface
                systems for teams who refuse to ship anything average.
              </p>
            </Reveal>

            <Reveal delay={340}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="group relative overflow-hidden rounded-full bg-[#e8934a] px-7 py-3.5 text-sm font-semibold text-[#0b0a08] transition-transform duration-300 hover:scale-[1.03]"
                >
                  <span className="relative z-10">View our work</span>
                  <span className="absolute inset-0 -translate-x-full bg-[#f3ede3] transition-transform duration-500 group-hover:translate-x-0" />
                </a>
                <a
                  href="#process"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#f3ede3]/70 transition-colors hover:text-[#f3ede3]"
                >
                  Our process
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Hero image */}
          <Reveal delay={200} className="relative">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-[#f3ede3]/10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.6)]">
              <Image
                src="https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=1200&auto=format&fit=crop"
                alt="Studio workspace with design work in progress"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 480px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a08]/60 via-transparent to-transparent" />
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-[#f3ede3]/10 bg-[#151310]/90 p-5 backdrop-blur-xl sm:block animate-[float_6s_ease-in-out_infinite]">
              <p className="font-serif text-3xl text-[#e8934a]">98%</p>
              <p className="mt-1 text-xs text-[#f3ede3]/50">Client retention rate</p>
            </div>

            {/* Floating badge */}
            <div
              className="absolute -top-5 -right-5 hidden h-24 w-24 items-center justify-center rounded-full border border-[#f3ede3]/10 bg-[#151310]/90 text-center text-[10px] uppercase leading-tight tracking-widest text-[#f3ede3]/60 backdrop-blur-xl sm:flex animate-[spin_20s_linear_infinite]"
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
                <defs>
                  <path
                    id="circlePath"
                    d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                    fill="none"
                  />
                </defs>
                <text fontSize="8.2" fill="#f3ede3" opacity="0.5" letterSpacing="2">
                  <textPath href="#circlePath">
                    AWARD WINNING STUDIO • SINCE 2014 •
                  </textPath>
                </text>
              </svg>
              <span className="text-[#e8934a]">✦</span>
            </div>
          </Reveal>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#f3ede3]/40 sm:flex">
          <span>Scroll</span>
          <span className="h-10 w-px animate-[scrollLine_2s_ease-in-out_infinite] bg-gradient-to-b from-[#f3ede3]/60 to-transparent" />
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/*  Stats bar                                                        */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative border-y border-[#f3ede3]/10 bg-[#100e0b] px-6 py-14 lg:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 sm:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 100} className="text-center sm:text-left">
              <p className="font-serif text-4xl text-[#f3ede3] sm:text-5xl">
                {stat.value}
                <span className="text-[#e8934a]">{stat.suffix}</span>
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.15em] text-[#f3ede3]/50">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/*  Work                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section id="work" className="relative px-6 py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#e8934a]">
                Selected Work
              </span>
              <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
                Recent projects,
                <br className="hidden sm:block" /> chosen carefully.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#f3ede3]/50">
              A small, curated set of engagements across fintech, wellness,
              hospitality, and enterprise software.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {WORK_ITEMS.map((item, i) => (
              <Reveal key={item.title} delay={i * 120}>
                <a
                  href="#"
                  onMouseEnter={() => setActiveWork(i)}
                  onMouseLeave={() => setActiveWork(null)}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-[#f3ede3]/10"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className={`object-cover transition-all duration-700 ease-out ${
                      activeWork === i ? "scale-110 grayscale-0" : "scale-100 grayscale"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a08] via-[#0b0a08]/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                    <div>
                      <p className="text-xs uppercase tracking-[0.15em] text-[#e8934a]">
                        {item.tag} — {item.year}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl transition-transform duration-500 group-hover:-translate-y-1">
                        {item.title}
                      </h3>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#f3ede3]/30 text-[#f3ede3] transition-all duration-500 group-hover:rotate-45 group-hover:border-[#e8934a] group-hover:bg-[#e8934a] group-hover:text-[#0b0a08]">
                      ↗
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/*  Process                                                          */}
      {/* ---------------------------------------------------------------- */}
      <section id="process" className="relative border-t border-[#f3ede3]/10 bg-[#100e0b] px-6 py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16 max-w-xl">
            <span className="text-xs uppercase tracking-[0.25em] text-[#e8934a]">
              How We Work
            </span>
            <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">
              A process built for
              <span className="italic text-[#e8934a]"> momentum</span>, not
              meetings.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#f3ede3]/10 bg-[#f3ede3]/10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 100}>
                <div className="group h-full bg-[#100e0b] p-8 transition-colors duration-500 hover:bg-[#171410]">
                  <span className="font-serif text-5xl text-[#f3ede3]/15 transition-colors duration-500 group-hover:text-[#e8934a]/40">
                    {step.number}
                  </span>
                  <h3 className="mt-6 font-serif text-xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#f3ede3]/50">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/*  Testimonials                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section id="praise" className="relative px-6 py-28 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-16 text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-[#e8934a]">
              Client Praise
            </span>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
              Don&apos;t just take our word for it.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 130}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#f3ede3]/10 bg-[#100e0b] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#e8934a]/30">
                  <p className="font-serif text-lg leading-relaxed text-[#f3ede3]/80">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-8 flex items-center gap-3">
                    <div className="relative h-11 w-11 overflow-hidden rounded-full border border-[#f3ede3]/20">
                      <Image
                        src={t.image}
                        alt={t.name}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{t.name}</p>
                      <p className="text-xs text-[#f3ede3]/50">{t.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/*  CTA / Contact                                                    */}
      {/* ---------------------------------------------------------------- */}
      <section
        id="contact"
        className="relative overflow-hidden border-t border-[#f3ede3]/10 px-6 py-28 lg:px-10"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e8934a]/10 blur-[160px]" />

        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.25em] text-[#e8934a]">
              Let&apos;s build something
            </span>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-[clamp(2.25rem,6vw,4rem)] leading-[1.05]">
              Have a project in mind? Let&apos;s make it real.
            </h2>
            <p className="mx-auto mt-6 max-w-md text-[#f3ede3]/50">
              Tell us a little about your goals and timeline — we reply to
              every inquiry within one business day.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mx-auto mt-10 flex max-w-md flex-col gap-4 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="you@company.com"
                className="w-full rounded-full border border-[#f3ede3]/15 bg-[#f3ede3]/5 px-6 py-3.5 text-sm outline-none placeholder:text-[#f3ede3]/30 focus:border-[#e8934a]/60 focus:bg-[#f3ede3]/10 transition-colors duration-300"
              />
              <button
                type="submit"
                className="group relative shrink-0 overflow-hidden rounded-full bg-[#e8934a] px-7 py-3.5 text-sm font-semibold text-[#0b0a08] transition-transform duration-300 hover:scale-[1.03]"
              >
                <span className="relative z-10">Get in touch</span>
                <span className="absolute inset-0 -translate-x-full bg-[#f3ede3] transition-transform duration-500 group-hover:translate-x-0" />
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/*  Footer                                                           */}
      {/* ---------------------------------------------------------------- */}
      <footer id="studio" className="relative border-t border-[#f3ede3]/10 px-6 py-12 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-sm text-[#f3ede3]/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Aurelio Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-[#f3ede3]">
              Instagram
            </a>
            <a href="#" className="transition-colors hover:text-[#f3ede3]">
              LinkedIn
            </a>
            <a href="#" className="transition-colors hover:text-[#f3ede3]">
              Dribbble
            </a>
          </div>
        </div>
      </footer>

      {/* ---------------------------------------------------------------- */}
      {/*  Keyframes (scoped globally via styled tag)                      */}
      {/* ---------------------------------------------------------------- */}
      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes scrollLine {
          0% {
            transform: scaleY(0);
            transform-origin: top;
            opacity: 0;
          }
          50% {
            transform: scaleY(1);
            transform-origin: top;
            opacity: 1;
          }
          51% {
            transform-origin: bottom;
          }
          100% {
            transform: scaleY(0);
            transform-origin: bottom;
            opacity: 0;
          }
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </main>
  );
}