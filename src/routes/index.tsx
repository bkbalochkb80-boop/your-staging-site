import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-pasni.jpg";
import boatsImg from "@/assets/gallery-boats.jpg";
import cliffsImg from "@/assets/gallery-cliffs.jpg";
import streetImg from "@/assets/gallery-street.jpg";
import netsImg from "@/assets/gallery-nets.jpg";
import aerialImg from "@/assets/gallery-aerial.jpg";
import bookCover from "@/assets/book-cover.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pasni — Sailing Through Time" },
      { name: "description", content: "A photographic journey through Pasni, the timeless coastal town of Balochistan, by Rehan." },
      { property: "og:title", content: "Pasni — Sailing Through Time" },
      { property: "og:description", content: "A photographic journey through Pasni, the timeless coastal town of Balochistan." },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#city", label: "City" },
    { href: "#book", label: "Book" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-background/85 backdrop-blur-md border-b border-border/60 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between">
          <a
            href="#top"
            className={`font-display text-xl md:text-2xl tracking-wide transition-colors ${
              scrolled ? "text-foreground" : "text-background"
            }`}
          >
            Pasni<span className="opacity-60"> — Sailing Through Time</span>
          </a>
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-sm tracking-[0.18em] uppercase transition-colors hover:opacity-70 ${
                  scrolled ? "text-foreground" : "text-background"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className={`md:hidden text-sm tracking-[0.18em] uppercase ${
              scrolled ? "text-foreground" : "text-background"
            }`}
            aria-label="Toggle menu"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-background border-t border-border mt-4">
            <nav className="flex flex-col px-6 py-6 gap-4">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm tracking-[0.18em] uppercase text-foreground"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <section id="top" className="relative h-screen min-h-[640px] w-full overflow-hidden">
        <img
          src={heroImg}
          alt="Pasni harbour at golden hour"
          width={1920}
          height={1280}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/10 to-foreground/60" />
        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col justify-end pb-20 md:pb-28">
          <p className="text-background/80 text-xs tracking-[0.3em] uppercase mb-5">
            A Photographic Journey
          </p>
          <h1 className="font-display text-background text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-light leading-[0.95] tracking-tight max-w-5xl">
            Pasni,<br />
            <span className="italic">Sailing Through Time</span>
          </h1>
          <div className="mt-10 flex items-center gap-6">
            <div className="h-px w-16 bg-background/60" />
            <p className="text-background/80 text-sm md:text-base max-w-md">
              The coastal town of Balochistan, told through the salt, light, and silence of its shore.
            </p>
          </div>
        </div>
        <a
          href="#city"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-background/70 text-xs tracking-[0.3em] uppercase animate-pulse"
        >
          Scroll
        </a>
      </section>

      <section id="city" className="py-28 md:py-40 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">
              The City
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light leading-tight">
              Where the desert meets the sea.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-6 text-lg leading-relaxed text-foreground/85">
            <p>
              Pasni is a small fishing town on the Makran coast of Balochistan, perched between
              the Arabian Sea and the ancient cliffs that have watched over it for centuries.
              For generations, its rhythm has been set by the tide, the call of the muezzin, and
              the slow return of wooden boats at dusk.
            </p>
            <p className="text-muted-foreground">
              This is a place that resists hurry — a place where time itself seems to drift, like
              a dhow on a quiet sea.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-10 pb-28 md:pb-40">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-12 gap-4 md:gap-6">
            <figure className="col-span-12 md:col-span-8 aspect-[4/3] overflow-hidden">
              <img src={cliffsImg} alt="Coastal cliffs" loading="lazy" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-[1200ms]" />
            </figure>
            <figure className="col-span-12 md:col-span-4 aspect-[3/4] overflow-hidden">
              <img src={boatsImg} alt="Dhows at sunrise" loading="lazy" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-[1200ms]" />
            </figure>
            <figure className="col-span-6 md:col-span-4 aspect-[3/4] overflow-hidden">
              <img src={streetImg} alt="Old Pasni street" loading="lazy" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-[1200ms]" />
            </figure>
            <figure className="col-span-6 md:col-span-4 aspect-[3/4] overflow-hidden">
              <img src={netsImg} alt="Fisherman mending nets" loading="lazy" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-[1200ms]" />
            </figure>
            <figure className="col-span-12 md:col-span-4 aspect-[3/4] overflow-hidden">
              <img src={aerialImg} alt="Aerial of the coast" loading="lazy" className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-[1200ms]" />
            </figure>
          </div>
        </div>
      </section>

      <section id="book" className="bg-secondary py-28 md:py-40 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-12 md:gap-20 items-center">
          <div className="md:col-span-5">
            <div className="aspect-[3/4] overflow-hidden bg-muted shadow-2xl">
              <img src={bookCover} alt="Pasni book cover" loading="lazy" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">The Book</p>
            <h2 className="font-display text-4xl md:text-6xl font-light leading-[1.05] mb-8">
              A quiet record of a coast<br />
              <span className="italic">that remembers everything.</span>
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-foreground/85">
              <p>
                <em>Pasni — Sailing Through Time</em> is a photographic essay made over years of
                returning to the same shore. Page after page, it traces the lives of the
                fishermen, the patience of the women, and the unchanging mood of the sea.
              </p>
              <p className="text-muted-foreground">
                Printed on heavy uncoated stock, bound in linen, and limited to a small first edition.
              </p>
            </div>
            <blockquote className="mt-10 pl-6 border-l-2 border-accent font-display text-xl md:text-2xl italic text-foreground/90">
              "The sea does not keep time. It keeps memory."
            </blockquote>
          </div>
        </div>
      </section>

      <section id="about" className="py-28 md:py-40 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6">The Author</p>
            <h2 className="font-display text-4xl md:text-5xl font-light leading-tight">Rehan</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-6 text-lg leading-relaxed text-foreground/85">
            <p>
              A photographer drawn to places that move slowly. This book began as a single trip to
              the harbour and became a years-long conversation with a town that taught him to wait.
            </p>
            <p className="text-muted-foreground">Pasni is his first published work.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-foreground text-background py-28 md:py-40 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-xs tracking-[0.3em] uppercase text-background/60 mb-8">Inquiries</p>
          <h2 className="font-display text-4xl md:text-7xl font-light leading-[1.05] mb-16 max-w-4xl">
            For orders, press, or<br />a conversation about the work.
          </h2>
          <div className="grid md:grid-cols-3 gap-10 md:gap-16 border-t border-background/20 pt-12">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-background/50 mb-3">Email</p>
              <a href="mailto:hello@pasnibook.com" className="text-lg md:text-xl hover:text-accent transition-colors">
                hello@pasnibook.com
              </a>
            </div>
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-background/50 mb-3">Phone</p>
              <a href="tel:+920000000000" className="text-lg md:text-xl hover:text-accent transition-colors">
                +92 000 000 0000
              </a>
            </div>
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-background/50 mb-3">Studio</p>
              <p className="text-lg md:text-xl text-background/90">Karachi, Pakistan</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-foreground text-background/60 px-6 md:px-10 py-10 border-t border-background/10">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between gap-4 text-xs tracking-[0.2em] uppercase">
          <p>© {new Date().getFullYear()} Pasni — Sailing Through Time</p>
          <p>All photographs by Rehan</p>
        </div>
      </footer>
    </div>
  );
}
