import {
	data,
	Link,
	Links,
	Meta,
	NavLink,
	Outlet,
	ScrollRestoration,
	useLoaderData,
} from 'react-router'

import type { Route } from './+types/root'
import faviconAssetUrl from './assets/favicons/favicon.svg'
import tailwindStyleSheetUrl from './styles/tailwind.css?url'
import { getEnv } from './utils/env.server'
import { getDomainUrl } from './utils/misc'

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
		rel: 'stylesheet',
		href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@300;400;500;600&display=swap',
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

export async function loader({ request }: Route.LoaderArgs) {
	return data({
		requestInfo: {
			origin: getDomainUrl(request),
			path: new URL(request.url).pathname,
		},
		ENV: getEnv(),
	})
}

function Document({
	children,
	env = {},
}: {
	children: React.ReactNode
	env?: Record<string, string | undefined>
}) {
	return (
		<html lang="en">
			<head>
				<meta charSet="utf-8" />
				<meta
					name="viewport"
					content="width=device-width, initial-scale=1"
				/>

				<Meta />
				<Links />
			</head>

			<body className="min-h-svh bg-[#F3EEDF] text-[#171715]">
				{children}

				<script
					dangerouslySetInnerHTML={{
						__html: `window.ENV = ${JSON.stringify(env)}`,
					}}
				/>

				<ScrollRestoration />
			</body>
		</html>
	)
}

const navigation = [
	{ label: 'Shop', href: '/shop' },
	{ label: 'Women', href: '/women' },
	{ label: 'Men', href: '/men' },
	{ label: 'Collections', href: '/collections' },
	{ label: 'Watches', href: '/watches' },
	{ label: 'Gifts', href: '/gifts' },
]

function Header() {
	return (
		<>
			<div className="flex h-8 items-center justify-center bg-[#171715] px-4 text-center text-[10px] font-medium tracking-[0.16em] text-[#F3EEDF] uppercase">
				Complimentary delivery on selected orders
			</div>

			 
				<div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 lg:px-12">
					<nav className="hidden items-center gap-7 lg:flex">
						{navigation.map((item) => (
							<NavLink
								key={item.href}
								to={item.href}
								className={({ isActive }) =>
									`relative text-[11px] font-medium tracking-[0.13em] uppercase transition-opacity duration-300 hover:opacity-50 ${
										isActive ? 'text-[#641E26]' : ''
									}`
								}
							>
								{item.label}
							</NavLink>
						))}
					</nav>

					<button
						type="button"
						className="justify-self-start text-[11px] tracking-[0.14em] uppercase lg:hidden"
						aria-label="Open menu"
					>
						Menu
					</button>

					<Link
						to="/"
						className="justify-self-center font-[var(--font-display)] text-[27px] font-medium tracking-[0.12em] uppercase"
					>
						Odyssey
					</Link>

					<div className="flex items-center justify-end gap-5">
						<Link
							to="/search"
							className="hidden text-[10px] tracking-[0.14em] uppercase sm:block"
						>
							Search
						</Link>

						<Link
							to="/account"
							className="hidden text-[10px] tracking-[0.14em] uppercase md:block"
						>
							Account
						</Link>

						<Link
							to="/wishlist"
							className="hidden text-[10px] tracking-[0.14em] uppercase md:block"
						>
							Wishlist
						</Link>

						<Link
							to="/bag"
							className="text-[10px] tracking-[0.14em] uppercase"
						>
							Bag (0)
						</Link>
					</div>
				</div>
			 
		</>
	)
}

function Footer() {
	return (
		 
			<div className="mx-auto max-w-[1600px]">
				<div className="grid gap-14 border-b border-[#F3EEDF]/20 pb-20 md:grid-cols-2 lg:grid-cols-4">
					<div>
						<p className="font-[var(--font-display)] text-4xl text-[#F3EEDF]">
							Odyssey
						</p>

						<p className="mt-5 max-w-xs text-sm leading-6 text-[#F3EEDF]/60">
							Contemporary silver jewelry and watches, designed with permanence
							in mind.
						</p>
					</div>

					<div>
						<p className="ui-label text-[#F3EEDF]">Shop</p>

						<div className="mt-6 flex flex-col gap-3 text-sm text-[#F3EEDF]/65">
							<Link to="/women">Women</Link>
							<Link to="/men">Men</Link>
							<Link to="/shop">Jewelry</Link>
							<Link to="/watches">Watches</Link>
							<Link to="/new-arrivals">New Arrivals</Link>
						</div>
					</div>

					<div>
						<p className="ui-label text-[#F3EEDF]">Customer Care</p>

						<div className="mt-6 flex flex-col gap-3 text-sm text-[#F3EEDF]/65">
							<Link to="/contact">Contact</Link>
							<Link to="/shipping">Shipping & Delivery</Link>
							<Link to="/returns">Returns</Link>
							<Link to="/size-guide">Size Guide</Link>
							<Link to="/care">Jewelry Care</Link>
						</div>
					</div>

					<div>
						<p className="ui-label text-[#F3EEDF]">Private Access</p>

						<p className="mt-6 max-w-sm text-sm leading-6 text-[#F3EEDF]/60">
							Discover new collections, private releases and stories from our
							house.
						</p>

						<form className="mt-6 flex border-b border-[#F3EEDF]/40 pb-3">
							<input
								type="email"
								placeholder="Email address"
								aria-label="Email address"
								className="min-w-0 flex-1 bg-transparent text-sm text-[#F3EEDF] outline-none placeholder:text-[#F3EEDF]/40"
							/>

							<button
								type="submit"
								className="text-sm text-[#F3EEDF]"
								aria-label="Subscribe"
							>
								→
							</button>
						</form>
					</div>
				</div>

				<div className="flex flex-col gap-5 pt-8 text-[10px] tracking-[0.12em] text-[#F3EEDF]/45 uppercase sm:flex-row sm:items-center sm:justify-between">
					<p>© {new Date().getFullYear()} Odyssey. All rights reserved.</p>

					<div className="flex gap-5">
						<Link to="/privacy">Privacy</Link>
						<Link to="/terms">Terms</Link>
						<Link to="/cookies">Cookies</Link>
					</div>
				</div>
			</div>
		 
	)
}

export function Layout({ children }: { children: React.ReactNode }) {
	const loaderData = useLoaderData<typeof loader | null>()

	return (
		<Document env={loaderData?.ENV}>
			<div className="flex min-h-svh flex-col">
			 

				<main className="grow">{children}</main>

			 
			</div>
		</Document>
	)
}

export default function App() {
	return <Outlet />
}

export function ErrorBoundary() {
	return (
		<section className="flex min-h-[70svh] items-center justify-center bg-[#F3EEDF] px-6 text-center">
			<div>
				<span className="eyebrow text-[#641E26]">404</span>

				<h1 className="mt-5">Page Not Found</h1>

				<p className="mx-auto mt-6 max-w-md">
					The page you're looking for doesn't appear to exist.
				</p>

				<Link
					to="/"
					className="mt-8 inline-flex border-b border-[#171715] pb-1 text-xs tracking-[0.16em] uppercase"
				>
					Return Home
				</Link>
			</div>
		</section>
	)
}