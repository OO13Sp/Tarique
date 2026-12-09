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
    <header className="relative z-50 border-b border-line/50 bg-canvas/95 backdrop-blur-md">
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
    <section ref={scene} aria-label="Art exhibition introduction" className="relative h-[175svh] min-h-[980px] bg-canvas max-md:h-[150svh] max-md:min-h-[790px]">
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
  return (
    <article ref={ref} className={`group min-w-0 transition-[opacity,transform] duration-1000 ease-out motion-reduce:transition-none ${visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"}`}>
      <button type="button" onClick={() => onInspect(artwork)} aria-label={`Inspect ${artwork.title}`} className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
        <div className={`relative overflow-hidden bg-paper-light ${heights[index % heights.length]}`}>
          <img src={artwork.image} alt={`${artwork.title}, sample ${artwork.medium.toLowerCase()} artwork`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.045] motion-reduce:transition-none" />
          <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
          <span className="absolute top-4 left-4 bg-paper/90 px-2 py-1 text-[9px] tracking-[0.2em] text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100">NO. {String(artwork.id).padStart(2,"0")}</span>
          <span className="absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:translate-y-3"><Arrow diagonal /></span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-4 border-t border-line/60 pt-3">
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
    <section id="collection" className="relative scroll-mt-8 bg-paper px-5 py-22 sm:px-10 sm:py-30 lg:px-16 lg:py-38">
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

export default function Art() {
  const [inspected, setInspected] = useState<Artwork | null>(null);
  const closeInspector = () => setInspected(null);
  return (
    <main className="min-h-screen bg-canvas text-ink">
      <ArtHeader />
      <PaintingHero />
      <Exhibition onInspect={setInspected} />
      <Spotlight />
      <footer className="bg-canvas px-5 py-20 sm:px-10 lg:px-16"><div className="mx-auto flex max-w-[1550px] flex-col justify-between gap-10 border-t border-line pt-12 md:flex-row md:items-end"><div><p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-accent">Continue the exploration</p><Link to="/decor" className="group inline-flex items-center gap-5 font-display text-[clamp(3.5rem,8vw,8rem)] leading-none tracking-[-0.07em] text-ink">Décor <span className="transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2"><Arrow diagonal /></span></Link></div><div className="flex justify-between gap-10 text-[10px] uppercase tracking-[0.2em] text-muted"><span>Art / 01</span><Link to="/" className="hover:text-ink">Back to the catalogue</Link></div></div></footer>
      <ArtworkInspector artwork={inspected} onClose={closeInspector} />
    </main>
  );
}
