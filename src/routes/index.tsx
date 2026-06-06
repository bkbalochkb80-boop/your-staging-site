import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import heroAsset from "@/assets/city-hero.jpg.asset.json";
import dunesAsset from "@/assets/city-dunes.jpg.asset.json";
import beachAsset from "@/assets/city-beach.jpg.asset.json";
import mountainsAsset from "@/assets/city-mountains.jpg.asset.json";
import nightAsset from "@/assets/city-night.jpg.asset.json";
import villageAsset from "@/assets/city-village.jpg.asset.json";
import sunsetAsset from "@/assets/city-sunset.jpg.asset.json";
import desertAsset from "@/assets/city-desert.jpg.asset.json";
import starsAsset from "@/assets/city-stars.jpg.asset.json";
import bookCoverAsset from "@/assets/book-cover.jpg.asset.json";
import authorAsset from "@/assets/author.jpg.asset.json";
import developerAsset from "@/assets/developer.jpg.asset.json";

const AUTHOR_IG = "https://www.instagram.com/badil_baloch/";
const DEV_IG = "https://www.instagram.com/balochkhankb8/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pasni — Sailing Through Time" },
      {
        name: "description",
        content:
          "A photographic journey through Pasni — the city of Golden Deserts and Blue Beaches in Balochistan. Read the book by Badil Baloch.",
      },
      { property: "og:title", content: "Pasni — Sailing Through Time" },
      {
        property: "og:description",
        content:
          "The city of Golden Deserts and Blue Beaches. A photographic book by Badil Baloch.",
      },
      { property: "og:image", content: heroAsset.url },
      { property: "twitter:image", content: heroAsset.url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PasniSite,
});

type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  span: string; // tailwind grid span classes
  ratio: string;
};

const gallery: GalleryItem[] = [
  { src: nightAsset.url, alt: "Do Jamki under the stars, Pasni", caption: "Do Jamki, Pasni — under a thousand stars", span: "md:col-span-8 md:row-span-2", ratio: "aspect-[16/10]" },
  { src: sunsetAsset.url, alt: "Fishing boat at sunset, Pasni coast", caption: "Sunset over the Arabian Sea", span: "md:col-span-4", ratio: "aspect-[4/5]" },
  { src: dunesAsset.url, alt: "Golden dunes near Pasni", caption: "Golden dunes at golden hour", span: "md:col-span-4", ratio: "aspect-[4/3]" },
  { src: beachAsset.url, alt: "Pasni beach at dusk", caption: "Where the dunes meet the sea", span: "md:col-span-7", ratio: "aspect-[16/10]" },
  { src: mountainsAsset.url, alt: "Mud-volcano mountains near Pasni", caption: "Sculpted mountains, weathered by time", span: "md:col-span-5", ratio: "aspect-[3/4]" },
  { src: villageAsset.url, alt: "Pasni village at sunset", caption: "The old village wakes at dusk", span: "md:col-span-7", ratio: "aspect-[16/10]" },
  { src: desertAsset.url, alt: "Desert and distant hills, Pasni", caption: "An endless ripple of dunes", span: "md:col-span-8", ratio: "aspect-[16/9]" },
  { src: starsAsset.url, alt: "Milky way over the desert near Pasni", caption: "Sailing through time, under the Milky Way", span: "md:col-span-4 md:row-span-2", ratio: "aspect-[3/5]" },
];

const photographers = [
  { name: "Ilyas Allah Bakhsh", handle: "ilyaasallabashk" },
  { name: "Hammal Peerjan", handle: "hammalpeerjan" },
  { name: "Shehzad Muhammad Ali", handle: "shehzad_mohammad_ali" },
];

const learnings = [
  "The geography and culture of Pasni",
  "Stories of fishermen, dunes and the sea",
  "Historical layers of a coastal Baloch town",
  "The people, the language and the rhythm of the coast",
  "Why Pasni's beauty deserves the world's attention",
];

function PasniSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  // Nav scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Premium cursor (desktop) + touch ripple (mobile)
  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- Touch devices: tap ripple feedback only, no custom cursor ---
    if (coarse) {
      const onTouch = (e: TouchEvent) => {
        const t = e.changedTouches[0];
        if (!t) return;
        const r = document.createElement("div");
        r.className = "tap-ripple";
        r.style.left = t.clientX + "px";
        r.style.top = t.clientY + "px";
        r.style.transform = "translate(-50%, -50%)";
        document.body.appendChild(r);
        setTimeout(() => r.remove(), 650);
      };
      window.addEventListener("touchstart", onTouch, { passive: true });
      return () => window.removeEventListener("touchstart", onTouch);
    }

    // --- Desktop: smooth lerped cursor with dot, ring, glow halo, trail ---
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let dx = tx, dy = ty;      // dot (fast)
    let rxp = tx, ryp = ty;    // ring (medium)
    let gxp = tx, gyp = ty;    // glow (slow)
    let lastTrail = 0;
    let isDown = false;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX; ty = e.clientY;

      // 3D parallax vars
      const x = (tx / window.innerWidth) - 0.5;
      const y = (ty / window.innerHeight) - 0.5;
      document.documentElement.style.setProperty("--mx", x.toFixed(3));
      document.documentElement.style.setProperty("--my", y.toFixed(3));

      // hover state
      const el = e.target as HTMLElement | null;
      const hover = !!el?.closest("a, button, [role='button'], .hoverable, input, textarea, select");
      ringRef.current?.classList.toggle("is-hover", hover);
      dotRef.current?.classList.toggle("is-hover", hover);

      // trail particles (throttled)
      if (!reduce) {
        const now = performance.now();
        if (now - lastTrail > 35) {
          lastTrail = now;
          const s = document.createElement("div");
          s.className = "cursor-trail";
          s.style.left = tx + (Math.random() - 0.5) * 6 + "px";
          s.style.top = ty + (Math.random() - 0.5) * 6 + "px";
          document.body.appendChild(s);
          setTimeout(() => s.remove(), 700);
        }
      }
    };
    const onDown = () => {
      isDown = true;
      ringRef.current?.classList.add("is-down");
      dotRef.current?.classList.add("is-down");
    };
    const onUp = () => {
      isDown = false;
      ringRef.current?.classList.remove("is-down");
      dotRef.current?.classList.remove("is-down");
    };
    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (glowRef.current) glowRef.current.style.opacity = "0";
    };
    const onEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = "";
      if (ringRef.current) ringRef.current.style.opacity = "";
      if (glowRef.current) glowRef.current.style.opacity = "";
    };

    const loop = () => {
      // Different easings = layered, "premium" feel
      dx += (tx - dx) * 0.35;
      dy += (ty - dy) * 0.35;
      rxp += (tx - rxp) * 0.18;
      ryp += (ty - ryp) * 0.18;
      gxp += (tx - gxp) * 0.08;
      gyp += (ty - gyp) * 0.08;

      if (dotRef.current)
        dotRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
      if (ringRef.current)
        ringRef.current.style.transform = `translate3d(${rxp}px, ${ryp}px, 0) translate(-50%, -50%)`;
      if (glowRef.current)
        glowRef.current.style.transform = `translate3d(${gxp}px, ${gyp}px, 0) translate(-50%, -50%)`;

      raf = requestAnimationFrame(loop);
    };
    let raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
      void isDown;
    };
  }, []);

  // IntersectionObserver reveal
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Starfield canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let stars: { x: number; y: number; r: number; vx: number; vy: number; a: number }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = Math.max(window.innerHeight, 800) * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = Math.max(window.innerHeight, 800) + "px";
      ctx.scale(dpr, dpr);
      const count = Math.floor((window.innerWidth * window.innerHeight) / 9000);
      stars = Array.from({ length: Math.min(180, Math.max(60, count)) }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.4 + 0.2,
        vx: (Math.random() - 0.5) * 0.05,
        vy: (Math.random() - 0.5) * 0.05,
        a: Math.random() * 0.7 + 0.3,
      }));
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = window.innerWidth;
        if (s.x > window.innerWidth) s.x = 0;
        if (s.y < 0) s.y = window.innerHeight;
        if (s.y > window.innerHeight) s.y = 0;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${s.a * (0.6 + 0.4 * Math.sin(Date.now() / 800 + s.x))})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    tick();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-black text-white font-sans selection:bg-[#5E0ED7] selection:text-white">
      {/* ===== Premium custom cursor (desktop only) ===== */}
      <div ref={glowRef} className="cursor-glow hidden md:block" aria-hidden />
      <div ref={ringRef} className="cursor-ring hidden md:block" aria-hidden />
      <div ref={dotRef} className="cursor-dot hidden md:block" aria-hidden />

      {/* ===== NAV ===== */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-soft" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10 h-16 flex items-center justify-between">
          <a href="#top" className="font-display text-2xl tracking-wide glitch" data-text="Pasni">
            Pasni<span className="italic text-white/60"> — Sailing Through Time</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.22em] text-white/70">
            <a href="#city" className="hover:text-white transition">City</a>
            <a href="#book" className="hover:text-white transition">Book</a>
            <a href="#author" className="hover:text-white transition">Author</a>
            <a href="#developer" className="hover:text-white transition">Developer</a>
            <a
              href={AUTHOR_IG}
              target="_blank"
              rel="noreferrer noopener"
              className="skeuo-btn px-4 py-2 rounded-full text-white"
            >
              Get the Book
            </a>
          </nav>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden p-2 -mr-2"
          >
            <div className="w-6 h-px bg-white mb-1.5" />
            <div className="w-6 h-px bg-white mb-1.5" />
            <div className="w-6 h-px bg-white" />
          </button>
        </div>
        {menuOpen && (
          <nav className="md:hidden bg-black/95 border-t border-white/10 px-6 py-6 flex flex-col gap-4 text-sm uppercase tracking-[0.22em] text-white/80">
            <a href="#city" onClick={() => setMenuOpen(false)}>City</a>
            <a href="#book" onClick={() => setMenuOpen(false)}>Book</a>
            <a href="#author" onClick={() => setMenuOpen(false)}>Author</a>
            <a href="#developer" onClick={() => setMenuOpen(false)}>Developer</a>
            <a
              href={AUTHOR_IG}
              target="_blank"
              rel="noreferrer noopener"
              className="skeuo-btn mt-2 px-4 py-3 rounded-full text-center"
              onClick={() => setMenuOpen(false)}
            >
              Get the Book
            </a>
          </nav>
        )}
      </header>

      {/* ===== HERO ===== */}
      <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
        <img
          src={heroAsset.url}
          alt="Aerial view of Pasni — the city of golden deserts and blue beaches"
          className="absolute inset-0 h-full w-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black" />
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen opacity-80"
        />
        {/* Opening doors reveal */}
        <div className="intro-door-l absolute inset-y-0 left-0 w-1/2 bg-black z-20 border-r border-white/10" />
        <div className="intro-door-r absolute inset-y-0 right-0 w-1/2 bg-black z-20 border-l border-white/10" />
        <div className="relative z-10 h-full flex flex-col justify-end pb-20 md:pb-28 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="reactive-3d" style={{ ["--rx-intensity" as never]: 3, ["--ry-intensity" as never]: 3 }}>
            <p className="intro-meta text-xs uppercase tracking-[0.4em] text-white/70 mb-6">
              Balochistan · Pakistan
            </p>
            <h1 className="intro-title font-display text-[clamp(3.5rem,12vw,11rem)] leading-[0.85] tracking-tight glitch" data-text="Pasni">
              Pasni
            </h1>
            <p className="intro-sub font-display italic text-[clamp(1.5rem,4vw,3rem)] text-white/85 mt-2">
              sailing through time
            </p>
            <p className="intro-meta mt-8 max-w-xl text-base md:text-lg text-white/70">
              The city of <span className="text-white">Golden Deserts</span> and{" "}
              <span className="text-white">Blue Beaches</span> — a book by Badil Baloch about the city of Pasni.
            </p>
            <div className="intro-meta mt-10 flex flex-wrap gap-4">
              <a
                href={AUTHOR_IG}
                target="_blank"
                rel="noreferrer noopener"
                className="skeuo-btn px-7 py-4 rounded-full text-sm uppercase tracking-[0.2em]"
              >
                Get the Book
              </a>
              <a
                href="#city"
                className="glass px-7 py-4 rounded-full text-sm uppercase tracking-[0.2em]"
              >
                Explore the city
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-white/50 animate-pulse">
          Scroll
        </div>
      </section>

      {/* ===== CITY — HORIZONTAL SCROLL GALLERY ===== */}
      <HorizontalGallery />

      {/* ===== Photographer credits ===== */}
      <section className="relative px-6 md:px-12 max-w-7xl mx-auto py-20 md:py-28">
        <div className="reveal border-t border-white/10 pt-12">
          <p className="text-xs uppercase tracking-[0.4em] text-white/50 mb-8">
            Photography by
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {photographers.map((p) => (
              <a
                key={p.handle}
                href={`https://www.instagram.com/${p.handle}/`}
                target="_blank"
                rel="noreferrer noopener"
                className="group block glass rounded-2xl p-6"
              >
                <p className="font-display text-3xl md:text-4xl group-hover:text-[#9b7aff] transition">
                  {p.name}
                </p>
                <p className="mt-2 text-sm text-white/60 group-hover:text-white transition">
                  @{p.handle} →
                </p>
              </a>
            ))}
          </div>
          <p className="mt-10 text-xs text-white/40 max-w-2xl leading-relaxed">
            All photographs featured on this page were sourced from the public Instagram profiles
            of the photographers above and are used here with appreciation and full credit.
          </p>
        </div>
      </section>

      {/* ===== MARQUEE ===== */}
      <div className="relative overflow-hidden border-y border-white/10 py-8 bg-black">
        <div className="flex whitespace-nowrap animate-marquee font-display text-5xl md:text-7xl text-white/90">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="mx-10 inline-flex items-center gap-10">
              Pasni <span className="text-[#5E0ED7]">✦</span>
              <span className="italic text-white/50">sailing through time</span>
              <span className="text-[#5E0ED7]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ===== THE BOOK ===== */}
      <section id="book" className="relative py-28 md:py-40 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="reveal flex justify-center">
            <div
              className="reactive-3d w-[280px] md:w-[400px] aspect-[3/4] shadow-[0_30px_80px_-10px_rgba(94,14,215,0.6)]"
              style={{ ["--rx-intensity" as never]: 8, ["--ry-intensity" as never]: 10 }}
            >
              <img
                src={bookCoverAsset.url}
                alt="Cover of the book Pasni — Sailing Through Time"
                className="w-full h-full object-cover rounded-sm"
              />
            </div>
          </div>
          <div className="reveal reveal-delay-2">
            <p className="text-xs uppercase tracking-[0.4em] text-[#9b7aff] mb-6">The Book</p>
            <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
              Pasni<br />
              <span className="italic text-white/70">Sailing Through Time</span>
            </h2>
            <p className="mt-8 text-white/70 leading-relaxed">
              A photographic and historical journey through Pasni — its dunes, its fishermen,
              its silent star-lit nights. The book gathers stories, images and memories of a
              coastal Baloch town that has been quietly sailing through time.
            </p>
            <blockquote className="mt-10 border-l-2 border-[#5E0ED7] pl-6 font-display italic text-2xl text-white/85">
              "Some places do not change with time — they teach time how to wait."
            </blockquote>

            <ul className="mt-12 space-y-4">
              {learnings.map((l) => (
                <li key={l} className="flex items-start gap-4 text-white/80">
                  <span className="mt-2 h-px w-6 bg-[#5E0ED7] shrink-0" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>

            <a
              href={AUTHOR_IG}
              target="_blank"
              rel="noreferrer noopener"
              className="skeuo-btn inline-block mt-12 px-7 py-4 rounded-full text-sm uppercase tracking-[0.2em]"
            >
              Get the book on Instagram →
            </a>
          </div>
        </div>
      </section>

      {/* ===== AUTHOR ===== */}
      <section id="author" className="relative py-28 md:py-40 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="reveal reveal-delay-2 order-2 md:order-1">
            <p className="text-xs uppercase tracking-[0.4em] text-[#9b7aff] mb-6">The Author</p>
            <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
              Badil Baloch
            </h2>
            <p className="mt-8 text-white/70 leading-relaxed text-lg">
              Writer, traveller and son of the Makran coast. Badil grew up between the dunes and
              the sea of Pasni, and now spends his time documenting the people, the silence and
              the stories of his hometown.
            </p>
            <p className="mt-4 text-white/60 leading-relaxed">
              "Pasni — Sailing Through Time" is his quiet attempt to put a forgotten town on the
              map of those who care about places worth remembering.
            </p>
            <a
              href="https://www.instagram.com/badil_baloch"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-3 mt-10 px-7 py-4 rounded-full border border-white/30 hover:bg-white/10 transition text-sm uppercase tracking-[0.2em]"
            >
              Follow on Instagram →
            </a>
          </div>
          <div className="reveal order-1 md:order-2 flex justify-center">
            <div
              className="reactive-3d w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden ring-1 ring-white/15 shadow-[0_30px_80px_-10px_rgba(255,255,255,0.15)]"
              style={{ ["--rx-intensity" as never]: 6, ["--ry-intensity" as never]: 8 }}
            >
              <img src={authorAsset.url} alt="Badil Baloch — author" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== DEVELOPER ===== */}
      <section
        id="developer"
        className="relative py-28 md:py-40 px-6 md:px-12 border-t border-white/10 bg-gradient-to-b from-black via-[#1a0440] to-black"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="reveal flex justify-center">
            <div
              className="reactive-3d w-64 h-80 md:w-80 md:h-[28rem] rounded-md overflow-hidden ring-1 ring-[#5E0ED7]/50 shadow-[0_40px_90px_-10px_rgba(94,14,215,0.7)]"
              style={{ ["--rx-intensity" as never]: 10, ["--ry-intensity" as never]: 12 }}
            >
              <img src={developerAsset.url} alt="Baloch Khan KB — developer" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="reveal reveal-delay-2">
            <p className="text-xs uppercase tracking-[0.4em] text-[#c9b3ff] mb-6">Web Developer</p>
            <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
              Baloch Khan KB
            </h2>
            <p className="mt-8 text-white/75 leading-relaxed text-lg">
              Vibe coder, designer and tech enthusiast — currently studying at Bahria University.
              Built this site as a tribute to Pasni and to a friend's book.
            </p>
            <p className="mt-4 text-white/60 leading-relaxed">
              He loves cinematic interfaces, slow motion, and websites that feel like films.
            </p>
            <a
              href="https://www.instagram.com/balochkhankb8"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-3 mt-10 px-7 py-4 rounded-full bg-[#5E0ED7] hover:bg-[#7322ed] transition text-sm uppercase tracking-[0.2em]"
            >
              Follow on Instagram →
            </a>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="relative border-t border-white/10 px-6 md:px-12 py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 text-sm">
          <div>
            <p className="font-display text-3xl">Pasni</p>
            <p className="italic text-white/50 -mt-1">sailing through time</p>
            <p className="mt-6 text-white/50 leading-relaxed">
              A photographic book about a quiet coastal town in Balochistan.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-4">Connect</p>
            <ul className="space-y-2">
              <li>
                <a href="https://www.instagram.com/badil_baloch" target="_blank" rel="noreferrer noopener" className="hover:text-[#9b7aff]">
                  @badil_baloch — Author
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/balochkhankb8" target="_blank" rel="noreferrer noopener" className="hover:text-[#9b7aff]">
                  @balochkhankb8 — Developer
                </a>
              </li>
              <li className="text-white/40 text-xs uppercase tracking-[0.25em] pt-2">
                For the book — DM @badil_baloch on Instagram
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-4">Photography</p>
            <ul className="space-y-2 text-white/70">
              {photographers.map((p) => (
                <li key={p.handle}>{p.name}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between text-xs text-white/40">
          <p>© {new Date().getFullYear()} Pasni — Sailing Through Time. All rights reserved.</p>
          <p>Crafted with care in Balochistan.</p>
        </div>
      </footer>
    </main>
  );
}

/* ===== Horizontal scroll-snap gallery =====
   Sticky viewport with a horizontal track that translates as you scroll
   vertically through the section, revealing photos one by one. */
function HorizontalGallery() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    let ticking = false;
    let lastP = -1;
    const compute = () => {
      ticking = false;
      const rect = wrap.getBoundingClientRect();
      const total = wrap.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? scrolled / total : 0;
      const max = track.scrollWidth - window.innerWidth;
      track.style.transform = `translate3d(${-p * max}px, 0, 0)`;
      if (barRef.current) barRef.current.style.width = `${p * 100}%`;
      if (pctRef.current) pctRef.current.textContent = `${Math.round(p * 100)}%`;
      // Throttle React state updates so the bar text only re-renders occasionally
      if (Math.abs(p - lastP) > 0.05 || p === 0 || p === 1) {
        lastP = p;
        setProgress(p);
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="city"
      ref={wrapRef}
      className="relative"
      style={{ height: `${gallery.length * 70}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(94,14,215,0.18),transparent_60%)]" />

        <div className="relative z-10 px-6 md:px-12 pt-24 md:pt-28 max-w-7xl mx-auto w-full">
          <p className="text-xs uppercase tracking-[0.4em] text-[#9b7aff] mb-4">The City</p>
          <h2 className="font-display text-4xl md:text-6xl leading-[0.95]">
            Pasni, <span className="italic text-white/70">frame by frame.</span>
          </h2>
          <p className="mt-4 max-w-xl text-white/60 text-sm md:text-base">
            Scroll to drift along the coast — every frame is another corner of the city.
          </p>
        </div>

        <div className="relative flex-1 flex items-center mt-6 md:mt-10">
          <div
            ref={trackRef}
            className="flex gap-6 md:gap-10 px-6 md:px-16 will-change-transform"
          >
            {gallery.map((g, i) => (
              <figure
                key={i}
                className="relative shrink-0 w-[80vw] md:w-[55vw] h-[58vh] md:h-[68vh] overflow-hidden rounded-2xl gallery-card hoverable"
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <figcaption className="absolute bottom-6 left-6 right-6">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-white/60">
                    Frame {String(i + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
                  </p>
                  <p className="font-display text-2xl md:text-3xl mt-2 text-white">
                    {g.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
            <div className="shrink-0 w-[20vw]" />
          </div>
        </div>

        {/* Progress bar */}
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto w-full pb-10">
          <div className="h-px w-full bg-white/10 overflow-hidden">
            <div
              ref={barRef}
              className="h-px bg-[#9b7aff]"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          <p className="mt-3 text-[10px] uppercase tracking-[0.4em] text-white/40">
            Keep scrolling — <span ref={pctRef}>{Math.round(progress * 100)}%</span>
          </p>
        </div>
      </div>
    </section>
  );
}
