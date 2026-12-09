import { useEffect, useRef, useState } from "react";

/** Temporary editorial imagery. Replace these URLs with licensed TARTIQUE product photography. */
const PRODUCTS = [
  { id: "01", name: "The Solenne", category: "Oak dining table", material: "Natural oak", dimensions: "180 × 90 cm", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1500&q=85", position: "center", nightImage: "", description: "Quiet proportions. Warm, enduring character." },
  { id: "02", name: "The Atelier", category: "Statement dining table", material: "Dark walnut", dimensions: "220 × 100 cm", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=85", position: "center", nightImage: "", description: "A sculptural presence for considered spaces." },
  { id: "03", name: "The Forma", category: "Contemporary dining table", material: "Stone-inspired finish", dimensions: "135 cm diameter", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1500&q=85", position: "center", nightImage: "", description: "A softer silhouette. An invitation to gather." },
  { id: "04", name: "The Arc", category: "Modern dining table", material: "Oak and stone", dimensions: "200 × 95 cm", image: "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1500&q=85", position: "center", nightImage: "", description: "An elegant balance of texture and geometry." },
];

/** Each product can supply a genuine matched night photograph in `nightImage`.
 * Leave it blank until you have a photograph of the exact same room/angle.
 * In that case a CSS-lit preview is used, never an unrelated room photograph.
 * To use your own assets: nightImage: "/decor/solenne-night.webp". */

const MATERIALS = [
  { name: "Natural oak", type: "WOOD / 01", image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1100&q=85", text: "Warm grain. Honest texture. A surface that gains character with time." },
  { name: "Stone", type: "MINERAL / 02", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=85", text: "Quiet movement and natural variation in every surface." },
  { name: "Dark walnut", type: "WOOD / 03", image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1100&q=85", text: "Deep tones and rich grain for a more intimate atmosphere." },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{diagonal ? <path d="M5 19 19 5M8 5h11v11" /> : <path d="M4 12h16m-6-6 6 6-6 6" />}</svg>;
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = element.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { node.classList.add("decor-visible"); return; }
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { node.classList.add("decor-visible"); observer.unobserve(node); } }, { threshold: 0.1, rootMargin: "0px 0px -35px 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={element} className={`decor-reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

/** One source photo contains matched day/night frames, left and right. */
function PullChainImage({ image, nightImage, name, onOpen, className = "" }: { image: string; nightImage?: string; name: string; onOpen: () => void; className?: string }) {
  const [night, setNight] = useState(false);
  const [pulling, setPulling] = useState(false);
  const [nightReady, setNightReady] = useState(false);
  useEffect(() => {
    if (!nightImage) { setNightReady(false); return; }
    let cancelled = false;
    const preloaded = new Image();
    preloaded.onload = () => { if (!cancelled) setNightReady(true); };
    preloaded.onerror = () => { if (!cancelled) setNightReady(false); };
    preloaded.src = nightImage;
    return () => { cancelled = true; };
  }, [nightImage]);
  const pointerStart = useRef<number | null>(null);
  const didDrag = useRef(false);
  const toggle = () => setNight(value => !value);
  const onPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStart.current = event.clientY;
    didDrag.current = false;
    setPulling(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (pointerStart.current !== null && event.clientY - pointerStart.current > 22) {
      didDrag.current = true;
      toggle();
    }
    pointerStart.current = null;
    setPulling(false);
  };
  return <div className={`decor-image-wrap group relative overflow-hidden bg-[#c7b8a5] ${className}`}>
    <button type="button" onClick={onOpen} className="absolute inset-0 z-10 w-full cursor-pointer" aria-label={`View ${name} details`}>
      <span className="sr-only">View {name} details</span>
    </button>
    <img src={image} alt={`${name} in an editorial dining interior`} loading="lazy" decoding="async" className="decor-photo absolute inset-0 h-full w-full object-cover" />
    <div className={`decor-evening-photo pointer-events-none absolute inset-0 ${night ? "decor-evening-on" : ""}`} aria-hidden="true">
      {nightImage && nightReady ? (
        <img src={nightImage} alt="" className="decor-night-real absolute inset-0 h-full w-full object-cover" decoding="async" />
      ) : (
        <>
          <img src={image} alt="" className="decor-night-preview absolute inset-0 h-full w-full object-cover" decoding="async" />
          <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(6,13,29,.52),rgba(18,20,34,.22)_50%,rgba(8,13,25,.62))]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_48%_12%,rgba(255,194,110,.30),transparent_60%)] mix-blend-screen" />
        </>
      )}
    </div>
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />
    <span className="pointer-events-none absolute bottom-5 left-5 z-20 bg-[#171511]/60 px-3 py-2 text-[10px] uppercase tracking-[.22em] text-white backdrop-blur-sm">{night ? (nightReady ? "Nighttime" : "Evening preview") : "Daylight"}</span>
    <button
      type="button"
      aria-label={`${night ? "Turn on daylight" : "Turn on night lighting"} for ${name}`}
      aria-pressed={night}
      title="Click or pull down to change the lighting"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => { pointerStart.current = null; setPulling(false); }}
      onClick={() => { if (didDrag.current) { didDrag.current = false; return; } toggle(); }}
      className={`decor-pull-chain absolute right-5 top-0 z-30 flex w-14 touch-none flex-col items-center text-white drop-shadow-[0_2px_4px_rgba(0,0,0,.6)] sm:right-8 ${pulling ? "decor-pull-active" : ""}`}
    >
      <span className="decor-chain-line block h-20 w-[2px] bg-gradient-to-b from-[#c6a46b] to-[#f7dfac] sm:h-28" />
      <span className="block h-5 w-3 rounded-full border border-[#f9e4b9] bg-[#b88e53] shadow-[0_2px_8px_rgba(0,0,0,.4)]" />
      <span className="mt-2 whitespace-nowrap bg-black/55 px-2 py-1 text-[9px] uppercase tracking-[.18em] backdrop-blur-sm">Pull to {night ? "day" : "night"}</span>
    </button>
    <span className="pointer-events-none absolute bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#f7f1e8] text-[#241e18] opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:-translate-y-1"><Arrow diagonal /></span>
  </div>;
}

export default function Decor() {
  const [activeMaterial, setActiveMaterial] = useState(0);
  const heroTrack = useRef<HTMLElement>(null);
  const materialsTrack = useRef<HTMLElement>(null);
  const finaleTrack = useRef<HTMLElement>(null);
  const [activeProduct, setActiveProduct] = useState<number | null>(null);
  const [filter, setFilter] = useState("All pieces");
  const featured = PRODUCTS.filter(p => filter === "All pieces" || (filter === "Wood" ? /oak|walnut/i.test(p.material) : /stone/i.test(p.material)));
  useEffect(() => { document.body.style.overflow = activeProduct === null ? "" : "hidden"; return () => { document.body.style.overflow = ""; }; }, [activeProduct]);
  // Single passive scroll listener. CSS variables are updated on the elements directly,
  // avoiding React re-renders and keeping scrolling responsive on slower devices.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const update = () => {
      frame = 0;
      const height = window.innerHeight || 1;
      if (heroTrack.current) {
        const r = heroTrack.current.getBoundingClientRect();
        const progress = clamp(-r.top / Math.max(1, r.height - height));
        heroTrack.current.style.setProperty("--hero-progress", progress.toFixed(4));
      }
      if (materialsTrack.current) {
        const r = materialsTrack.current.getBoundingClientRect();
        const progress = clamp((height - r.top) / Math.max(1, r.height + height));
        materialsTrack.current.style.setProperty("--material-progress", progress.toFixed(4));
      }
      if (finaleTrack.current) {
        const r = finaleTrack.current.getBoundingClientRect();
        const progress = clamp((height - r.top) / Math.max(1, r.height + height));
        finaleTrack.current.style.setProperty("--finale-progress", progress.toFixed(4));
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); if (frame) cancelAnimationFrame(frame); };
  }, []);


  return <main className="decor-page bg-canvas text-ink min-h-screen overflow-x-clip">
    <style>{`
      .decor-page, .decor-page :where(section,article,header,footer,aside,button,a,h1,h2,h3,p,span){transition-property:background-color,color,border-color,box-shadow;transition-duration:950ms;transition-timing-function:cubic-bezier(.22,1,.36,1)}
      .decor-page{--decor-line:color-mix(in srgb,currentColor 20%,transparent);font-family:'DM Sans',sans-serif}
      .decor-serif{font-family:'Bodoni Moda',Georgia,serif;font-weight:400}
      .decor-reveal{opacity:0;transform:translate3d(0,55px,0);filter:blur(7px);transition:opacity 950ms cubic-bezier(.2,.7,.2,1),transform 1100ms cubic-bezier(.2,.7,.2,1),filter 950ms ease}
      .decor-reveal.decor-visible{opacity:1;transform:translate3d(0,0,0);filter:blur(0)}
      .decor-image{transition:transform 1.5s cubic-bezier(.2,.7,.2,1),filter 1s ease}
      .decor-image-wrap:hover .decor-image{transform:scale(1.055)}
      .decor-rule{border-color:var(--decor-line)}
      .decor-hero-night{opacity:0;transition:opacity 1450ms cubic-bezier(.22,1,.36,1),transform 2.4s cubic-bezier(.2,.7,.2,1)}
      :is(.dark,[data-theme="dark"]) .decor-hero-night{opacity:1}
      .decor-hero-night-fallback{filter:brightness(.49) saturate(.7) contrast(1.12) sepia(.16)}
      .decor-hero-image{transform:scale(1.08);transition:transform 2.4s cubic-bezier(.2,.7,.2,1)}
      .decor-hero-ready .decor-hero-image{transform:scale(1)}
      .decor-hero-title{opacity:0;transform:translateY(28px);transition:opacity 1.1s ease .3s,transform 1.1s ease .3s}
      .decor-hero-ready .decor-hero-title{opacity:1;transform:translateY(0)}
      .decor-material-image{transition:transform 1.1s ease,filter .8s ease}
      .decor-material-image:hover{transform:scale(1.06)}
      .decor-btn{border:1px solid var(--decor-line);transition:background .3s,color .3s,border-color .3s}
      .decor-btn:hover{background:var(--color-ink);color:var(--color-paper)}
      .decor-photo,.decor-evening-photo img{transition:transform 1.25s cubic-bezier(.2,.7,.2,1)}
      .decor-image-wrap:hover .decor-photo,.decor-image-wrap:hover .decor-evening-photo img{transform:scale(1.025)}
      /* Crossfade the two registered images; avoid display:none and abrupt filter jumps. */
      .decor-evening-photo{opacity:0;will-change:opacity;transition:opacity 1700ms cubic-bezier(.22,1,.36,1)}
      .decor-night-preview{filter:brightness(.68) contrast(1.07) saturate(.78) sepia(.1)}
      .decor-night-real{filter:none}
      .decor-evening-on{opacity:1}
      .decor-pull-chain{transition:transform 250ms cubic-bezier(.2,.8,.3,1)}
      .decor-pull-chain:hover{transform:translateY(8px)}
      .decor-pull-chain.decor-pull-active{transform:translateY(22px)}
      .decor-chain-line{box-shadow:1px 0 1px rgba(0,0,0,.4)}

      /* A spatial scroll narrative: movement is driven by scroll progress, not time. */
      .decor-hero-track{--hero-progress:0;position:relative;height:135svh}
      .decor-hero-stage{position:sticky;top:0;height:100svh;min-height:600px;overflow:hidden;isolation:isolate}
      .decor-hero-grid{background-image:linear-gradient(to right,currentColor 1px,transparent 1px),linear-gradient(to bottom,currentColor 1px,transparent 1px);background-size:12.5% 12.5%;opacity:.045;mask-image:linear-gradient(to bottom,transparent 3%,black 35%,transparent 95%)}
      .decor-hero-stage .decor-hero-title{transform:translate3d(0,calc(var(--hero-progress)*-75px),0);opacity:calc(1 - var(--hero-progress)*1.2)}
      .decor-hero-stage .decor-hero-chrome{opacity:calc(1 - var(--hero-progress)*1.5)}
      .decor-hero-object{transform:translate3d(-50%,calc(-50% + var(--hero-progress)*-120px),0) rotate(calc(var(--hero-progress)*-8deg)) scale(calc(1 + var(--hero-progress)*.45));opacity:calc(.7 - var(--hero-progress)*.5)}
      .decor-hero-orbit{transform:translate3d(-50%,-50%,0) rotate(calc(var(--hero-progress)*28deg)) scale(calc(1 + var(--hero-progress)*.45));opacity:calc(1 - var(--hero-progress)*.9)}
      .decor-hero-orbit-inner{transform:translate3d(-50%,-50%,0) rotate(calc(var(--hero-progress)*-28deg)) scale(calc(1 + var(--hero-progress)*.7))}
      /* Secondary architectural annotations: no changes to the original round table. */
      .decor-hero-detail{position:absolute;z-index:2;pointer-events:none;color:inherit;opacity:calc(.68 - var(--hero-progress)*.62);transform:translateY(calc(var(--hero-progress)*-34px));transition:color 950ms cubic-bezier(.22,1,.36,1)}
      .decor-hero-detail-right{right:clamp(30px,8vw,145px);top:25%;width:clamp(140px,17vw,260px)}
      .decor-hero-detail-rule{width:1px;height:clamp(72px,10vh,120px);background:currentColor;opacity:.27;position:relative}
      .decor-hero-detail-rule:before,.decor-hero-detail-rule:after{content:'';position:absolute;left:-5px;width:11px;height:1px;background:currentColor}
      .decor-hero-detail-rule:before{top:0}.decor-hero-detail-rule:after{bottom:0}
      .decor-hero-detail-bottom{left:clamp(28px,9vw,150px);bottom:17%;display:flex;align-items:center;gap:18px}
      .decor-hero-detail-swatch{width:54px;height:54px;border-radius:50%;background:repeating-linear-gradient(112deg,#b58e6b 0px,#c5a582 4px,#aa8060 9px,#b58e6b 13px);border:5px solid var(--color-canvas);box-shadow:0 0 0 1px color-mix(in srgb,currentColor 25%,transparent)}
      @media(max-width:767px){.decor-hero-detail-right{right:5%;top:22%;width:115px}.decor-hero-detail-right .decor-detail-description{display:none}.decor-hero-detail-bottom{left:6%;bottom:17%;gap:9px}.decor-hero-detail-swatch{width:35px;height:35px}.decor-hero-detail-bottom p{font-size:8px}}
      .decor-hero-word{position:relative;text-shadow:0 2px 40px color-mix(in srgb,var(--color-canvas) 50%,transparent)}
      .decor-product-entry{position:relative;transform:translate3d(0,0,0)}
      .decor-product-entry:nth-child(4n + 2){margin-top:3.5rem}
      .decor-product-entry:nth-child(4n + 3){margin-top:1rem}
      .decor-product-entry .decor-image-wrap{clip-path:inset(0 0 0 0)}
      .decor-product-entry .decor-image-wrap::after{content:'';position:absolute;inset:0;background:#c7b8a5;z-index:24;pointer-events:none;transform:translate3d(0,0,0);transition:transform 1.3s cubic-bezier(.76,0,.24,1)}
      .decor-product-entry.decor-visible .decor-image-wrap::after{transform:translate3d(0,-101%,0)}
      .decor-material-stage{--material-progress:0}
      .decor-material-frame{position:relative;overflow:hidden}
      .decor-material-frame img{transform:translate3d(0,calc((var(--material-progress) - .5)*-65px),0) scale(1.13);transition:filter .8s ease}
      .decor-material-frame::after{content:'STUDY OF FORM';position:absolute;right:1.4rem;top:1.4rem;color:white;font-size:10px;letter-spacing:.3em;text-shadow:0 2px 12px #0008;pointer-events:none}
      .decor-finale{--finale-progress:0}
      .decor-finale-photo{transform:translate3d(0,calc((var(--finale-progress) - .5)*-100px),0) scale(1.15);will-change:transform}
      .decor-finale-copy{transform:translate3d(0,calc((.5 - var(--finale-progress))*35px),0)}
      @media(min-width:1024px){.decor-material-sticky{position:sticky;top:12vh;align-self:start}.decor-material-stage{min-height:105vh}}
      @media(max-width:767px){.decor-hero-track{height:115svh}.decor-hero-stage{min-height:0}.decor-product-entry:nth-child(n){margin-top:0}.decor-material-frame img{transform:scale(1.04)}}
      @media(prefers-reduced-motion:reduce){.decor-hero-track{height:auto}.decor-hero-stage{position:relative;height:92svh}.decor-hero-object,.decor-hero-orbit,.decor-hero-stage .decor-hero-title,.decor-hero-stage .decor-hero-chrome,.decor-material-frame img,.decor-finale-photo,.decor-finale-copy{transform:none!important;opacity:1!important}.decor-product-entry .decor-image-wrap::after{display:none}.decor-hero-next{display:none}}
      @media(prefers-reduced-motion:reduce){.decor-reveal,.decor-image,.decor-room-image,.decor-hero-image,.decor-hero-night,.decor-hero-title,.decor-material-image,.decor-evening-photo,.decor-photo,.decor-pull-chain{transition:none!important;transform:none!important;filter:none!important}.decor-reveal,.decor-hero-title{opacity:1!important}}
    `}</style>

    {/* An architectural, image-free opening. The collection follows immediately. */}
    <section ref={heroTrack} className="decor-hero-track" aria-label="Décor introduction">
      <div className="decor-hero-stage relative isolate overflow-hidden bg-canvas text-ink">
        <div className="decor-hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="decor-hero-orbit pointer-events-none absolute left-1/2 top-[45%] h-[min(65vw,700px)] w-[min(65vw,700px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-current/15" aria-hidden="true" />
        <div className="decor-hero-orbit decor-hero-orbit-inner pointer-events-none absolute left-1/2 top-[45%] h-[min(42vw,440px)] w-[min(42vw,440px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-current/20" aria-hidden="true" />
        <div className="decor-hero-object pointer-events-none absolute left-1/2 top-[46%] h-[min(27vw,280px)] w-[min(52vw,520px)] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
          <div className="absolute left-[10%] top-[12%] h-[16%] w-[80%] rounded-[50%] bg-[#b78f6b] shadow-[0_18px_32px_rgba(0,0,0,.18),inset_0_6px_14px_rgba(255,255,255,.35)]" />
          <div className="absolute left-[18%] top-[23%] h-[5%] w-[64%] rounded-[50%] bg-[#6c4937] opacity-60" />
          <div className="absolute left-[27%] top-[26%] h-[66%] w-[6%] origin-top -rotate-[7deg] bg-[#8c654a]" />
          <div className="absolute right-[27%] top-[26%] h-[66%] w-[6%] origin-top rotate-[7deg] bg-[#8c654a]" />
          <div className="absolute bottom-[4%] left-[17%] h-[8%] w-[66%] rounded-[50%] bg-black/10 blur-xl" />
        </div>
        {/* Editorial details live in the negative space; original table JSX and CSS are untouched. */}
        <div className="decor-hero-detail decor-hero-detail-right" aria-hidden="true">
          <div className="flex items-start gap-4">
            <div className="decor-hero-detail-rule shrink-0" />
            <div>
              <p className="text-[9px] uppercase tracking-[.28em] opacity-65">OBJECT STUDY / 01</p>
              <p className="decor-serif mt-4 text-[clamp(1.15rem,2vw,2.1rem)] leading-[1.12]">The art of<br/><em>gathering.</em></p>
              <p className="decor-detail-description mt-5 text-[9px] uppercase leading-6 tracking-[.2em] opacity-55">PROPORTION<br/>PRESENCE<br/>PURPOSE</p>
            </div>
          </div>
        </div>
        <div className="decor-hero-detail decor-hero-detail-bottom" aria-hidden="true">
          <div className="decor-hero-detail-swatch" />
          <div><p className="text-[9px] uppercase tracking-[.23em] opacity-65">MATERIAL / 01</p><p className="mt-1 text-[10px] uppercase tracking-[.13em] opacity-80">Warm oak · natural grain</p></div>
        </div>
        <div className="relative mx-auto flex h-full max-w-[1600px] flex-col justify-between px-6 pb-9 pt-8 sm:px-10 lg:px-16">
          <div className="decor-hero-chrome flex items-center justify-between gap-4 text-[10px] uppercase tracking-[.3em] sm:text-xs"><a href="/" className="hover:opacity-70">← TARTIQUE</a><span>COLLECTION / 02</span><span className="hidden sm:block">OBJECTS FOR LIVING</span></div>
          <div className="decor-hero-title relative z-10 flex flex-col items-center text-center">
            <p className="mb-5 text-[10px] uppercase tracking-[.45em] sm:text-xs">A study in space and form</p>
            <h1 className="decor-serif decor-hero-word text-[clamp(6rem,20vw,20rem)] leading-[.85] tracking-[-.09em]">Décor<span className="text-[#b78f6b]">.</span></h1>
            <p className="mt-7 max-w-sm text-sm leading-7 text-muted sm:text-base">Not just furniture. The shape of the moments we live in.</p>
          </div>
          <div className="decor-hero-chrome flex items-end justify-between gap-6 text-[10px] uppercase tracking-[.25em]"><span>DINING / FURNITURE / FORM</span><a href="#collection" className="flex items-center gap-3 border-b decor-rule pb-2">EXPLORE THE COLLECTION <Arrow diagonal /></a></div>
        </div>
      </div>
    </section>

    {/* Products directly after hero */}
    <section id="collection" className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <Reveal><div className="mb-12 flex flex-col justify-between gap-7 border-b decor-rule pb-8 md:flex-row md:items-end"><div><p className="mb-4 text-[11px] uppercase tracking-[.32em] text-muted">01 / The collection</p><h2 className="decor-serif text-[clamp(3.5rem,7vw,7rem)] leading-none tracking-[-.05em]">Dining tables</h2></div><div className="flex flex-wrap items-center gap-2" aria-label="Filter dining tables">{["All pieces","Wood","Stone"].map(f => <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 text-xs uppercase tracking-[.14em] transition-colors ${filter === f ? "bg-ink text-paper" : "border decor-rule hover:bg-ink/10"}`} aria-pressed={filter===f}>{f}</button>)}</div></div></Reveal>
      <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-16 lg:gap-y-24">
        {featured.map((product, i) => <Reveal key={product.id} delay={(i % 2) * 120} className={`decor-product-entry ${i % 2 ? "md:pt-20" : ""}`}>
          <PullChainImage image={product.image.replace("w=1500", "w=2200")} nightImage={product.nightImage} name={product.name} onOpen={() => setActiveProduct(PRODUCTS.findIndex(p => p.id === product.id))} className={i % 3 === 0 ? "aspect-[4/5]" : "aspect-[5/5.3]"} />
          <button type="button" onClick={() => setActiveProduct(PRODUCTS.findIndex(p => p.id === product.id))} className="mt-5 flex w-full items-start justify-between gap-4 border-b decor-rule pb-5 text-left">
            <div><p className="mb-2 text-[10px] uppercase tracking-[.25em] text-muted">{product.id} / {product.category}</p><h3 className="decor-serif text-3xl sm:text-4xl">{product.name}</h3><p className="mt-2 text-sm text-muted">{product.material} · {product.dimensions}</p></div><span className="pt-1 text-[10px] tracking-[.2em]">VIEW ↗</span>
          </button>
        </Reveal>)}
      </div>
      {featured.length===0 && <p className="py-20 text-muted">No pieces in this selection.</p>}
      <p className="mt-12 text-xs text-muted">These are high-resolution editorial placeholder photographs, not TARTIQUE product photography. The night setting is currently a smooth lighting preview, not a real nighttime photograph. Add matched high-resolution night photos using each product’s nightImage field to activate real day/night crossfades.</p>
    </section>

    {/* Tactile material library */}
    <section ref={materialsTrack} className="decor-material-stage mx-auto max-w-[1600px] px-6 py-24 sm:px-10 sm:py-32 lg:px-16" id="materials"><Reveal><p className="mb-5 text-[11px] uppercase tracking-[.32em] text-muted">02 / Material studies</p><div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"><h2 className="decor-serif text-[clamp(3.5rem,8vw,8rem)] leading-[.95] tracking-[-.05em]">Made to <em>feel.</em></h2><p className="max-w-xs text-sm leading-7 text-muted">Texture is part of the experience. Explore the tones and surfaces that inspire the collection.</p></div></Reveal><div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]"><Reveal className="decor-material-sticky"><div className="decor-material-frame relative aspect-[4/4.3] overflow-hidden bg-[#c8b8a3] sm:aspect-[5/4]"><img key={activeMaterial} src={MATERIALS[activeMaterial].image} alt={`${MATERIALS[activeMaterial].name} material study`} className="decor-material-image h-full w-full object-cover" loading="lazy"/><div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent px-7 pb-7 pt-24 text-white"><span className="text-[10px] uppercase tracking-[.3em]">MATERIAL / {String(activeMaterial+1).padStart(2,"0")}</span></div></div></Reveal><Reveal delay={140} className="flex flex-col justify-between border-t decor-rule lg:border-t-0"><div>{MATERIALS.map((m,i)=><button key={m.name} onClick={()=>setActiveMaterial(i)} className={`group flex w-full items-center justify-between border-b decor-rule py-6 text-left transition-opacity ${i===activeMaterial ? "opacity-100" : "opacity-50 hover:opacity-100"}`} aria-pressed={i===activeMaterial}><div><p className="mb-2 text-[10px] uppercase tracking-[.2em]">{m.type}</p><h3 className="decor-serif text-3xl sm:text-4xl">{m.name}</h3></div><Arrow diagonal/></button>)}</div><div className="mt-10 max-w-sm"><p className="mb-3 text-[10px] uppercase tracking-[.25em] text-muted">The material story</p><p className="decor-serif text-2xl leading-snug sm:text-3xl" aria-live="polite">{MATERIALS[activeMaterial].text}</p></div></Reveal></div><p className="mt-4 text-xs text-muted">Material photography is illustrative; final finishes will be verified against actual products.</p></section>

    {/* Cinematic final spotlight */}
    <section ref={finaleTrack} className="decor-finale relative min-h-[75svh] overflow-hidden bg-[#1d1a17] text-[#f5eee5]"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85" alt="Atmospheric contemporary dining interior" loading="lazy" className="decor-finale-photo absolute inset-0 h-full w-full object-cover opacity-65"/><div className="absolute inset-0 bg-gradient-to-r from-[#1d1a17]/90 via-[#1d1a17]/45 to-transparent"/><div className="relative mx-auto flex min-h-[75svh] max-w-[1600px] flex-col justify-between px-6 py-12 sm:px-10 lg:px-16"><p className="text-[11px] uppercase tracking-[.3em]">03 / The gathering place</p><Reveal className="decor-finale-copy max-w-3xl"><h2 className="decor-serif text-[clamp(4rem,9vw,9rem)] leading-[.92] tracking-[-.05em]">Designed for<br/><em>living.</em></h2><p className="mt-8 max-w-md text-base leading-8 text-[#e3d8cb]">The best pieces don't simply fill a space. They become part of the stories lived within it.</p><a href="#collection" className="mt-10 inline-flex items-center gap-4 border-b border-[#e3d8cb] pb-3 text-xs uppercase tracking-[.2em]">Return to the collection <Arrow diagonal/></a></Reveal><div className="flex items-center justify-between text-[10px] uppercase tracking-[.25em]"><span>TARTIQUE / DÉCOR</span><a href="/art" className="inline-flex items-center gap-2 hover:opacity-70">Discover art <Arrow/></a></div></div></section>

    {/* Lightweight product inspection */}
    {activeProduct !== null && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#151310]/90 p-3 sm:p-8" role="dialog" aria-modal="true" aria-label={`${PRODUCTS[activeProduct].name} details`} onMouseDown={e=>{if(e.target===e.currentTarget)setActiveProduct(null)}}><div className="relative grid max-h-[95svh] w-full max-w-[1120px] overflow-y-auto bg-[#f5f0e7] text-[#27221d] md:grid-cols-2"><button onClick={()=>setActiveProduct(null)} className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center bg-[#f5f0e7] text-2xl" aria-label="Close product details">×</button><div className="min-h-[320px] md:min-h-[650px]"><img src={PRODUCTS[activeProduct].image} alt={PRODUCTS[activeProduct].name} className="h-full w-full object-cover"/></div><div className="flex flex-col justify-center px-7 py-14 sm:px-12"><p className="mb-6 text-[11px] uppercase tracking-[.3em]">TARTIQUE / PIECE {PRODUCTS[activeProduct].id}</p><h3 className="decor-serif text-6xl leading-none">{PRODUCTS[activeProduct].name}</h3><p className="mt-7 text-lg leading-8 text-[#71675e]">{PRODUCTS[activeProduct].description}</p><div className="mt-12 border-t border-[#bdb4a9]"><div className="flex justify-between border-b border-[#bdb4a9] py-5 text-sm"><span>Material</span><span>{PRODUCTS[activeProduct].material}</span></div><div className="flex justify-between border-b border-[#bdb4a9] py-5 text-sm"><span>Dimensions</span><span>{PRODUCTS[activeProduct].dimensions}</span></div></div><p className="mt-10 text-xs leading-6 text-[#71675e]">Preview only — final product photography, specifications and purchasing will be connected when the real catalogue is available.</p><button onClick={()=>setActiveProduct(null)} className="mt-8 inline-flex items-center justify-between border-b border-[#27221d] pb-3 text-xs uppercase tracking-[.2em]">Back to collection <Arrow/></button></div></div></div>}
  </main>;
}
