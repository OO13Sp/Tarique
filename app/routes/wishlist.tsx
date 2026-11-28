import { Link } from 'react-router'

import { ProductCard } from '#app/components/products/product-card'

const wishlistProducts = [
	{
		id: 'luna-ring',
		slug: 'luna-ring',
		name: 'Luna Ring',
		material: 'Sterling Silver',
		price: 14900,
		images: [
			'https://images.unsplash.com/photo-1603561596112-db1d3147b12b?auto=format&fit=crop&w=1400&q=90',
		],
	},
	{
		id: 'elan-bracelet',
		slug: 'elan-bracelet',
		name: 'Élan Bracelet',
		material: 'Sterling Silver',
		price: 18900,
		images: [
			'https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=1400&q=90',
		],
	},
	{
		id: 'noir-signet',
		slug: 'noir-signet',
		name: 'Noir Signet',
		material: 'Sterling Silver',
		price: 21500,
		images: [
			'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=90',
		],
	},
	{
		id: 'aurelius-watch',
		slug: 'aurelius-watch',
		name: 'Aurelius Watch',
		material: 'Stainless Steel',
		price: 32500,
		images: [
			'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1400&q=90',
		],
	},
]

export function meta() {
	return [
		{
			title: 'Wishlist — Odyssey',
		},
		{
			name: 'description',
			content: 'View your saved jewelry and watches from Odyssey.',
		},
	]
}

export default function Wishlist() {
	const hasItems = wishlistProducts.length > 0

	return (
		<>
			{/* =========================================================
			    PAGE INTRO
			========================================================= */}

			<section className="bg-[#F3EEDF] px-6 pt-24 pb-20 sm:px-10 lg:px-16 lg:pt-32 lg:pb-28 xl:px-24">
				<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
						Odyssey
					</p>

					<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#171715] normal-case">
						Wishlist
					</h1>

					<p className="mt-12 max-w-[560px] text-center font-normal tracking-normal text-[#171715]/70">
						A place for the pieces you want to return to.
					</p>
				</div>
			</section>

			{/* =========================================================
			    WISHLIST CONTENT
			========================================================= */}

			{hasItems ? (
				<section className="bg-[#F8F5EC] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
					<div className="mx-auto max-w-[1700px]">
						<div className="mb-12 flex items-end justify-between gap-6 border-b border-[#171715]/10 pb-7">
							<div>
								<p className="text-[10px] font-medium tracking-[0.2em] text-[#641E26] uppercase">
									Saved Pieces
								</p>

								<h2 className="mt-4 font-normal tracking-[-0.025em] text-[#171715]">
									Your Selection
								</h2>
							</div>

							<span className="text-[11px] tracking-[0.08em] text-[#171715]/45">
								{wishlistProducts.length} Pieces
							</span>
						</div>

						<div className="grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
							{wishlistProducts.map((product) => (
								<ProductCard
									key={product.id}
									product={product}
								/>
							))}
						</div>

						<div className="mt-20 flex justify-center">
							<Link
								to="/shop"
								className="inline-flex items-center gap-3 border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
							>
								Continue Shopping
								<span>→</span>
							</Link>
						</div>
					</div>
				</section>
			) : (
				/* =====================================================
				    EMPTY STATE
				===================================================== */

				<section className="bg-[#F8F5EC] px-6 py-32 sm:px-10 lg:py-44">
					<div className="mx-auto flex max-w-[800px] flex-col items-center text-center">
						<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
							Your Wishlist
						</p>

						<h2 className="mt-6 max-w-[650px] font-normal tracking-[-0.025em] text-[#171715]">
							Nothing saved yet.
						</h2>

						<p className="mt-10 max-w-[520px] font-normal tracking-normal text-[#171715]/70">
							Save the pieces that catch your attention and return to them
							whenever you are ready.
						</p>

						<Link
							to="/shop"
							className="mt-10 bg-[#171715] px-9 py-4 text-[10px] font-medium tracking-[0.18em] text-[#F3EEDF] uppercase transition-colors duration-300 hover:bg-[#641E26]"
						>
							Explore Jewelry
						</Link>
					</div>
				</section>
			)}

			{/* =========================================================
			    DISCOVERY CTA
			========================================================= */}

			<section className="bg-[#641E26] px-6 py-28 sm:px-10 lg:py-36">
				<div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.22em] text-white uppercase">
						Keep Discovering
					</p>

					<h2 className="mt-6 max-w-[760px] font-normal tracking-[-0.025em] text-white">
						Find another piece worth saving.
					</h2>

					<div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4">
						<Link
							to="/women"
							className="border-b border-white pb-1 text-[10px] font-medium tracking-[0.17em] text-white uppercase"
						>
							Women
						</Link>

						<Link
							to="/men"
							className="border-b border-white pb-1 text-[10px] font-medium tracking-[0.17em] text-white uppercase"
						>
							Men
						</Link>

						<Link
							to="/watches"
							className="border-b border-white pb-1 text-[10px] font-medium tracking-[0.17em] text-white uppercase"
						>
							Watches
						</Link>
					</div>
				</div>
			</section>
		</>
	)
}