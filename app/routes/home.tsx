import { Link } from "react-router";

// ==================================================
// METADATA
// ==================================================

export function meta() {
  return [
    {
      title: "TARTIQUE — Art, Objects & Living",
    },
    {
      name: "description",
      content:
        "A curated collection of contemporary art, furniture and objects for living.",
    },
  ];
}

// ==================================================
// BRAND & PHOTOGRAPHY
// ==================================================

const BRAND = "TARTIQUE";

const IMAGES = {
  art: "https://images.unsplash.com/photo-1694369999828-7e5338ddd317",

  artSecondary:
    "https://images.unsplash.com/photo-1761054246924-2f747bcfb7f3",

  decor:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",

  decorSecondary:
    "https://images.unsplash.com/photo-1771520711516-4b677ab05542",
};

const IMAGE_ALT = {
  art: "Classical floral still life painting",
  artSecondary: "Classical marble sculpture",
  decor: "Furniture and objects in an elegant interior",
  decorSecondary: "Sculptural designer armchair",
};

type ImageKind = keyof typeof IMAGES;

function imageUrl(source: string, width: number) {
  return `${source}?auto=format&fit=crop&w=${width}&q=85`;
}

// ==================================================
// ICONS
// ==================================================

function Arrow({
  className = "",
}: {
  className?: string;
}) {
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

function BagIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-4"
    >
      <path
        d="M6 8h12l1 12H5L6 8ZM9 9V6a3 3 0 0 1 6 0v3"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ==================================================
// HEADER
// ==================================================

function HomeNavigation() {
  return (
    <header
      className="
        relative mx-auto grid min-h-[85px]
        w-full max-w-[2000px]
        grid-cols-[1fr_auto]
        items-center
        md:grid-cols-[1fr_auto_1fr]
        lg:min-h-[96px]
      "
    >
      {/* LEFT NAVIGATION */}

      <nav
        aria-label="Main navigation"
        className="
          order-2 col-span-2 flex items-center
          gap-7 pb-3
          md:order-1 md:col-span-1 md:pb-0
        "
      >
        <Link
          to="/about"
          className="
            group relative text-[10px]
            font-medium uppercase tracking-[0.2em]
            transition-colors duration-300
            hover:text-accent
          "
        >
          About

          <span
            className="
              absolute -bottom-1 left-0 h-px
              w-0 bg-accent
              transition-all duration-300
              group-hover:w-full
            "
          />
        </Link>

        <Link
          to="/cart"
          className="
            flex items-center gap-2
            text-[10px] font-medium
            uppercase tracking-[0.2em]
            transition-colors duration-300
            hover:text-accent
          "
        >
          <BagIcon />

          Bag
        </Link>
      </nav>

      {/* BRAND */}

      <Link
        to="/"
        aria-label="Tartique homepage"
        className="
          order-1 flex w-fit flex-col
          justify-center py-4
          md:order-2 md:items-center
        "
      >
        <span
          className="
            font-display
            text-[clamp(36px,3.5vw,54px)]
            font-medium leading-[0.9]
            tracking-[-0.075em]
          "
        >
          Tartique
          <span className="text-accent">.</span>
        </span>

        <span
          className="
            mt-2.5 font-body text-[8px]
            font-medium uppercase
            tracking-[0.38em] text-muted
          "
        >
          Art & Objects
        </span>
      </Link>

      {/* SPACE FOR ROOT THEME TOGGLE */}

      <div
        aria-hidden="true"
        className="
          order-1 h-12 w-[100px]
          justify-self-end
          md:order-3 md:w-[140px]
        "
      />
    </header>
  );
}

// ==================================================
// COLLECTION LABEL
// ==================================================

function CollectionLabel({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div
      className="
        relative z-20 flex shrink-0 items-center
        justify-between gap-3
      "
    >
      <div className="flex items-center gap-3 lg:gap-5">
        <span
          className="
            font-display text-xl italic
            leading-none text-accent
            lg:text-2xl
          "
        >
          {number}
        </span>

        <span className="h-px w-5 bg-accent/50 lg:w-8" />

        <span
          className="
            text-[8px] font-medium uppercase
            tracking-[0.2em] text-muted
            lg:text-[10px]
          "
        >
          {label}
        </span>
      </div>

      <span
        className="
          flex size-9 shrink-0 items-center
          justify-center rounded-full
          border border-line

          transition-all duration-500
          ease-editorial

          group-hover:rotate-12
          group-hover:border-accent
          group-hover:bg-accent
          group-hover:text-paper

          lg:size-11
        "
      >
        <Arrow className="size-4 lg:size-5" />
      </span>
    </div>
  );
}

// ==================================================
// COLLECTION PHOTOGRAPHY
// ==================================================

function CollectionImage({
  kind,
  className = "",
}: {
  kind: ImageKind;
  className?: string;
}) {
  const isSecondary =
    kind === "artSecondary" ||
    kind === "decorSecondary";

  const fallbackKind =
    kind === "art" || kind === "artSecondary"
      ? "art"
      : "decor";

  return (
    <div
      className={`
        isolate overflow-hidden
        bg-paper-dark
        ${className}
      `}
    >
      <img
        src={imageUrl(
          IMAGES[kind],
          isSecondary ? 800 : 1600,
        )}
        alt={IMAGE_ALT[kind]}
        loading="eager"
        decoding="async"
        fetchPriority={
          isSecondary ? "auto" : "high"
        }
        onError={(event) => {
          const image = event.currentTarget;

          if (!image.dataset.fallback) {
            image.dataset.fallback = "true";

            image.src = imageUrl(
              IMAGES[fallbackKind],
              1200,
            );

            image.alt = IMAGE_ALT[fallbackKind];
          }
        }}
        className="
          absolute inset-0
          block h-full w-full
          object-cover object-center

          transition-transform
          duration-[1200ms]
          ease-editorial

          group-hover:scale-[1.045]
          motion-reduce:transform-none
        "
      />

      {/* PHOTOGRAPHIC GRADING */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-black/0

          transition-colors duration-700

          dark:bg-black/10
          dark:group-hover:bg-black/0
        "
      />

      {/* IMAGE BORDER */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          ring-1 ring-inset ring-black/10
        "
      />
    </div>
  );
}

// ==================================================
// NARROW CENTRAL TARTIQUE SPINE
// ==================================================

function CatalogueSpine() {
  return (
    <div
      className="
        relative z-30 hidden
        w-[30px] shrink-0

        flex-col items-center
        justify-between overflow-hidden

        border-x border-line/50
        bg-paper-dark py-7

        transition-colors duration-500

        md:flex
        lg:w-[36px]
        xl:w-[40px]
      "
    >
      {/* BINDING GRADIENT */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0

          bg-[linear-gradient(90deg,rgba(0,0,0,0.12),rgba(255,255,255,0.12)_48%,rgba(0,0,0,0.12))]

          dark:bg-[linear-gradient(90deg,rgba(0,0,0,0.65),rgba(255,255,255,0.025)_50%,rgba(0,0,0,0.65))]
        "
      />

      {/* TOP LINE */}

      <span
        aria-hidden="true"
        className="
          relative h-8 w-px
          shrink-0 bg-accent/70
        "
      />

      {/* VERTICAL BRAND */}

      <div
        aria-label="Tartique"
        className="
          relative flex min-h-0 flex-1
          flex-col items-center
          justify-evenly py-8

          font-display text-[19px]
          font-medium leading-none
          text-ink/80

          lg:text-[22px]
          xl:text-[25px]
        "
      >
        {BRAND.split("").map((letter, index) => (
          <span key={index} aria-hidden="true">
            {letter}
          </span>
        ))}
      </div>

      {/* BOTTOM LINE */}

      <span
        aria-hidden="true"
        className="
          relative h-8 w-px
          shrink-0 bg-accent/70
        "
      />
    </div>
  );
}

// ==================================================
// BOOK CONSTRUCTION
// ==================================================

function BookEdges() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none absolute inset-0
        -z-10 hidden md:block
      "
    >
      {/* HARDCOVER */}

      <div
        className="
          absolute -inset-x-[5px]
          -top-[2px] -bottom-[9px]

          rounded-[3px]
          border border-line
          bg-paper-dark

          shadow-[0_25px_70px_-25px_rgba(41,37,31,0.35)]

          dark:shadow-[0_35px_80px_-15px_rgba(0,0,0,0.85)]
        "
      />

      {/* PAPER LAYERS */}

      <div
        className="
          absolute inset-x-0
          -bottom-[6px] h-5

          border-x border-b border-line/70
          bg-paper-dark

          bg-[repeating-linear-gradient(0deg,transparent_0px,transparent_2px,rgba(0,0,0,0.08)_2px,rgba(0,0,0,0.08)_3px)]

          dark:bg-[repeating-linear-gradient(0deg,transparent_0px,transparent_2px,rgba(255,255,255,0.035)_2px,rgba(255,255,255,0.035)_3px)]
        "
      />
    </div>
  );
}

function BookTopEdges() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 20"
      preserveAspectRatio="none"
      className="
        pointer-events-none absolute
        inset-x-0 -top-[9px] z-30
        hidden h-[10px] w-full md:block
      "
    >
      <path
        d="
          M0 12
          C240 0 570 0 780 19
          H820
          C1030 0 1360 0 1600 12
          V20 H0 Z
        "
        className="fill-paper"
      />

      <path
        d="
          M0 12
          C240 0 570 0 780 19
          H820
          C1030 0 1360 0 1600 12
        "
        className="stroke-line"
        fill="none"
        strokeWidth="0.6"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

// ==================================================
// COLLECTION FOOTER
// ==================================================

function CollectionFooter({
  number,
  label,
  caption,
}: {
  number: string;
  label: string;
  caption: string;
}) {
  return (
    <div
      className="
        relative z-20 flex shrink-0
        items-end justify-between gap-4
        border-t border-line pt-5
      "
    >
      <div>
        <span
          className="
            block text-[8px] font-medium
            uppercase tracking-[0.25em]
            text-muted
          "
        >
          Collection {number}
        </span>

        <span
          className="
            mt-2 flex items-center gap-3

            text-[10px] font-medium
            uppercase tracking-[0.18em]
            text-accent
          "
        >
          {label}

          <Arrow
            className="
              size-3 shrink-0

              transition-transform
              duration-500

              group-hover:-translate-y-1
              group-hover:translate-x-1
            "
          />
        </span>
      </div>

      <span
        className="
          max-w-[110px] text-right
          font-display text-lg italic
          leading-tight text-muted

          lg:max-w-[180px]
          lg:text-xl
        "
      >
        {caption}
      </span>
    </div>
  );
}

// ==================================================
// LEFT PAGE — ART
// ==================================================

function ArtPage() {
  return (
    <Link
      to="/art"
      aria-label="Explore the art collection"
      className="
        group relative isolate grid
        min-w-0 flex-1

        grid-rows-[auto_minmax(380px,1fr)_auto]
        gap-5 overflow-hidden

        bg-paper p-5

        transition-colors duration-500

        focus-visible:z-40
        focus-visible:outline-accent

        sm:p-8 sm:gap-7

        md:grid-rows-[auto_minmax(280px,1fr)_auto]

        lg:p-[clamp(24px,2.5vw,48px)]
      "
    >
      <CollectionLabel
        number="01"
        label="The Collected Works"
      />

      {/* ART COMPOSITION */}

      <div
        className="
          relative isolate
          min-h-[380px] w-full
          sm:min-h-[460px]
          md:min-h-[280px]
        "
      >
        {/* BACKGROUND EDITION NUMBER */}

        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-2 -top-12

            font-display text-[200px]
            leading-none text-ink/[0.035]

            lg:text-[260px]
          "
        >
          01
        </span>

        {/* PRIMARY ART PHOTOGRAPH */}

        <CollectionImage
          kind="art"
          className="
            absolute left-[9%] top-[2%]
            h-[80%] w-[82%]

            sm:left-[12%]
            sm:w-[78%]
          "
        />

        {/* ART PHOTOGRAPH SHADING */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            left-[9%] top-[2%]
            h-[80%] w-[82%]

            bg-linear-to-t
            from-black/25 via-transparent
            to-transparent

            sm:left-[12%]
            sm:w-[78%]
          "
        />

        {/* VERTICAL EDITORIAL LABEL */}

        <span
          className="
            absolute left-0 top-[5%]

            text-[8px] font-medium
            uppercase tracking-[0.3em]
            text-muted

            [writing-mode:vertical-rl]
            rotate-180
          "
        >
          Expressions without boundaries
        </span>

        {/* SECONDARY ART PHOTOGRAPH */}

        <div
          className="
            absolute bottom-[10%] right-0
            z-20 h-[39%] w-[31%]

            border-[5px] border-paper

            shadow-[0_15px_35px_rgba(0,0,0,0.25)]

            transition-transform
            duration-700 ease-editorial

            group-hover:-translate-y-2
          "
        >
          <CollectionImage
            kind="artSecondary"
            className="absolute inset-0"
          />

          <span
            className="
              absolute -bottom-5 right-0

              whitespace-nowrap
              text-[7px] uppercase
              tracking-[0.2em] text-muted
            "
          >
            Fig. 01 — Study
          </span>
        </div>

        {/* PHOTOGRAPH IDENTIFICATION */}

        <div
          className="
            absolute left-[15%] top-[5%]
            z-10 flex items-center gap-2

            bg-black/30 px-3 py-2

            text-[8px] uppercase
            tracking-[0.18em] text-white

            backdrop-blur-sm
          "
        >
          <span className="size-1.5 bg-white/80" />

          The Art Collection
        </div>

        {/* MAIN ART TYPOGRAPHY */}

        <div
          className="
            absolute bottom-[5%] left-0
            z-30

            transition-transform
            duration-700 ease-editorial

            group-hover:translate-x-2
          "
        >
          <h2
            className="
              font-display

              text-[clamp(100px,14vw,240px)]

              font-medium leading-[0.82]
              tracking-[-0.09em]
              text-ink

              md:text-[clamp(90px,min(11vw,20dvh),200px)]

              drop-shadow-[0_2px_8px_rgba(0,0,0,0.12)]
            "
          >
            Art
            <span className="text-accent">.</span>
          </h2>

          <span
            className="
              mt-4 block w-fit
              bg-paper px-2 py-1

              text-[8px] font-medium
              uppercase tracking-[0.2em]
              text-muted

              lg:text-[9px]
            "
          >
            An encounter with expression
          </span>
        </div>
      </div>

      <CollectionFooter
        number="01"
        label="Explore Art"
        caption="Beyond the ordinary."
      />

      {/* CENTRAL BINDING SHADOW */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-y-0 right-0 hidden w-7

          bg-linear-to-l
          from-black/10 to-transparent

          md:block
          dark:from-black/35
        "
      />
    </Link>
  );
}

// ==================================================
// RIGHT PAGE — DECOR
// ==================================================

function DecorPage() {
  return (
    <Link
      to="/decor"
      aria-label="Explore the home decor collection"
      className="
        group relative isolate grid
        min-w-0 flex-1

        grid-rows-[auto_minmax(380px,1fr)_auto]
        gap-5 overflow-hidden

        bg-paper-light p-5

        transition-colors duration-500

        focus-visible:z-40
        focus-visible:outline-accent

        sm:p-8 sm:gap-7

        md:grid-rows-[auto_minmax(280px,1fr)_auto]

        lg:p-[clamp(24px,2.5vw,48px)]
      "
    >
      <CollectionLabel
        number="02"
        label="Objects for Living"
      />

      {/* DECOR COMPOSITION */}

      <div
        className="
          relative isolate
          min-h-[380px] w-full
          sm:min-h-[460px]
          md:min-h-[280px]
        "
      >
        {/* BACKGROUND EDITION NUMBER */}

        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-2 -top-12

            font-display text-[200px]
            leading-none text-ink/[0.035]

            lg:text-[260px]
          "
        >
          02
        </span>

        {/* EDITORIAL ACCENT PANEL */}

        <div
          aria-hidden="true"
          className="
            absolute left-0 top-[24%]
            h-[65%] w-[68%]

            bg-paper-dark

            transition-all
            duration-700 ease-editorial

            group-hover:w-[72%]

            dark:bg-oxblood/70
          "
        />

        {/* PRIMARY DECOR PHOTOGRAPH */}

        <CollectionImage
          kind="decor"
          className="
            absolute right-0 top-[20%]
            h-[74%] w-[82%]

            sm:w-[78%]
          "
        />

        {/* PHOTOGRAPH SHADING */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            right-0 top-[20%]
            h-[74%] w-[82%]

            bg-linear-to-b
            from-black/20 via-transparent
            to-transparent

            sm:w-[78%]
          "
        />

        {/* SECONDARY DECOR PHOTOGRAPH */}

        <div
          className="
            absolute bottom-[13%] left-0
            z-20 h-[43%] w-[32%]

            border-[5px] border-paper-light

            shadow-[0_15px_35px_rgba(0,0,0,0.25)]

            transition-transform
            duration-700 ease-editorial

            group-hover:-translate-y-2
          "
        >
          <CollectionImage
            kind="decorSecondary"
            className="absolute inset-0"
          />

          <span
            className="
              absolute -bottom-5 left-0

              whitespace-nowrap
              text-[7px] uppercase
              tracking-[0.2em] text-muted
            "
          >
            Fig. 02 — Object
          </span>
        </div>

        {/* MAIN DECOR TYPOGRAPHY */}

        <div
          className="
            absolute left-0 top-0 z-30

            transition-transform
            duration-700 ease-editorial

            group-hover:-translate-y-1.5
          "
        >
          <span
            className="
              mb-3 block text-[9px]

              font-medium uppercase
              tracking-[0.3em] text-accent

              lg:text-[11px]
            "
          >
            Objects of Desire
          </span>

          <h2
            className="
              font-display

              text-[clamp(76px,12vw,180px)]

              font-medium leading-[0.85]
              tracking-[-0.085em]
              text-ink

              md:text-[clamp(60px,min(9vw,17dvh),165px)]

              drop-shadow-[0_2px_8px_rgba(0,0,0,0.12)]
            "
          >
            Décor
            <span className="text-accent">.</span>
          </h2>
        </div>

        {/* FLOATING EDITORIAL CAPTION */}

        <div
          className="
            absolute bottom-[6%] right-0
            z-30 max-w-[65%]

            border-l-2 border-accent
            bg-paper px-4 py-3

            transition-transform
            duration-500 ease-editorial

            group-hover:-translate-x-2

            lg:px-6 lg:py-4
          "
        >
          <span
            className="
              block text-[8px]
              font-medium uppercase
              tracking-[0.2em] text-accent
            "
          >
            Objects & Spaces
          </span>

          <span
            className="
              mt-1.5 block font-display

              text-[clamp(18px,2.3vw,32px)]

              italic leading-none text-ink
            "
          >
            Form meets feeling.
          </span>
        </div>
      </div>

      <CollectionFooter
        number="02"
        label="Explore Home Décor"
        caption="Objects with character."
      />

      {/* CENTRAL BINDING SHADOW */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-y-0 left-0 hidden w-7

          bg-linear-to-r
          from-black/10 to-transparent

          md:block
          dark:from-black/35
        "
      />
    </Link>
  );
}

// ==================================================
// CATALOGUE INDEX
// ==================================================

function CatalogueIndex() {
  return (
    <footer
      className="
        mx-auto flex min-h-[58px]
        w-full max-w-[2000px]

        items-center justify-between gap-4
        py-4

        text-[8px] font-medium
        uppercase tracking-[0.18em]
        text-muted

        lg:text-[9px]
      "
    >
      {/* LEFT PAGE INDEX */}

      <div className="flex items-center gap-3">
        <span className="text-accent">
          01
        </span>

        <span className="hidden sm:block">
          The Collected Works
        </span>

        <span className="sm:hidden">
          Art
        </span>
      </div>

      {/* CENTRE EDITION LABEL */}

      <div className="flex flex-col items-center gap-1">
        <span
          className="
            text-center font-display
            text-base font-normal
            normal-case italic
            tracking-normal text-ink

            sm:text-lg
          "
        >
          Curated for the curious.
        </span>

        <span
          className="
            hidden text-[7px]
            tracking-[0.35em]

            lg:block
          "
        >
          Tartique — Volume 01
        </span>
      </div>

      {/* RIGHT PAGE INDEX */}

      <div className="flex items-center gap-3">
        <span className="hidden sm:block">
          Objects for Living
        </span>

        <span className="sm:hidden">
          Décor
        </span>

        <span className="text-accent">
          02
        </span>
      </div>
    </footer>
  );
}

// ==================================================
// HOMEPAGE
// ==================================================

export default function Home() {
  return (
    <div
      className="
        relative flex min-h-dvh
        w-full flex-col overflow-hidden

        bg-canvas px-4
        font-body text-ink

        transition-colors duration-500

        sm:px-6
        lg:px-10
        xl:px-12
      "
    >
      {/* GLOBAL HOMEPAGE NAVIGATION */}

      <HomeNavigation />

      {/* CATALOGUE EDITION INFORMATION */}

      <div
        className="
          mx-auto mb-5 flex
          w-full max-w-[2000px]

          items-center justify-between
          border-t border-line/70 pt-3

          text-[8px] font-medium
          uppercase tracking-[0.2em]
          text-muted
        "
      >
        <span>
          Art, Objects & Culture
        </span>

        <span
          className="
            hidden items-center gap-2
            sm:flex
          "
        >
          <span
            className="
              size-1.5 rounded-full
              bg-accent
            "
          />

          The Permanent Collection
        </span>

        <span>
          Vol. 01
        </span>
      </div>

      {/* OPEN CATALOGUE */}

      <section
        aria-label="Explore the Tartique catalogue"
        className="
          relative mx-auto flex
          w-full max-w-[2000px]

          flex-1 flex-col
          justify-center pb-3

          md:min-h-[520px]
        "
      >
        <div
          className="
            relative isolate grid
            w-full grid-cols-1 gap-3

            md:min-h-[520px]
            md:h-[calc(100dvh-210px)]
            md:max-h-[1200px]

            md:grid-cols-[minmax(0,1fr)_30px_minmax(0,1fr)]
            md:gap-0

            lg:grid-cols-[minmax(0,1fr)_36px_minmax(0,1fr)]

            xl:grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)]
          "
        >
          {/* BOOK STRUCTURE */}

          <BookEdges />

          <BookTopEdges />

          {/* LEFT COLLECTION */}

          <ArtPage />

          {/* CENTRAL BRAND SPINE */}

          <CatalogueSpine />

          {/* RIGHT COLLECTION */}

          <DecorPage />
        </div>
      </section>

      {/* BOTTOM CATALOGUE INDEX */}

      <CatalogueIndex />
    </div>
  );
}