import { Link } from "react-router";

export function meta() {
  return [
    { title: "TARTIQUE — Art & Objects" },
    {
      name: "description",
      content:
        "A curated collection of contemporary art, furniture and objects for living.",
    },
    { name: "theme-color", content: "#e9e4da" },
  ];
}

const BRAND = "TARTIQUE";

const IMAGES = {
  art: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5",
  decor: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
};

function imageUrl(source: string, width: number) {
  return `${source}?auto=format&fit=crop&w=${width}&q=82`;
}

// --------------------------------------------------
// Icons
// --------------------------------------------------

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 19 19 5M5 5h14v14"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// --------------------------------------------------
// Header
// --------------------------------------------------

function HomeNavigation() {
  return (
    <header
      className="
        mx-auto grid h-full min-h-0
        w-full max-w-[2000px]
        grid-cols-[minmax(0,1fr)_104px]
        grid-rows-[1fr_auto]
        items-center pb-1
        md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]
        md:grid-rows-1 md:pb-0
      "
    >
      <Link
        to="/"
        aria-label="Tartique homepage"
        className="
          col-start-1 row-start-1
          w-fit self-end
          font-display
          text-[clamp(26px,4dvh,32px)]
          font-medium leading-none
          tracking-[-0.065em]
          md:col-start-2
          md:self-center
          md:text-center
          md:text-[clamp(26px,4.7dvh,36px)]
        "
      >
        Tartique
        <span className="text-accent">.</span>

        <span
          className="
            mt-2 hidden
            font-body text-[8px]
            font-medium uppercase
            leading-none tracking-[0.28em]
            text-muted
            md:block
            [@media(max-height:650px)]:hidden
          "
        >
          Art & Objects
        </span>
      </Link>

      <nav
        aria-label="Main navigation"
        className="
          col-start-1 row-start-2
          flex min-w-0 items-center gap-5
          text-[10px] font-medium
          uppercase tracking-[0.14em]
          md:row-start-1 md:gap-7
        "
      >
        <Link
          to="/about"
          className="
            flex min-h-7 items-center
            transition-colors
            hover:text-accent
            focus-visible:text-accent
          "
        >
          About
        </Link>

        <Link
          to="/cart"
          className="
            flex min-h-7 items-center gap-2
            transition-colors
            hover:text-accent
            focus-visible:text-accent
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="hidden size-4 md:block"
          >
            <path
              d="M6 8h12l1 12H5L6 8ZM9 9V6a3 3 0 0 1 6 0v3"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>

          Bag
        </Link>
      </nav>

      {/* Space for the existing root-level theme control. */}
      <div
        aria-hidden="true"
        className="
          col-start-2 row-start-1 row-span-2
          h-10 w-[104px] justify-self-end
          md:col-start-3 md:row-span-1
          md:w-[140px]
        "
      />
    </header>
  );
}

// --------------------------------------------------
// Cover and thin outer paper edges
// --------------------------------------------------

function BookCover() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0 -z-10
      "
    >
      <div
        className="
          absolute -inset-x-1
          -top-px bottom-[5px]
          rounded-[2px]
          bg-[#bfb4a3]
          shadow-[0_18px_40px_-20px_rgba(41,37,31,0.30)]
          sm:-inset-x-[5px]
          lg:-inset-x-[7px]
        "
      />

      <div
        className="
          absolute -left-[3px]
          top-0 bottom-[12px]
          w-[3px]
          bg-[repeating-linear-gradient(90deg,#e8e1d5_0px,#e8e1d5_1px,#c5bbab_1px,#c5bbab_2px)]
          sm:-left-1 sm:w-1
          lg:-left-[6px] lg:w-[6px]
        "
      />

      <div
        className="
          absolute -right-[3px]
          top-0 bottom-[12px]
          w-[3px]
          bg-[repeating-linear-gradient(90deg,#e8e1d5_0px,#e8e1d5_1px,#c5bbab_1px,#c5bbab_2px)]
          sm:-right-1 sm:w-1
          lg:-right-[6px] lg:w-[6px]
        "
      />
    </div>
  );
}

// --------------------------------------------------
// Subtle curved top edges
// --------------------------------------------------

function BookTopEdges() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 24"
      preserveAspectRatio="none"
      className="
        pointer-events-none
        absolute inset-x-0
        -top-[7px] z-20
        block h-2 w-full
        sm:-top-[11px] sm:h-3
        lg:-top-[15px] lg:h-4
      "
    >
      <path
        d="
          M0 18
          C220 5 500 5 750 23
          H850
          C1100 5 1380 5 1600 18
          V24 H0 Z
        "
        fill="#d4cbbd"
      />

      <path
        d="
          M0 14
          C220 1 500 2 750 22
          H850
          C1100 2 1380 1 1600 14
          V24 H0 Z
        "
        fill="#e9e2d6"
        stroke="#c8c0b3"
        strokeWidth="0.4"
        vectorEffect="non-scaling-stroke"
      />

      <path
        d="
          M0 10
          C220 -3 500 -2 750 21
          H850
          C1100 -2 1380 -3 1600 10
          V24 H0 Z
        "
        fill="var(--color-paper, #f7f3eb)"
        stroke="#d8d0c3"
        strokeWidth="0.4"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

// --------------------------------------------------
// Bottom paper layers
// --------------------------------------------------

function PaperLayers() {
  const layers = [
    { offset: 15, fill: "#d5cec2" },
    { offset: 12, fill: "#e5dfd5" },
    { offset: 9, fill: "#ece6dc" },
    { offset: 6, fill: "#f0ebe2" },
    { offset: 3, fill: "#f5f1e9" },
    { offset: 0, fill: "var(--color-paper, #f7f3eb)" },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 42"
      preserveAspectRatio="none"
      className="
        pointer-events-none
        block h-full w-full
      "
    >
      <path
        d="
          M0 0 H1600 V30
          C1320 38 1050 36 800 29
          C550 36 280 38 0 30
          Z
        "
        fill="#c9c0b3"
      />

      {layers.map(({ offset, fill }) => (
        <path
          key={offset}
          d={`
            M0 0 H1600 V${9 + offset}

            C1400 ${18 + offset}
             1100 ${19 + offset}
             800 ${5 + offset}

            C500 ${19 + offset}
             200 ${18 + offset}
             0 ${9 + offset}

            Z
          `}
          fill={fill}
          stroke="#b8ad9e"
          strokeOpacity="0.35"
          strokeWidth="0.6"
          vectorEffect="non-scaling-stroke"
        />
      ))}

      <path
        d="M800 0V20"
        stroke="#40372f"
        strokeOpacity="0.07"
      />
    </svg>
  );
}

// --------------------------------------------------
// Central TARTIQUE binding
// --------------------------------------------------

function CatalogueSpine() {
  return (
    <div
      className="
        relative flex min-h-0
        w-9 shrink-0
        flex-col items-center
        border-x border-ink/[0.06]
        bg-[#eee9df]
        py-[clamp(10px,3.5dvh,36px)]
        sm:w-[60px]
        lg:w-[92px]
        xl:w-[108px]
      "
    >
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[linear-gradient(90deg,rgba(41,37,31,0.05),transparent_28%,rgba(255,255,255,0.18)_50%,transparent_72%,rgba(41,37,31,0.05))]
        "
      />

      <span
        aria-hidden="true"
        className="
          relative
          h-[clamp(8px,3dvh,30px)]
          w-px shrink-0
          bg-accent/70
        "
      />

      <h1
        aria-label="Tartique"
        className="
          relative flex min-h-0
          flex-1 flex-col
          items-center justify-evenly
          py-2 font-display
          text-[clamp(14px,min(3.5vw,5.3dvh),60px)]
          font-medium leading-none
          tracking-[-0.04em]
        "
      >
        {BRAND.split("").map((letter, index) => (
          <span key={index} aria-hidden="true">
            {letter}
          </span>
        ))}
      </h1>

      <span
        aria-hidden="true"
        className="
          relative
          h-[clamp(8px,3dvh,30px)]
          w-px shrink-0
          bg-accent/70
        "
      />
    </div>
  );
}

// --------------------------------------------------
// Collection labels
// --------------------------------------------------

function CollectionLabel({
  number,
  children,
}: {
  number: string;
  children: string;
}) {
  return (
    <div
      className="
        flex min-w-0 items-center
        justify-between gap-2
      "
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          className="
            font-display text-sm
            italic leading-none
            text-accent sm:text-lg
          "
        >
          {number}
        </span>

        <span
          aria-hidden="true"
          className="
            hidden h-px w-6
            bg-accent/40 lg:block
          "
        />

        <span
          className="
            hidden text-[9px]
            font-medium uppercase
            tracking-[0.16em]
            text-muted md:block
          "
        >
          {children}
        </span>
      </div>

      <Arrow
        className="
          size-[clamp(16px,3.5dvh,26px)]
          shrink-0 text-accent
          transition-transform duration-300
          group-hover:translate-x-0.5
          group-hover:-translate-y-0.5
          motion-reduce:transform-none
        "
      />
    </div>
  );
}

// --------------------------------------------------
// Responsive collection photography
// --------------------------------------------------

function CollectionImage({
  kind,
}: {
  kind: "art" | "decor";
}) {
  return (
    <figure
      className="
        relative m-0
        min-h-0 min-w-0
        overflow-hidden
        bg-[#ddd4c7]
      "
    >
      <img
        src={imageUrl(IMAGES[kind], 1200)}
        srcSet={[480, 800, 1200, 1600]
          .map(
            (width) =>
              `${imageUrl(IMAGES[kind], width)} ${width}w`,
          )
          .join(", ")}
        sizes="
          (min-width: 2080px) 890px,
          (min-width: 1024px) 42vw,
          44vw
        "
        alt={
          kind === "art"
            ? "Floral still life painting"
            : "Furniture and objects in a warm, sunlit interior"
        }
        loading="eager"
        fetchPriority={kind === "art" ? "high" : "auto"}
        decoding="async"
        className="
          absolute inset-0
          h-full w-full
          object-cover object-center
          transition-transform
          duration-700 ease-editorial
          group-hover:scale-[1.025]
          motion-reduce:transform-none
        "
      />

      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          ring-1 ring-inset
          ring-ink/[0.06]
        "
      />
    </figure>
  );
}

// --------------------------------------------------
// Collection footer
// --------------------------------------------------

function CollectionFooter({
  kind,
  caption,
}: {
  kind: "art" | "decor";
  caption: string;
}) {
  return (
    <div
      className="
        flex min-w-0 items-center
        justify-between gap-2
        border-t border-ink/10
        pt-[var(--page-gap)]
      "
    >
      <span
        className="
          shrink-0 text-[9px]
          font-medium uppercase
          tracking-[0.10em]
          text-accent
          underline-offset-4
          group-hover:underline
          sm:text-[10px]
          sm:tracking-[0.16em]
        "
      >
        Discover {kind === "art" ? "art" : "décor"}
      </span>

      <span
        className="
          hidden font-display
          text-[clamp(12px,1.7dvh,16px)]
          italic text-muted
          xl:block
          [@media(max-height:650px)]:hidden
        "
      >
        {caption}
      </span>
    </div>
  );
}

// --------------------------------------------------
// Left page — Art
// --------------------------------------------------

function ArtPage() {
  return (
    <Link
      to="/art"
      aria-label="Discover the art collection"
      className="
        group relative grid
        min-h-0 min-w-0 flex-1
        grid-rows-[auto_auto_minmax(0,1fr)_auto]
        gap-[var(--page-gap)]
        bg-paper
        px-[var(--page-x)]
        py-[var(--page-y)]
        focus-visible:z-30
        focus-visible:outline-2
        focus-visible:outline-accent
        focus-visible:-outline-offset-4
      "
    >
      <CollectionLabel number="01">
        The collected works
      </CollectionLabel>

      <div
        className="
          flex min-w-0 items-end
          justify-between gap-3
        "
      >
        <h2
          className="
            font-display
            text-[clamp(40px,min(10vw,16dvh),176px)]
            font-medium leading-[0.95]
            tracking-[-0.075em]
          "
        >
          Art
          <span className="text-accent">.</span>
        </h2>

        <p
          className="
            mb-1 hidden max-w-28
            text-right font-display
            text-[clamp(13px,2dvh,20px)]
            italic leading-snug
            text-muted
            xl:block
            [@media(max-height:650px)]:hidden
          "
        >
          Beyond the
          <br />
          ordinary.
        </p>
      </div>

      <CollectionImage kind="art" />

      <CollectionFooter
        kind="art"
        caption="A world of expression"
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-y-0 right-0
          w-[4%]
          bg-linear-to-l
          from-ink/[0.045]
          to-transparent
        "
      />
    </Link>
  );
}

// --------------------------------------------------
// Right page — Décor
// --------------------------------------------------

function DecorPage() {
  return (
    <Link
      to="/decor"
      aria-label="Discover the home décor collection"
      className="
        group relative grid
        min-h-0 min-w-0 flex-1
        grid-rows-[auto_minmax(0,1fr)_auto_auto]
        gap-[var(--page-gap)]
        bg-paper
        px-[var(--page-x)]
        py-[var(--page-y)]
        focus-visible:z-30
        focus-visible:outline-2
        focus-visible:outline-accent
        focus-visible:-outline-offset-4
      "
    >
      <CollectionLabel number="02">
        Objects for living
      </CollectionLabel>

      <CollectionImage kind="decor" />

      <div className="min-w-0">
        <p
          className="
            mb-1 font-display
            text-[clamp(12px,2.1dvh,22px)]
            italic leading-tight
            text-accent
          "
        >
          The art of living
        </p>

        <h2
          className="
            font-display
            text-[clamp(32px,min(7.7vw,12.8dvh),140px)]
            font-medium leading-[1.02]
            tracking-[-0.065em]
          "
        >
          Décor
          <span className="text-accent">.</span>
        </h2>
      </div>

      <CollectionFooter
        kind="decor"
        caption="Objects with character"
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-y-0 left-0
          w-[4%]
          bg-linear-to-r
          from-ink/[0.045]
          to-transparent
        "
      />
    </Link>
  );
}

// --------------------------------------------------
// Catalogue index
// --------------------------------------------------

function CatalogueIndex() {
  return (
    <footer
      className="
        mx-auto flex h-full min-w-0
        w-full max-w-[2000px]
        items-center justify-between gap-2
        text-[8px] font-medium
        uppercase tracking-[0.15em]
        text-muted sm:text-[9px]
      "
    >
      <span>01 — Art</span>

      <span className="hidden items-center gap-4 sm:flex">
        <span className="hidden lg:block">
          Edition No. 01
        </span>

        <span
          className="
            font-display
            text-[clamp(12px,1.9dvh,18px)]
            font-normal normal-case
            italic tracking-normal
          "
        >
          Curated for the curious.
        </span>
      </span>

      <span>Décor — 02</span>
    </footer>
  );
}

// --------------------------------------------------
// Homepage — one viewport, one height budget
// --------------------------------------------------

export default function Home() {
  return (
    <main
      className="
        grid h-dvh min-h-0
        w-full max-w-full
        grid-rows-[var(--header-height)_minmax(0,1fr)_var(--index-height)]
        overflow-clip
        bg-canvas px-4
        font-body text-ink
        sm:px-6 lg:px-10

        [--header-height:72px]
        [--index-height:36px]
        [--top-space:20px]
        [--bottom-space:12px]
        [--paper-edge:18px]

        [--page-x:clamp(12px,3.2vw,56px)]
        [--page-y:clamp(12px,3dvh,32px)]
        [--page-gap:clamp(8px,1.7dvh,18px)]

        sm:[--paper-edge:24px]

        lg:[--header-height:76px]
        lg:[--index-height:40px]
        lg:[--top-space:24px]
        lg:[--bottom-space:15px]
        lg:[--paper-edge:30px]

        [@media(max-height:650px)]:[--header-height:64px]
        [@media(max-height:650px)]:[--index-height:28px]
        [@media(max-height:650px)]:[--top-space:18px]
        [@media(max-height:650px)]:[--bottom-space:8px]
        [@media(max-height:650px)]:[--paper-edge:18px]
        [@media(max-height:650px)]:[--page-y:10px]
        [@media(max-height:650px)]:[--page-gap:8px]
      "
    >
      <HomeNavigation />

      {/* The book uses the space remaining between header and footer. */}
      <section
        aria-label="Explore the Tartique catalogue"
        className="
          grid min-h-0 min-w-0
          place-items-center
          pt-[var(--top-space)]
          pb-[var(--bottom-space)]
        "
      >
        <div
          className="
            relative isolate grid
            h-full max-h-[1130px] min-h-0
            w-full max-w-[2000px]
            grid-rows-[minmax(0,1fr)_var(--paper-edge)]
          "
        >
          <BookCover />

          <BookTopEdges />

          <div
            className="
              relative flex
              min-h-0 min-w-0
              bg-paper
            "
          >
            <ArtPage />

            <CatalogueSpine />

            <DecorPage />

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute inset-0
                shadow-[inset_8px_0_12px_-12px_rgba(41,37,31,0.3),inset_-8px_0_12px_-12px_rgba(41,37,31,0.3)]
              "
            />
          </div>

          <PaperLayers />
        </div>
      </section>

      <CatalogueIndex />
    </main>
  );
}