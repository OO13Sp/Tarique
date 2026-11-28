import { Link } from 'react-router'

const giftCategories = [
	{
		name: 'For Her',
		href: '/gifts/her',
		image:
			'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1800&q=90',
	},
	{
		name: 'For Him',
		href: '/gifts/him',
		image:
			'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=1800&q=90',
	},
]

const priceGuides = [
	{
		label: 'Under ৳15,000',
		href: '/gifts?max=15000',
	},
	{
		label: 'Under ৳25,000',
		href: '/gifts?max=25000',
	},
	{
		label: 'Under ৳40,000',
		href: '/gifts?max=40000',
	},
]

const mostGifted = [
	{
		name: 'Luna Ring',
		material: 'Sterling Silver',
		price: '৳14,900',
		href: '/products/luna-ring',
		image:
			'https://images.unsplash.com/photo-1603561596112-db1d3147b12b?auto=format&fit=crop&w=1400&q=90',
	},
	{
		name: 'Élan Bracelet',
		material: 'Sterling Silver',
		price: '৳18,900',
		href: '/products/elan-bracelet',
		image:
			'https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=1400&q=90',
	},
	{
		name: 'Serein Pendant',
		material: 'Sterling Silver',
		price: '৳16,900',
		href: '/products/serein-pendant',
		image:
			'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1400&q=90',
	},
	{
		name: 'Noir Signet',
		material: 'Sterling Silver',
		price: '৳21,500',
		href: '/products/noir-signet',
		image:
			'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=90',
	},
]

export function meta() {
	return [
		{
			title: 'Gifts — Odyssey',
		},
		{
			name: 'description',
			content:
				'Discover jewelry gifts from Odyssey for women and men, including rings, bracelets, pendants and more.',
		},
	]
}

export default function Gifts() {
	return (
		<>
			{/* HERO */}
			<section className="bg-[#F3EEDF] px-6 pt-24 pb-24 sm:px-10 lg:px-16 lg:pt-32 lg:pb-36 xl:px-24">
				<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
						The Art of Giving
					</p>

					<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#171715] normal-case">
						Gifts
					</h1>

					<p className="mt-12 max-w-[600px] text-center font-normal tracking-normal text-[#171715]/70">
						Pieces chosen to mark the moments that matter, from everyday
						gestures to the occasions worth remembering.
					</p>
				</div>
			</section>

			{/* FOR HER / FOR HIM */}
			<section className="bg-[#F8F5EC] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
				<div className="mx-auto grid max-w-[1700px] gap-5 lg:grid-cols-2">
					{giftCategories.map((category) => (
						<Link
							key={category.name}
							to={category.href}
							className="group relative min-h-[600px] overflow-hidden lg:min-h-[760px]"
						>
							<img
								src={category.image}
								alt={category.name}
								className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.025]"
							/>

							<div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

							<div className="absolute right-0 bottom-0 left-0 p-7 sm:p-10 lg:p-12">
								<h2 className="font-normal tracking-[-0.025em] text-white">
									{category.name}
								</h2>

								<span className="mt-7 inline-flex items-center gap-3 border-b border-white pb-1 text-[10px] font-medium tracking-[0.17em] text-white uppercase">
									Discover Gifts
									<span>→</span>
								</span>
							</div>
						</Link>
					))}
				</div>
			</section>

			{/* SHOP BY PRICE */}
			<section className="bg-[#F3EEDF] px-6 py-28 sm:px-10 lg:px-16 lg:py-40 xl:px-24">
				<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
						Gift Guide
					</p>

					<h2 className="mt-6 max-w-[800px] font-normal tracking-[-0.025em] text-[#171715]">
						Find something within your range.
					</h2>

					<div className="mt-14 grid w-full max-w-[900px] gap-3 sm:grid-cols-3">
						{priceGuides.map((guide) => (
							<Link
								key={guide.label}
								to={guide.href}
								className="border border-[#171715]/20 px-6 py-7 text-[11px] font-medium tracking-[0.17em] text-[#171715] uppercase transition-colors duration-300 hover:border-[#171715] hover:bg-[#171715] hover:text-[#F3EEDF]"
							>
								{guide.label}
							</Link>
						))}
					</div>
				</div>
			</section>

			{/* MOST GIFTED */}
			<section className="bg-[#F8F5EC] px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
				<div className="mx-auto max-w-[1700px]">
					<div className="mb-14 text-center">
						<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
							Most Gifted
						</p>

						<h2 className="mt-5 font-normal tracking-[-0.025em] text-[#171715]">
							Pieces people keep choosing.
						</h2>
					</div>

					<div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
						{mostGifted.map((product) => (
							<Link
								key={product.name}
								to={product.href}
								className="group block"
							>
								<div className="aspect-[4/5] overflow-hidden bg-[#E9E3D4]">
									<img
										src={product.image}
										alt={product.name}
										className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.025]"
									/>
								</div>

								<div className="pt-5">
									<p className="font-[var(--font-display)] text-[1.3rem] font-medium tracking-[-0.01em] text-[#171715]">
										{product.name}
									</p>

									<div className="mt-2 flex items-center justify-between gap-4">
										<span className="text-[12px] tracking-normal text-[#171715]/60">
											{product.material}
										</span>

										<span className="text-[13px] tracking-normal text-[#171715]">
											{product.price}
										</span>
									</div>
								</div>
							</Link>
						))}
					</div>
				</div>
			</section>

			{/* GIFT PACKAGING */}
			<section className="grid bg-[#641E26] lg:grid-cols-2">
				<div className="flex min-h-[560px] items-center px-7 py-24 sm:px-12 lg:min-h-[680px] lg:px-20 xl:px-28">
					<div className="max-w-[520px]">
						<p className="text-[10px] font-medium tracking-[0.22em] text-white uppercase">
							Gift Presentation
						</p>

						<h2 className="mt-5 max-w-[9ch] font-normal tracking-[-0.025em] text-white">
							Part of the gift begins before it is opened.
						</h2>

						<p className="mt-9 max-w-[440px] font-normal tracking-normal text-white/75">
							Each piece can be presented in Odyssey packaging, ready to give
							from the moment it arrives.
						</p>

						<Link
							to="/contact"
							className="mt-10 inline-flex items-center gap-3 border-b border-white pb-1 text-[10px] font-medium tracking-[0.17em] text-white uppercase"
						>
							Ask About Gifting
							<span>→</span>
						</Link>
					</div>
				</div>

				<div className="min-h-[560px] lg:min-h-[680px]">
					<img
						src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1800&q=90"
						alt="Odyssey gift packaging"
						className="h-full w-full object-cover"
					/>
				</div>
			</section>

			{/* FINAL CTA */}
			<section className="bg-[#F3EEDF] px-6 py-28 sm:px-10 lg:py-40">
				<div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
						Not Sure Where to Begin?
					</p>

					<h2 className="mt-6 max-w-[760px] font-normal tracking-[-0.025em] text-[#171715]">
						Find the piece that feels right.
					</h2>

					<p className="mt-10 max-w-[560px] font-normal tracking-normal text-[#171715]/70">
						Explore the full collection or browse jewelry made for her and for
						him.
					</p>

					<div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4">
						<Link
							to="/women"
							className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
						>
							Shop Women
						</Link>

						<Link
							to="/men"
							className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
						>
							Shop Men
						</Link>

						<Link
							to="/shop"
							className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
						>
							Shop All
						</Link>
					</div>
				</div>
			</section>
		</>
	)
}