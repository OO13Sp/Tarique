import { Link } from "react-router";

// ==================================================
// TARTIQUE — HOMEPAGE METADATA
// ==================================================

export function meta() {
  return [
    {
      title: "TARTIQUE — Art & Objects",
    },
    {
      name: "description",
      content:
        "A curated collection of contemporary art, furniture and objects for living.",
    },
    {
      name: "theme-color",
      content: "#e9e4da",
    },
  ];
}

// ==================================================
// CONSTANTS
// ==================================================

const BRAND = "TARTIQUE";

const IMAGES = {
  art: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1600&q=85",

  decor:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
};

// ==================================================
// ARROW ICON
// ==================================================

function Arrow({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 27L27 5M9 5H27V23"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ==================================================
// BOOK COVER AND OUTER PAPER EDGES
// ==================================================

function BookEdges() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0
        -z-10
      "
    >
      {/* Outer hardcover */}

      <div
        className="
          absolute
          -inset-x-[4px]
          -top-[2px]
          bottom-[5px]
          rounded-[3px]
          bg-[#bfb4a3]
          shadow-[0_15px_40px_-18px_rgba(41,37,31,0.25)]
          sm:-inset-x-[5px]
          lg:-inset-x-[7px]
        "
      />

      {/* Left stacked paper edges */}

      <div
        className="
          absolute
          -left-[3px]
          top-0 bottom-[12px]
          w-[4px]
          bg-[#e3dbce]
          sm:-left-[4px]
          sm:w-[5px]
          lg:-left-[6px]
          lg:w-[7px]
        "
      >
        {[1, 3, 5].map((position) => (
          <span
            key={position}
            className="
              absolute inset-y-0
              w-px bg-[#b9ae9d]/40
            "
            style={{
              left: `${position}px`,
            }}
          />
        ))}
      </div>

      {/* Right stacked paper edges */}

      <div
        className="
          absolute
          -right-[3px]
          top-0 bottom-[12px]
          w-[4px]
          bg-[#e3dbce]
          sm:-right-[4px]
          sm:w-[5px]
          lg:-right-[6px]
          lg:w-[7px]
        "
      >
        {[1, 3, 5].map((position) => (
          <span
            key={position}
            className="
              absolute inset-y-0
              w-px bg-[#b9ae9d]/40
            "
            style={{
              right: `${position}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ==================================================
// CURVED UPPER PAPER EDGES
// ==================================================

function BookTopEdges() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-x-0
        -top-[7px]
        z-40 h-[8px]
        sm:-top-[11px]
        sm:h-[12px]
        lg:-top-[15px]
        lg:h-[16px]
      "
    >
      <svg
        viewBox="0 0 1600 24"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        <defs>
          {/* Soft paper surface shading */}

          <linearGradient
            id="top-paper-gradient"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#fcfaf5"
            />

            <stop
              offset="100%"
              stopColor="#f7f3eb"
            />
          </linearGradient>

          {/* Subtle central binding shading */}

          <linearGradient
            id="top-binding-gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop
              offset="0%"
              stopColor="#776d60"
              stopOpacity="0"
            />

            <stop
              offset="50%"
              stopColor="#776d60"
              stopOpacity="0.12"
            />

            <stop
              offset="100%"
              stopColor="#776d60"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        {/* Rear paper layer */}

        <path
          d="
            M 0 18

            C 220 5,
              500 5,
              750 23

            H 850

            C 1100 5,
              1380 5,
              1600 18

            V 24
            H 0
            Z
          "
          fill="#d4cbbd"
        />

        {/* Middle paper layer */}

        <path
          d="
            M 0 14

            C 220 1,
              500 2,
              750 22

            H 850

            C 1100 2,
              1380 1,
              1600 14

            V 24
            H 0
            Z
          "
          fill="#e9e2d6"
          stroke="#c8c0b3"
          strokeWidth="0.4"
          vectorEffect="non-scaling-stroke"
        />

        {/* Main upper paper surface */}

        <path
          d="
            M 0 10

            C 220 -3,
              500 -2,
              750 21

            H 850

            C 1100 -2,
              1380 -3,
              1600 10

            V 24
            H 0
            Z
          "
          fill="url(#top-paper-gradient)"
          stroke="#d8d0c3"
          strokeWidth="0.45"
          vectorEffect="non-scaling-stroke"
        />

        {/* Central crease */}

        <path
          d="
            M 750 21
            H 850
            V 24
            H 750
            Z
          "
          fill="url(#top-binding-gradient)"
        />
      </svg>
    </div>
  );
}

// ==================================================
// OUTER PAGE SHADING
// ==================================================

function OuterPageShading() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute inset-0
        z-40
      "
    >
      {/* Left page edge shading */}

      <div
        className="
          absolute inset-y-0 left-0
          w-[8px]
          bg-linear-to-r
          from-[#776d60]/[0.07]
          to-transparent
          lg:w-[14px]
        "
      />

      {/* Right page edge shading */}

      <div
        className="
          absolute inset-y-0 right-0
          w-[8px]
          bg-linear-to-l
          from-[#776d60]/[0.07]
          to-transparent
          lg:w-[14px]
        "
      />

      {/* Upper paper highlight */}

      <div
        className="
          absolute inset-x-0 top-0
          h-px bg-white/50
        "
      />

      {/* Left edge highlight */}

      <div
        className="
          absolute inset-y-0 left-0
          w-px bg-white/70
        "
      />

      {/* Right edge highlight */}

      <div
        className="
          absolute inset-y-0 right-0
          w-px bg-white/70
        "
      />
    </div>
  );
}

// ==================================================
// SUBTLE BOTTOM PAPER EDGES
// ==================================================

function PaperLayers() {
  const layers = [
    { offset: 15, fill: "#d5cec2" },
    { offset: 12, fill: "#e5dfd5" },
    { offset: 9, fill: "#ece6dc" },
    { offset: 6, fill: "#f0ebe2" },
    { offset: 3, fill: "#f5f1e9" },
    { offset: 0, fill: "#f7f3eb" },
  ];

  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none relative
        h-[18px] w-full shrink-0
        sm:h-[24px]
        lg:h-[30px]
      "
    >
      <svg
        viewBox="0 0 1600 42"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        {/* Underlying catalogue cover */}

        <path
          d="
            M 0 0
            H 1600
            V 30

            C 1320 38,
              1050 36,
              800 29

            C 550 36,
              280 38,
              0 30

            Z
          "
          fill="#c9c0b3"
        />

        {/* Individual paper layers */}

        {layers.map(({ offset, fill }) => (
          <path
            key={offset}
            d={`
              M 0 0

              H 1600

              V ${9 + offset}

              C 1400 ${18 + offset},
                1100 ${19 + offset},
                800 ${5 + offset}

              C 500 ${19 + offset},
                200 ${18 + offset},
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

        {/* Central crease */}

        <path
          d="M800 0 V20"
          stroke="#40372f"
          strokeOpacity="0.07"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

// ==================================================
// CENTRAL CATALOGUE SPINE
// ==================================================

function CatalogueSpine() {
  return (
    <div
      className="
        relative z-30 flex
        w-[36px] shrink-0
        flex-col items-center
        overflow-hidden
        bg-[#eee9df]
        sm:w-[60px]
        lg:w-[92px]
        xl:w-[108px]
      "
    >
      {/* Subtle binding shading */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-[linear-gradient(90deg,rgba(0,0,0,0.045)_0%,transparent_25%,transparent_75%,rgba(0,0,0,0.045)_100%)]
        "
      />

      {/* Left binding edge */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-y-0 left-0
          w-px bg-ink/[0.06]
        "
      />

      {/* Right binding edge */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-y-0 right-0
          w-px bg-ink/[0.06]
        "
      />

      {/* Upper vermilion line */}

      <div
        aria-hidden="true"
        className="
          relative z-10 mt-6
          h-5 w-px shrink-0
          bg-accent
          lg:mt-9 lg:h-8
        "
      />

      {/* Vertical TARTIQUE branding */}

      <h1
        aria-label="Tartique"
        className="
          relative z-10 flex
          min-h-0 flex-1 flex-col
          items-center justify-evenly
          py-4 font-display
          text-[clamp(1.25rem,min(3.5vw,5.8vh),3.8rem)]
          font-medium leading-none
          tracking-[-0.04em]
          text-ink
          lg:py-5
        "
      >
        {BRAND.split("").map((letter, index) => (
          <span
            key={index}
            aria-hidden="true"
            className="block"
          >
            {letter}
          </span>
        ))}
      </h1>

      {/* Lower vermilion line */}

      <div
        aria-hidden="true"
        className="
          relative z-10 mb-6
          h-5 w-px shrink-0
          bg-accent
          lg:mb-9 lg:h-8
        "
      />
    </div>
  );
}

// ==================================================
// ART — LEFT CATALOGUE PAGE
// ==================================================

function ArtPage() {
  return (
    <Link
      to="/art"
      aria-label="Explore the art collection"
      className="
        group relative flex
        min-w-0 flex-1 flex-col
        overflow-hidden bg-paper
        px-3 pt-5 pb-3
        sm:px-6 sm:pt-7 sm:pb-4
        lg:px-10 lg:pt-8 lg:pb-5
        xl:px-14
      "
    >
      {/* Collection heading */}

      <div className="relative shrink-0">
        {/* Collection number and description */}

        <div
          className="
            flex items-center
            justify-between
          "
        >
          <div
            className="
              flex items-center
              gap-2 lg:gap-4
            "
          >
            <span className="micro-label text-accent">
              01
            </span>

            <span
              aria-hidden="true"
              className="
                hidden h-px w-8
                bg-accent/50 sm:block
              "
            />

            <span
              className="
                micro-label hidden
                text-muted md:block
              "
            >
              The collected works
            </span>
          </div>

          <Arrow
            className="
              size-4 text-accent
              transition-transform
              duration-500 ease-editorial
              group-hover:-translate-y-1
              group-hover:translate-x-1
              sm:size-6 lg:size-8
            "
          />
        </div>

        {/* Main title */}

        <div
          className="
            flex items-end
            pt-3 pb-4
            sm:pt-4 sm:pb-5
            lg:pt-5 lg:pb-6
          "
        >
          <h2
            className="
              font-display
              text-[clamp(2.8rem,9vw,10rem)]
              font-medium
              leading-[0.95]
              tracking-[-0.065em]
              text-ink
            "
          >
            Art
            <span className="text-accent">.</span>
          </h2>
        </div>
      </div>

      {/* Artwork photography */}

      <div
        className="
          relative min-h-0
          flex-1 overflow-hidden
          bg-[#c5b9a6]
        "
      >
        <img
          src={IMAGES.art}
          alt="Classical floral still life artwork"
          fetchPriority="high"
          decoding="async"
          className="
            h-full w-full
            object-cover object-center
            transition-transform
            duration-[1200ms]
            ease-editorial
            group-hover:scale-[1.035]
          "
        />
      </div>

      {/* Collection footer */}

      <div
        className="
          flex shrink-0 items-center
          justify-between
          pt-3 lg:pt-4
        "
      >
        <span
          className="
            micro-label text-accent
            transition-opacity
            group-hover:opacity-70
          "
        >
          Explore art
        </span>

        <span
          className="
            hidden font-display
            text-sm italic text-muted
            lg:block
          "
        >
          A world of expression
        </span>
      </div>

      {/* Subtle central binding shadow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-y-0 right-0
          z-30 w-[3%]
          bg-linear-to-l
          from-black/[0.045]
          to-transparent
        "
      />
    </Link>
  );
}

// ==================================================
// HOME DÉCOR — RIGHT CATALOGUE PAGE
// ==================================================

function DecorPage() {
  return (
    <Link
      to="/decor"
      aria-label="Explore the home décor collection"
      className="
        group relative flex
        min-w-0 flex-1 flex-col
        overflow-hidden bg-paper
        px-3 pt-5 pb-3
        sm:px-6 sm:pt-7 sm:pb-4
        lg:px-10 lg:pt-8 lg:pb-5
        xl:px-14
      "
    >
      {/* Collection heading */}

      <div className="relative shrink-0">
        {/* Collection number and description */}

        <div
          className="
            flex items-center
            justify-between
          "
        >
          <div
            className="
              flex items-center
              gap-2 lg:gap-4
            "
          >
            <span className="micro-label text-accent">
              02
            </span>

            <span
              aria-hidden="true"
              className="
                hidden h-px w-8
                bg-accent/50 sm:block
              "
            />

            <span
              className="
                micro-label hidden
                text-muted md:block
              "
            >
              Objects for living
            </span>
          </div>

          <Arrow
            className="
              size-4 text-accent
              transition-transform
              duration-500 ease-editorial
              group-hover:-translate-y-1
              group-hover:translate-x-1
              sm:size-6 lg:size-8
            "
          />
        </div>

        {/* Main title */}

        <div
          className="
            relative flex items-end
            pt-3 pb-4
            sm:pt-4 sm:pb-5
            lg:pt-5 lg:pb-6
          "
        >
          <h2
            className="
              flex min-w-0 flex-col
              items-start justify-end
              font-display
              text-[clamp(2.8rem,9vw,10rem)]
              font-medium
              leading-[0.95]
              tracking-[-0.065em]
              text-ink
            "
          >
            <span
              className="
                absolute
                left-[2px] top-0
                -translate-y-[15%]
                text-[clamp(0.8rem,1.5vw,1.8rem)]
                font-normal italic
                leading-none
                tracking-normal
                text-accent
              "
            >
              Home
            </span>

            <span
              className="
                text-[0.72em]
                leading-[1.32]
                sm:text-[0.8em]
                sm:leading-[1.1875]
                lg:text-[0.85em]
                lg:leading-[1.11765]
              "
            >
              Décor
            </span>
          </h2>
        </div>
      </div>

      {/* Furniture photography */}

      <div
        className="
          relative min-h-0
          flex-1 overflow-hidden
          bg-[#b7ab99]
        "
      >
        <img
          src={IMAGES.decor}
          alt="Contemporary furniture in a warm interior"
          decoding="async"
          className="
            h-full w-full
            object-cover object-center
            transition-transform
            duration-[1200ms]
            ease-editorial
            group-hover:scale-[1.035]
          "
        />
      </div>

      {/* Collection footer */}

      <div
        className="
          flex shrink-0 items-center
          justify-between
          pt-3 lg:pt-4
        "
      >
        <span
          className="
            micro-label text-accent
            transition-opacity
            group-hover:opacity-70
          "
        >
          Explore décor
        </span>

        <span
          className="
            hidden font-display
            text-sm italic text-muted
            lg:block
          "
        >
          The art of living
        </span>
      </div>

      {/* Subtle central binding shadow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-y-0 left-0
          z-30 w-[3%]
          bg-linear-to-r
          from-black/[0.045]
          to-transparent
        "
      />
    </Link>
  );
}

// ==================================================
// HOMEPAGE NAVIGATION
// ==================================================

function HomeNavigation() {
  return (
    <header
      className="
        relative z-50 mx-auto
        flex w-full max-w-[2100px]
        items-center justify-between
        px-4 py-4
        sm:px-8
        lg:px-12 lg:py-5
      "
    >
      {/* Brand wordmark */}

      <Link
        to="/"
        aria-label="Tartique homepage"
        className="
          font-display text-2xl
          font-medium
          tracking-[-0.055em]
          text-ink
          lg:text-3xl
        "
      >
        Tartique
        <span className="text-accent">.</span>
      </Link>

      {/* Navigation */}

      <nav
        aria-label="Main navigation"
        className="
          flex items-center
          gap-5 lg:gap-10
        "
      >
        <Link
          to="/about"
          className="
            micro-label text-ink
            transition-colors
            duration-300
            hover:text-accent
          "
        >
          About
        </Link>

        <Link
          to="/cart"
          className="
            micro-label text-accent
            transition-opacity
            duration-300
            hover:opacity-60
          "
        >
          Bag (0)
        </Link>
      </nav>
    </header>
  );
}

// ==================================================
// CATALOGUE INDEX
// ==================================================

function CatalogueIndex() {
  return (
    <div
      className="
        mx-auto mt-4
        flex w-full max-w-[2000px]
        items-center justify-between
        px-1 lg:mt-5
      "
    >
      <span className="micro-label text-muted">
        Art — 01
      </span>

      <span
        className="
          hidden font-display
          text-base italic
          text-accent sm:block
        "
      >
        The Collection
      </span>

      <span className="micro-label text-muted">
        Décor — 02
      </span>
    </div>
  );
}

// ==================================================
// TARTIQUE — HOMEPAGE
// ==================================================

export default function Home() {
  return (
    <main
      className="
        relative flex min-h-dvh
        flex-col overflow-hidden
        bg-canvas text-ink
      "
    >
      {/* Minimal navigation */}

      <HomeNavigation />

      {/* Main catalogue section */}

      <section
        aria-label="Explore the Tartique catalogue"
        className="
          relative flex flex-1
          flex-col justify-center
          px-4 pt-4 pb-5
          sm:px-6 sm:pt-5
          lg:px-10 lg:pt-6 lg:pb-6
        "
      >
        {/* Complete open catalogue */}

        <div
          className="
            relative isolate mx-auto
            flex w-full max-w-[2000px]
            flex-col
          "
        >
          {/* Hardcover and side paper layers */}

          <BookEdges />

          {/* Curved upper paper edges */}

          <BookTopEdges />

          {/* Main catalogue surfaces */}

          <div
            className="
              relative flex
              h-[72svh] min-h-[440px]
              max-h-[1100px]
              w-full overflow-hidden
              bg-paper
              sm:h-[76svh]
              lg:h-[calc(100svh-185px)]
            "
          >
            {/* LEFT — ART */}

            <ArtPage />

            {/* CENTER — TARTIQUE */}

            <CatalogueSpine />

            {/* RIGHT — HOME DÉCOR */}

            <DecorPage />

            {/* Outer edge shading */}

            <OuterPageShading />
          </div>

          {/* Continuous bottom paper curves */}

          <PaperLayers />
        </div>

        {/* Catalogue numbering */}

        <CatalogueIndex />
      </section>
    </main>
  );
}