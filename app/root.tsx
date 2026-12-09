import { Analytics } from '@vercel/analytics/react'
import {
  data,
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  ScrollRestoration,
  useLoaderData,
  useRouteError,
} from 'react-router'

import  { type Route } from './+types/root'

import faviconAssetUrl from './assets/favicons/favicon.svg'
import ThemeToggle from './components/theme-toggle'
import tailwindStyleSheetUrl from './styles/tailwind.css?url'


import { getEnv } from './utils/env.server'
import { getDomainUrl } from './utils/misc'

// =============================================
// TARTIQUE — METADATA
// =============================================

export const meta: Route.MetaFunction = () => [
  {
    title: 'TARTIQUE | Art Meets Living',
  },
  {
    name: 'description',
    content:
      'Discover a curated world of art, furniture and objects. Tartique explores the intersection of artistic expression and contemporary living.',
  },
]

// =============================================
// GLOBAL STYLES & ASSETS
// =============================================

export const links: Route.LinksFunction = () => [
  {
    rel: 'icon',
    type: 'image/svg+xml',
    href: faviconAssetUrl,
  },
  {
    rel: 'preconnect',
    href: 'https://fonts.googleapis.com',
  },
  {
    rel: 'preconnect',
    href: 'https://fonts.gstatic.com',
    crossOrigin: 'anonymous',
  },
  {
    rel: 'preload',
    href: tailwindStyleSheetUrl,
    as: 'style',
  },
  {
    rel: 'stylesheet',
    href: tailwindStyleSheetUrl,
  },
]

// =============================================
// ROOT LOADER
// =============================================

export async function loader({
  request,
}: Route.LoaderArgs) {
  return data({
    requestInfo: {
      origin: getDomainUrl(request),
      path: new URL(request.url).pathname,
    },
    ENV: getEnv(),
  })
}

// =============================================
// INITIAL THEME
// Runs before the website is painted.
// =============================================

const themeScript = `
  (function () {
    var theme;

    try {
      theme = localStorage.getItem('tartique-theme');
    } catch (error) {}

    if (theme !== 'light' && theme !== 'dark') {
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }

    document.documentElement.setAttribute('data-theme', theme);
  })();
`

// =============================================
// DOCUMENT
// =============================================

function Document({
  children,
  env = {},
}: {
  children: React.ReactNode
  env?: Record<string, string | undefined>
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1"
        />

        <script
          dangerouslySetInnerHTML={{
            __html: themeScript,
          }}
        />

        <Meta />
        <Links />
      </head>

      <body className="min-h-svh bg-canvas text-ink font-body">
        {children}

        <script
          dangerouslySetInnerHTML={{
            __html: `window.ENV = ${JSON.stringify(env).replace(
              /</g,
              '\\u003c',
            )}`,
          }}
        />

        <ScrollRestoration />
        <Analytics />
      </body>
    </html>
  )
}

// =============================================
// GLOBAL LAYOUT
// =============================================

export function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  const loaderData =
    useLoaderData<typeof loader | null>()

  return (
    <Document env={loaderData?.ENV}>
      <div className="relative flex min-h-svh flex-col">

        {/* Temporary theme control.
            Will move into the Tartique header. */}

        <div
          className="
            fixed right-5 top-5 z-50
            sm:right-8 sm:top-8
          "
        >
          <ThemeToggle />
        </div>

        <main className="grow">
          {children}
        </main>

      </div>
    </Document>
  )
}

// =============================================
// APPLICATION
// =============================================

export default function App() {
  return <Outlet />
}

// =============================================
// ERROR BOUNDARY
// =============================================

export function ErrorBoundary() {
  const error = useRouteError()

  const status = isRouteErrorResponse(error)
    ? error.status
    : 500

  const notFound = status === 404

  return (
    <section
      className="
        relative flex min-h-svh items-center
        justify-center overflow-hidden
        bg-canvas px-6 text-center
      "
    >
      {/* Background typography */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute left-1/2
          top-1/2 -translate-x-1/2 -translate-y-1/2
          select-none font-display
          text-[45vw] leading-none text-ink/[0.035]
        "
      >
        {status}
      </span>

      <div className="relative z-10 max-w-xl">

        <span className="micro-label text-accent">
          Tartique — {status}
        </span>

        <h1
          className="
            mt-6 font-display text-5xl
            leading-none tracking-tight
            sm:text-7xl lg:text-8xl
          "
        >
          {notFound
            ? 'Beyond the frame.'
            : 'An unexpected moment.'}
        </h1>

        <p
          className="
            mx-auto mt-8 max-w-sm
            text-sm leading-relaxed text-muted
          "
        >
          {notFound
            ? "The page you're looking for is no longer part of our collection."
            : 'Something unexpected occurred. Please try again.'}
        </p>

        <Link
          to="/"
          className="
            group mt-10 inline-flex items-center
            gap-8 border-b border-ink pb-3
            micro-label
            transition-colors duration-300
            hover:border-accent hover:text-accent
          "
        >
          Return to Tartique

          <span
            className="
              text-base transition-transform
              duration-300 group-hover:translate-x-1
            "
          >
            ↗
          </span>
        </Link>

      </div>
    </section>
  )
}