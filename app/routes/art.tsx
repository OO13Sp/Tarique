import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";

export function meta() {
  return [
    { title: "Art — TARTIQUE" },
    { name: "description", content: "An experimental exhibition of art, form and expression at TARTIQUE." },
  ];
}

type Artwork = {
  id: number;
  title: string;
  artist: string;
  medium: "Painting" | "Photography" | "Print" | "Mixed media";
  year: string;
  dimensions: string;
  image: string;
  ratio: "portrait" | "square" | "landscape";
};

const photo = (id: string, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

// Temporary editorial images and fictional catalogue information.
// Replace this array with real product data when the catalogue is ready.
const ARTWORKS: Artwork[] = [
  { id: 1, title: "A Study in Silence", artist: "TARTIQUE EDITIONS", medium: "Painting", year: "2026", dimensions: "80 × 110 cm", image: photo("photo-1579783902614-a3fb3927b6a5"), ratio: "portrait" },
  { id: 2, title: "The Space Between", artist: "TARTIQUE EDITIONS", medium: "Painting", year: "2026", dimensions: "100 × 100 cm", image: photo("photo-1541961017774-22349e4a1262"), ratio: "square" },
  { id: 3, title: "An Unfinished Thought", artist: "TARTIQUE EDITIONS", medium: "Painting", year: "2026", dimensions: "90 × 120 cm", image: photo("photo-1577083552431-6e5fd01aa342"), ratio: "portrait" },
  { id: 4, title: "Colour as Memory", artist: "TARTIQUE EDITIONS", medium: "Mixed media", year: "2026", dimensions: "120 × 90 cm", image: photo("photo-1549490349-8643362247b5"), ratio: "landscape" },
  { id: 5, title: "After the Light", artist: "TARTIQUE EDITIONS", medium: "Photography", year: "2026", dimensions: "70 × 100 cm", image: photo("photo-1500534623283-312aade485b7"), ratio: "landscape" },
  { id: 6, title: "Fragments of Form", artist: "TARTIQUE EDITIONS", medium: "Print", year: "2026", dimensions: "60 × 80 cm", image: photo("photo-1571115764595-644a1f56a55c"), ratio: "portrait" },
  { id: 7, title: "The Quiet Interval", artist: "TARTIQUE EDITIONS", medium: "Painting", year: "2026", dimensions: "100 × 120 cm", image: photo("photo-1578301978693-85fa9c0320b9"), ratio: "landscape" },
  { id: 8, title: "Beyond the Surface", artist: "TARTIQUE EDITIONS", medium: "Mixed media", year: "2026", dimensions: "75 × 100 cm", image: photo("photo-1561214115-f2f134cc4912"), ratio: "portrait" },
];

const FEATURED_IMAGE = photo("photo-1541961017774-22349e4a1262", 2000);
const SPOTLIGHT_IMAGE = photo("photo-1579783902614-a3fb3927b6a5", 1800);
const CATEGORIES = ["All works", "Painting", "Photography", "Print", "Mixed media"] as const;
type Category = (typeof CATEGORIES)[number];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true" className="h-5 w-5"><path d="M5 19 19 5M7 5h12v12" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true" className="h-5 w-5"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>
  );
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

function useInView<T extends HTMLElement>(threshold = 0.14) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold });
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`${className} transition-[opacity,transform,clip-path] duration-[1100ms] ease-out motion-reduce:transition-none ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function ArtHeader() {
  return (
    <header className="relative z-50 border-b border-line/50 bg-canvas/10">
      <div className="mx-auto flex h-18 max-w-[1700px] items-center justify-between px-5 sm:px-9 lg:h-22 lg:px-14">
        <Link to="/" className="font-display text-[1.8rem] tracking-[-0.065em] text-ink sm:text-[2rem]" aria-label="Tartique home">Tartique<span className="text-accent">.</span></Link>
        <div className="hidden items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-muted md:flex"><span>Collection 01</span><span className="h-px w-7 bg-line"/><span>Art</span></div>
        <nav aria-label="Art navigation" className="flex items-center gap-5 text-[10px] uppercase tracking-[0.18em] text-ink sm:gap-8 sm:text-xs">
          <a href="#collection" className="transition-colors hover:text-accent">Works</a>
          <Link to="/decor" className="transition-colors hover:text-accent">Décor</Link>
          <Link to="/cart" className="transition-colors hover:text-accent">Bag</Link>
        </nav>
      </div>
    </header>
  );
}

function PaintingHero() {
  const scene = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!scene.current) return;
        const rect = scene.current.getBoundingClientRect();
        const distance = Math.max(1, rect.height - window.innerHeight);
        setProgress(Math.max(0, Math.min(1, -rect.top / distance)));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [reduced]);
  const p = reduced ? 1 : progress;
  return (
    <section ref={scene} aria-label="Art exhibition introduction" className="relative h-[175svh] min-h-[980px] bg-transparent max-md:h-[150svh] max-md:min-h-[790px]">
      <div className="sticky top-0 flex h-svh min-h-[560px] flex-col overflow-hidden px-5 pt-18 pb-8 sm:px-10 lg:px-16 lg:pt-22">
        <div className="pointer-events-none absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 180 180%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.75%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%22.3%22/%3E%3C/svg%3E')" }} />
        <div className="relative z-10 mx-auto flex w-full max-w-[1600px] items-start justify-between gap-5 text-[10px] uppercase tracking-[0.25em] text-muted sm:text-xs">
          <span>01 / The art collection</span><span className="hidden sm:block">An exhibition of the extraordinary</span><span>Est. TARTIQUE</span>
        </div>
        <div className="relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col items-center justify-center">
          <h1 className="pointer-events-none relative z-20 mb-[-2vw] w-full text-center font-display text-[clamp(4.2rem,13vw,13.5rem)] leading-[0.85] tracking-[-0.085em] text-ink" style={{ opacity: Math.max(0, 1 - p * 2.5), transform: `translateY(${-p * 65}px)` }}>
            Art<span className="font-normal italic text-accent">.</span>
          </h1>
          <div className="relative z-10 w-full max-w-[760px]" style={{ width: `${Math.min(94, 53 + p * 43)}%`, transform: `translateY(${(1-p)*26}px)` }}>
            <div className="relative mx-auto aspect-[5/4] overflow-hidden bg-paper-dark shadow-[0_30px_90px_-30px_rgba(0,0,0,0.3)]" style={{ padding: `${Math.max(0, 16 - p * 15)}px`, border: `${Math.max(2, 12 - p * 10)}px solid var(--color-paper-dark, #211f1b)` }}>
              <div className="relative h-full w-full overflow-hidden bg-paper-light">
                <img src={FEATURED_IMAGE} alt="Expressive abstract painting introducing the exhibition" fetchPriority="high" className="h-full w-full object-cover" style={{ clipPath: `inset(0 ${Math.max(0, (1-p)*18)}% 0 0)`, transform: `scale(${1.07 - p*.07})` }} />
                <div className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: "linear-gradient(110deg,transparent 15%,rgba(255,245,224,.2) 50%,transparent 85%)" }} />
              </div>
            </div>
            <div className="mt-4 flex justify-between text-[9px] uppercase tracking-[0.2em] text-muted sm:text-[11px]"><span>Form / Colour / Feeling</span><span>No. 001</span></div>
          </div>
          <div className="relative z-20 mt-6 text-center" style={{ opacity: Math.max(0, 1-p*2) }}>
            <p className="font-display text-lg italic text-ink sm:text-2xl">A world beyond the frame.</p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-muted">Scroll to enter the exhibition</p>
          </div>
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-[1600px] justify-between text-[10px] uppercase tracking-[0.2em] text-muted"><span>Curated expressions</span><span>↓ Explore</span></div>
      </div>
    </section>
  );
}

function ArtworkCard({ artwork, index, onInspect }: { artwork: Artwork; index: number; onInspect: (artwork: Artwork) => void }) {
  const { ref, visible } = useInView<HTMLElement>(0.12);
  const heights = ["aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[5/4]"];
  const directions = ["left", "bottom", "right", "top"] as const;
  const direction = directions[index % directions.length];
  // Each work arrives as a different kind of painted gesture, not a uniform card fade.
  const hiddenClips: Record<typeof direction, string> = {
    left: "polygon(0 0, 0 0, 0 100%, 0 100%)",
    right: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
    top: "polygon(0 0, 100% 0, 100% 0, 0 0)",
    bottom: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
  };
  const revealDelay = (index % 2) * 150;
  return (
    <article ref={ref} className="group relative min-w-0" style={{ perspective: "1200px" }}>
      <div className={`pointer-events-none absolute -left-3 top-0 hidden -translate-x-full font-display text-[clamp(4rem,9vw,10rem)] italic leading-none text-accent/10 transition-[opacity,transform] duration-[1600ms] ease-out lg:block ${visible ? "translate-y-0 opacity-100" : "translate-y-14 opacity-0"}`} aria-hidden="true">
        {String(artwork.id).padStart(2, "0")}
      </div>
      <button type="button" onClick={() => onInspect(artwork)} aria-label={`Inspect ${artwork.title}`} className="relative block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
        <div className={`relative isolate overflow-visible ${heights[index % heights.length]}`}>
          {/* The artwork emerges through a directional paint-like mask. */}
          <div
            className="absolute inset-0 overflow-hidden bg-paper-light"
            style={{
              clipPath: visible ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)" : hiddenClips[direction],
              transition: "clip-path 1450ms cubic-bezier(.22,1,.36,1), transform 1450ms cubic-bezier(.22,1,.36,1), opacity 900ms ease",
              transitionDelay: `${revealDelay}ms`,
              transform: visible ? "translate3d(0,0,0) scale(1)" : `translate3d(${direction === "left" ? -18 : direction === "right" ? 18 : 0}px, ${direction === "bottom" ? 30 : direction === "top" ? -20 : 0}px, 0) scale(1.045)`,
              opacity: visible ? 1 : 0.75,
            }}
          >
            <img src={artwork.image} alt={`${artwork.title}, sample ${artwork.medium.toLowerCase()} artwork`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.065] motion-reduce:transition-none" />
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" style={{ background: "linear-gradient(125deg, rgba(245,231,204,.16), transparent 42%, rgba(20,15,10,.18))" }} />
          </div>
          {/* A fine gallery frame assembles after the image is revealed. */}
          <div className={`pointer-events-none absolute -inset-[7px] border border-accent/40 transition-[opacity,transform] duration-[1200ms] ease-out sm:-inset-[10px] ${visible ? "scale-100 opacity-100" : "scale-[1.055] opacity-0"}`} style={{ transitionDelay: `${revealDelay + 600}ms` }} />
          <span className={`pointer-events-none absolute -top-[15px] -left-[15px] h-6 w-6 border-t border-l border-accent/70 transition-[opacity,transform] duration-1000 sm:-top-[18px] sm:-left-[18px] ${visible ? "translate-x-0 translate-y-0 opacity-100" : "translate-x-3 translate-y-3 opacity-0"}`} style={{ transitionDelay: `${revealDelay + 750}ms` }} />
          <span className={`pointer-events-none absolute -right-[15px] -bottom-[15px] h-6 w-6 border-r border-b border-accent/70 transition-[opacity,transform] duration-1000 sm:-right-[18px] sm:-bottom-[18px] ${visible ? "translate-x-0 translate-y-0 opacity-100" : "-translate-x-3 -translate-y-3 opacity-0"}`} style={{ transitionDelay: `${revealDelay + 750}ms` }} />
          <span className="absolute top-4 left-4 bg-paper/90 px-2 py-1 text-[9px] tracking-[0.2em] text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100">NO. {String(artwork.id).padStart(2,"0")}</span>
          <span className="absolute right-4 bottom-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100"><Arrow diagonal /></span>
        </div>
        {/* The museum label arrives after the canvas and frame. */}
        <div className={`mt-7 flex items-start justify-between gap-4 border-t border-line/60 pt-3 transition-[opacity,transform] duration-1000 ease-out sm:mt-9 ${visible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"}`} style={{ transitionDelay: `${revealDelay + 650}ms` }}>
          <div><h3 className="font-display text-xl leading-tight text-ink sm:text-2xl">{artwork.title}</h3><p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-muted">{artwork.medium} / {artwork.year}</p></div>
          <span className="pt-1 text-[10px] tracking-[0.16em] text-muted">{String(artwork.id).padStart(2,"0")}</span>
        </div>
      </button>
    </article>
  );
}

function Exhibition({ onInspect }: { onInspect: (artwork: Artwork) => void }) {
  const [category, setCategory] = useState<Category>("All works");
  const [sort, setSort] = useState("curated");
  const filtered = useMemo(() => {
    const works = ARTWORKS.filter((art) => category === "All works" || art.medium === category);
    return sort === "title" ? [...works].sort((a,b) => a.title.localeCompare(b.title)) : works;
  }, [category, sort]);
  return (
    <section id="collection" className="relative scroll-mt-8 bg-paper/10 px-5 py-22 sm:px-10 sm:py-30 lg:px-16 lg:py-38">
      <div className="mx-auto max-w-[1550px]">
        <Reveal><div className="flex flex-col justify-between gap-8 border-b border-line pb-10 md:flex-row md:items-end"><div><p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-accent">The exhibition / 001—008</p><h2 className="font-display text-[clamp(3.8rem,9vw,9rem)] leading-[0.92] tracking-[-0.075em] text-ink">Collected <em className="font-normal">works.</em></h2></div><p className="max-w-[280px] font-display text-lg italic leading-relaxed text-muted sm:text-xl">An invitation to look closer, linger longer, and discover something unexpected.</p></div></Reveal>
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-line/70 py-7">
          <div role="group" aria-label="Filter artworks" className="flex flex-wrap gap-x-5 gap-y-3 sm:gap-x-7">
            {CATEGORIES.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category===item} className={`border-b pb-1 text-[10px] uppercase tracking-[0.16em] transition-colors sm:text-xs ${category===item ? "border-accent text-ink" : "border-transparent text-muted hover:text-ink"}`}>{item}</button>)}
          </div>
          <label className="flex items-center gap-3 text-[10px] uppercase tracking-[0.14em] text-muted"><span>Sort</span><select value={sort} onChange={(e) => setSort(e.target.value)} className="cursor-pointer border-0 bg-transparent text-ink outline-offset-4"><option value="curated">Curated</option><option value="title">Title A–Z</option></select></label>
        </div>
        <div className="mt-12 grid grid-cols-1 items-start gap-x-7 gap-y-16 sm:grid-cols-2 sm:gap-y-22 lg:gap-x-14 xl:gap-x-24">
          {filtered.map((artwork, index) => <div key={artwork.id} className={index % 4 === 1 ? "sm:pt-24 lg:pt-36" : index % 4 === 2 ? "sm:pt-6" : ""}><ArtworkCard artwork={artwork} index={index} onInspect={onInspect} /></div>)}
        </div>
        {filtered.length === 0 && <p className="py-20 text-center font-display text-2xl text-muted">No works in this category yet.</p>}
        <div className="mt-24 flex items-center justify-between border-t border-line pt-5 text-[10px] uppercase tracking-[0.2em] text-muted"><span>End of exhibition</span><span>{String(filtered.length).padStart(2,"0")} works</span></div>
      </div>
    </section>
  );
}

function Spotlight() {
  return (
    <section className="relative overflow-hidden bg-[#191816] px-5 py-25 text-[#f1e8db] sm:px-10 sm:py-35 lg:px-16 lg:py-44">
      <div className="mx-auto grid max-w-[1450px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
        <Reveal className="relative"><div className="relative mx-auto max-w-[690px] bg-[#2a251f] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.4)] sm:p-5"><img src={SPOTLIGHT_IMAGE} alt="Featured framed painting in the exhibition" loading="lazy" className="aspect-[4/5] w-full object-cover" /></div><span className="absolute -bottom-6 right-0 text-[10px] uppercase tracking-[0.2em] text-[#b8ab99]">An intimate encounter / 01</span></Reveal>
        <Reveal delay={180} className="max-w-[540px]"><p className="mb-8 text-[10px] uppercase tracking-[0.25em] text-[#e78368]">An interlude / The art of looking</p><h2 className="font-display text-[clamp(3.6rem,7vw,8rem)] leading-[0.95] tracking-[-0.07em]">Stay a <em className="font-normal">little</em> longer.</h2><p className="mt-9 max-w-sm font-display text-xl italic leading-relaxed text-[#b8ab99]">Some works ask to be seen. Others ask to be felt.</p><a href="#collection" className="mt-12 inline-flex items-center gap-5 border-b border-[#e78368] pb-3 text-[10px] uppercase tracking-[0.2em] text-[#f1e8db] transition-colors hover:text-[#e78368]">Return to the collection <Arrow /></a></Reveal>
      </div>
    </section>
  );
}

function ArtworkInspector({ artwork, onClose }: { artwork: Artwork | null; onClose: () => void }) {
  const [zoom, setZoom] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (!artwork) return;
    setZoom(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", onKey); };
  }, [artwork, onClose]);
  if (!artwork) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={`Inspect ${artwork.title}`} className="fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-[#191816] text-[#f1e8db]">
      <div className="flex min-h-18 shrink-0 items-center justify-between border-b border-white/15 px-5 sm:px-10"><span className="text-[10px] uppercase tracking-[0.25em] text-[#b8ab99]">TARTIQUE / Artwork inspection</span><button ref={closeRef} type="button" onClick={onClose} className="p-3 text-[11px] uppercase tracking-[0.2em] hover:text-[#e78368]" aria-label="Close artwork inspection">Close ×</button></div>
      <div className="mx-auto grid w-full max-w-[1600px] flex-1 items-center gap-8 px-5 py-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-15 lg:px-12">
        <div className="flex min-h-[40vh] items-center justify-center overflow-hidden bg-[#26231f] lg:min-h-[70vh]">
          <div className="relative h-[48vh] w-full cursor-zoom-in overflow-hidden sm:h-[65vh] lg:h-[72vh]" onMouseMove={(event) => { const bounds = event.currentTarget.getBoundingClientRect(); setPosition({ x: ((event.clientX - bounds.left) / bounds.width)*100, y: ((event.clientY - bounds.top)/bounds.height)*100 }); }} onClick={() => setZoom(!zoom)} role="button" tabIndex={0} aria-label={zoom ? "Zoom out of artwork" : "Zoom into artwork"} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setZoom(!zoom); } }}>
            <img src={artwork.image.replace(/w=\d+/, "w=2200")} alt={artwork.title} className="h-full w-full object-contain transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `scale(${zoom ? 2.1 : 1})`, transformOrigin: `${position.x}% ${position.y}%` }} />
          </div>
        </div>
        <div className="max-w-md"><p className="mb-7 text-[10px] uppercase tracking-[0.2em] text-[#e78368]">Work no. {String(artwork.id).padStart(2,"0")}</p><h2 className="font-display text-[clamp(3rem,5vw,6rem)] leading-[0.98] tracking-[-0.06em]">{artwork.title}</h2><p className="mt-5 font-display text-xl italic text-[#b8ab99]">{artwork.artist}</p><div className="mt-12 space-y-4 border-t border-white/20 pt-6 text-xs tracking-[0.08em]"><div className="flex justify-between"><span className="text-[#b8ab99]">Medium</span><span>{artwork.medium}</span></div><div className="flex justify-between"><span className="text-[#b8ab99]">Dimensions</span><span>{artwork.dimensions}</span></div><div className="flex justify-between"><span className="text-[#b8ab99]">Year</span><span>{artwork.year}</span></div></div><p className="mt-9 text-xs leading-relaxed text-[#b8ab99]">Click the image to examine its details. These are temporary editorial images and sample descriptions; real artwork details will be added later.</p><button type="button" onClick={() => setZoom(!zoom)} className="mt-8 border-b border-[#e78368] pb-2 text-[10px] uppercase tracking-[0.18em]">{zoom ? "Return to full view" : "Examine the surface"} ↗</button></div>
      </div>
    </div>
  );
}

const PIGMENTS = ["#b83c2f", "#d09a35", "#274d85", "#6d7451", "#6e344a", "#eee1cb", "#263d3c"];

function AtelierMode({ blocked, onOpenStudio }: { blocked: boolean; onOpenStudio: () => void }) {
  const [active, setActive] = useState(false);
  const [color, setColor] = useState(PIGMENTS[0]);
  const [brushSize, setBrushSize] = useState(13);
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pigmentLayerRef = useRef<HTMLCanvasElement | null>(null);
  const redrawRef = useRef<() => void>(() => {});
  const paintingRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const pigmentRef = useRef(color);
  const sizeRef = useRef(brushSize);
  useEffect(() => { pigmentRef.current = color; }, [color]);
  useEffect(() => { sizeRef.current = brushSize; }, [brushSize]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const pigmentLayer = document.createElement("canvas");
    pigmentLayerRef.current = pigmentLayer;
    let frame = 0;
    let dpr = 1;

    const redraw = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(pigmentLayer, 0, 0);

      // The canvas is a background layer. All gallery content, including
      // images, frames, headings and the large ART lettering, sits above it.

    };
    const scheduleRedraw = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        redraw();
      });
    };
    redrawRef.current = scheduleRedraw;
    const resize = () => {
      const old = document.createElement("canvas");
      old.width = pigmentLayer.width;
      old.height = pigmentLayer.height;
      if (old.width && old.height) old.getContext("2d")?.drawImage(pigmentLayer, 0, 0);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = pigmentLayer.width = Math.round(window.innerWidth * dpr);
      canvas.height = pigmentLayer.height = Math.round(window.innerHeight * dpr);
      const pigmentCtx = pigmentLayer.getContext("2d");
      pigmentCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (old.width && old.height) pigmentCtx?.drawImage(old, 0, 0, old.width / dpr, old.height / dpr);
      scheduleRedraw();
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", scheduleRedraw, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", scheduleRedraw);
      pigmentLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!active || blocked) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setActive(false); paintingRef.current = false; }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, blocked]);

  const paintDot = (x: number, y: number, radius: number, pigment: string, scatter = false) => {
    const ctx = pigmentLayerRef.current?.getContext("2d");
    if (!ctx) return;
    ctx.save();
    ctx.globalAlpha = 0.7 + Math.random() * 0.22;
    ctx.fillStyle = pigment;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0.7, radius * (0.72 + Math.random() * 0.48)), Math.max(0.7, radius * (0.48 + Math.random() * 0.52)), Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
    if (scatter) {
      for (let i = 0; i < 10; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = radius * (1.4 + Math.random() * 3.6);
        const r = Math.max(0.5, radius * (0.04 + Math.random() * 0.18));
        ctx.beginPath(); ctx.arc(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance, r, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
    redrawRef.current();
  };

  const move = (event: React.PointerEvent<HTMLCanvasElement>) => {
    setCursor({ x: event.clientX, y: event.clientY, visible: true });
    if (!paintingRef.current) return;
    const previous = lastRef.current;
    const now = { x: event.clientX, y: event.clientY, time: performance.now() };
    if (previous) {
      const distance = Math.hypot(now.x - previous.x, now.y - previous.y);
      const speed = distance / Math.max(1, now.time - previous.time);
      const radius = sizeRef.current * (0.65 + Math.min(speed, 2) * 0.18);
      const steps = Math.min(150, Math.ceil(distance / Math.max(1.5, radius * 0.22)));
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        paintDot(previous.x + (now.x - previous.x) * t, previous.y + (now.y - previous.y) * t, radius * (0.65 + Math.random() * 0.35), pigmentRef.current, Math.random() < 0.012);
      }
    }
    lastRef.current = now;
  };

  const start = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    paintingRef.current = true;
    lastRef.current = { x: event.clientX, y: event.clientY, time: performance.now() };
    const next = PIGMENTS[Math.floor(Math.random() * PIGMENTS.length)];
    pigmentRef.current = next; setColor(next);
    paintDot(event.clientX, event.clientY, sizeRef.current, next, true);
  };
  const stop = () => { paintingRef.current = false; lastRef.current = null; };
  const clear = () => {
    const canvas = pigmentLayerRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    redrawRef.current();
  };

  return (
    <>
      <canvas ref={canvasRef} aria-label="Interactive paint canvas" className="pointer-events-none fixed inset-0 z-0 h-dvh w-full" />
      <div aria-label="Paint on the gallery background" className={`fixed inset-0 z-[85] ${active && !blocked ? "touch-none cursor-none" : "pointer-events-none"}`} style={{ pointerEvents: active && !blocked ? "auto" : "none" }} onPointerDown={start} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onPointerLeave={() => { setCursor((c) => ({ ...c, visible: false })); stop(); }} />
      {active && !blocked && cursor.visible && <div aria-hidden="true" className="pointer-events-none fixed z-[95] -translate-x-2 -translate-y-7 text-[30px] drop-shadow-md" style={{ left: cursor.x, top: cursor.y }}>🖌️</div>}
      <div className="fixed bottom-5 right-5 z-[96] flex flex-col items-end gap-3 sm:bottom-8 sm:right-8">
        {active && !blocked && <div className="flex max-w-[calc(100vw-2.5rem)] flex-wrap items-center gap-3 border border-[#746858]/35 bg-[#201e1b]/95 px-4 py-3 text-[#f1e8db] shadow-[0_16px_50px_rgba(0,0,0,.25)] backdrop-blur-xl">
          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[#b8ab99] sm:block">Atelier / Paint</span>
          <div className="flex gap-1" aria-label="Pigment palette">{PIGMENTS.map((pigment) => <button key={pigment} type="button" onClick={() => { setColor(pigment); pigmentRef.current = pigment; }} aria-label={`Select pigment ${pigment}`} aria-pressed={color === pigment} className={`h-5 w-5 rounded-full border ${color === pigment ? "border-white ring-1 ring-white/80 ring-offset-2 ring-offset-[#201e1b]" : "border-white/20"}`} style={{ backgroundColor: pigment }}/>)}</div>
          <label className="flex items-center gap-2 text-[10px] uppercase tracking-wider"><span>Size</span><input type="range" min="4" max="32" value={brushSize} onChange={(e) => setBrushSize(Number(e.target.value))} className="w-16 accent-[#e78368]" /></label>
          <button type="button" onClick={clear} className="border-b border-[#e78368] pb-1 text-[10px] uppercase tracking-widest">Clear</button>
          <button type="button" onClick={() => { setActive(false); stop(); onOpenStudio(); }} className="border border-[#e78368]/70 px-3 py-2 text-[10px] uppercase tracking-widest">My canvas ↗</button>
          <button type="button" onClick={() => { setActive(false); stop(); }} className="text-lg leading-none" aria-label="Exit painting mode">×</button>
        </div>}
        {!active && <button type="button" onClick={onOpenStudio} className="border border-[#e78368]/45 bg-[#201e1b] px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-[#f1e8db] hover:bg-[#35302a]">Create your own canvas ↗</button>}
        <button type="button" aria-pressed={active && !blocked} onClick={() => { setActive((value) => !value); stop(); }} className="flex items-center gap-3 border border-[#e78368]/50 bg-[#201e1b] px-5 py-3 text-[#f1e8db] shadow-[0_12px_35px_rgba(0,0,0,.22)] transition-colors hover:bg-[#35302a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e78368]">
          <span aria-hidden="true" className="text-xl">🖌️</span><span className="text-[10px] uppercase tracking-[0.2em]">{active ? "Exit atelier" : "Paint the gallery"}</span>
        </button>
      </div>
    </>
  );
}


/** A separate white sheet: gallery paint remains independent of studio artwork. */
function PersonalCanvasStudio({ onClose }: { onClose: () => void }) {
  const sheetRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const previousRef = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<ImageData[]>([]);
  const [pigment, setPigment] = useState(PIGMENTS[0]);
  const [width, setWidth] = useState(12);
  const [historyCount, setHistoryCount] = useState(0);

  useEffect(() => {
    const canvas = sheetRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const prior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", escape);
    return () => { document.body.style.overflow = prior; window.removeEventListener("keydown", escape); };
  }, [onClose]);

  const point = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    return { x: (event.clientX - rect.left) * canvas.width / rect.width, y: (event.clientY - rect.top) * canvas.height / rect.height };
  };
  const begin = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const canvas = sheetRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (historyRef.current.length > 15) historyRef.current.shift();
    setHistoryCount(historyRef.current.length);
    event.currentTarget.setPointerCapture(event.pointerId);
    drawingRef.current = true;
    const p = point(event);
    previousRef.current = p;
    ctx.fillStyle = pigment;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(p.x, p.y, width / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  };
  const move = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = sheetRef.current?.getContext("2d");
    if (!ctx || !previousRef.current) return;
    const next = point(event);
    ctx.save();
    ctx.strokeStyle = pigment;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.moveTo(previousRef.current.x, previousRef.current.y);
    ctx.lineTo(next.x, next.y);
    ctx.stroke();
    ctx.restore();
    previousRef.current = next;
  };
  const end = () => { drawingRef.current = false; previousRef.current = null; };
  const clear = () => {
    const canvas = sheetRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (historyRef.current.length > 15) historyRef.current.shift();
    setHistoryCount(historyRef.current.length);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };
  const undo = () => {
    const snapshot = historyRef.current.pop();
    if (snapshot) sheetRef.current?.getContext("2d")?.putImageData(snapshot, 0, 0);
    setHistoryCount(historyRef.current.length);
  };
  const savePng = () => {
    const canvas = sheetRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "tartique-my-painting.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };
  const savePdf = () => {
    const canvas = sheetRef.current;
    if (!canvas) return;
    // Native print-to-PDF: no additional library or server required.
    const printWindow = window.open("", "_blank");
    if (!printWindow) { window.alert("Please allow pop-ups to save your painting as a PDF."); return; }
    const image = canvas.toDataURL("image/png");
    printWindow.document.open();
    printWindow.document.write(`<!doctype html><html><head><title>TARTIQUE — My Painting</title><style>@page{size:landscape;margin:10mm}html,body{margin:0;background:white}body{height:100vh;display:flex;align-items:center;justify-content:center}img{display:block;max-width:100%;max-height:95vh;object-fit:contain}@media print{body{height:95vh}}</style></head><body><img src="${image}" alt="My painting" onload="setTimeout(()=>window.print(),250)"></body></html>`);
    printWindow.document.close();
  };

  return (
    <div role="dialog" aria-modal="true" aria-label="Your personal painting studio" className="fixed inset-0 z-[120] flex flex-col overflow-y-auto bg-[#181714] text-[#f1e8db]">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-b border-white/15 px-5 py-4 sm:px-9">
        <div><p className="text-[9px] uppercase tracking-[0.28em] text-[#e78368]">TARTIQUE / Atelier</p><h2 className="mt-1 font-display text-2xl sm:text-3xl">Your blank canvas<span className="text-[#e78368]">.</span></h2></div>
        <button type="button" onClick={onClose} className="border border-white/25 px-4 py-2 text-[10px] uppercase tracking-[0.18em] hover:border-[#e78368]">Close studio ×</button>
      </div>
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-4 px-4 py-5 sm:px-9">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-white/15 pb-4">
          <div className="flex items-center gap-2" aria-label="Paint colors">{PIGMENTS.map((c) => <button key={c} type="button" aria-label={`Choose ${c}`} aria-pressed={pigment === c} onClick={() => setPigment(c)} className={`h-7 w-7 rounded-full border ${pigment === c ? "ring-2 ring-white ring-offset-2 ring-offset-[#181714]" : "border-white/20"}`} style={{ backgroundColor: c }} />)}</div>
          <label className="flex items-center gap-3 text-[10px] uppercase tracking-[0.15em]">Brush <input type="range" min="2" max="55" value={width} onChange={(event) => setWidth(Number(event.target.value))} className="w-24 accent-[#e78368]" /><span className="w-5 tabular-nums">{width}</span></label>
          <div className="ml-auto flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.15em]">
            <button type="button" onClick={undo} disabled={!historyCount} className="disabled:opacity-35 hover:text-[#e78368]">Undo</button>
            <button type="button" onClick={clear} className="hover:text-[#e78368]">New canvas</button>
            <button type="button" onClick={savePng} className="border border-white/35 px-3 py-2 hover:border-[#e78368]">Save PNG ↓</button>
            <button type="button" onClick={savePdf} className="bg-[#e78368] px-3 py-2 text-[#181714] hover:bg-[#f2a38c]">Save PDF ↗</button>
          </div>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden py-2">
          <canvas ref={sheetRef} width={1400} height={1000} onPointerDown={begin} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end} aria-label="Blank white canvas. Drag to paint." className="block max-h-[calc(100dvh-245px)] w-auto max-w-full cursor-crosshair touch-none bg-white shadow-[0_18px_75px_rgba(0,0,0,.5)]" style={{ aspectRatio: "7 / 5" }} />
        </div>
        <p className="text-center text-[10px] tracking-[0.1em] text-[#b8ab99]">Drag to paint. Save PNG downloads an image; Save PDF opens your browser's print dialog — choose “Save as PDF”.</p>
      </div>
    </div>
  );
}

export default function Art() {
  const [inspected, setInspected] = useState<Artwork | null>(null);
  const [studioOpen, setStudioOpen] = useState(false);
  const closeInspector = () => setInspected(null);
  return (
    <main className="tartique-art-theme relative isolate min-h-screen bg-canvas text-ink">
      <style>{`
        .tartique-art-theme, .tartique-art-theme :where(section,article,header,footer,aside,button,a,h1,h2,h3,p,span){
          transition-property:background-color,color,border-color,box-shadow;
          transition-duration:950ms;
          transition-timing-function:cubic-bezier(.22,1,.36,1);
        }
        @media(prefers-reduced-motion:reduce){.tartique-art-theme,.tartique-art-theme :where(section,article,header,footer,aside,button,a,h1,h2,h3,p,span){transition-duration:0ms!important}}
      `}</style>
      <style>{`@media (prefers-reduced-motion: reduce) {
        #collection article *, #collection article { transition-duration: 0.01ms !important; transition-delay: 0ms !important; }
      }`}</style>
      <div className="relative z-10">
      <ArtHeader />
      <PaintingHero />
      <Exhibition onInspect={setInspected} />
      <Spotlight />
      <footer className="bg-transparent px-5 py-20 sm:px-10 lg:px-16"><div className="mx-auto flex max-w-[1550px] flex-col justify-between gap-10 border-t border-line pt-12 md:flex-row md:items-end"><div><p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-accent">Continue the exploration</p><Link to="/decor" className="group inline-flex items-center gap-5 font-display text-[clamp(3.5rem,8vw,8rem)] leading-none tracking-[-0.07em] text-ink">Décor <span className="transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2"><Arrow diagonal /></span></Link></div><div className="flex justify-between gap-10 text-[10px] uppercase tracking-[0.2em] text-muted"><span>Art / 01</span><Link to="/" className="hover:text-ink">Back to the catalogue</Link></div></div></footer>
      </div>
      <AtelierMode blocked={Boolean(inspected) || studioOpen} onOpenStudio={() => setStudioOpen(true)} />
      {studioOpen && <PersonalCanvasStudio onClose={() => setStudioOpen(false)} />}
      <ArtworkInspector artwork={inspected} onClose={closeInspector} />
    </main>
  );
}
