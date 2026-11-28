import { useState } from 'react'

import { ProductCard } from '#app/components/products/product-card'

const categories = [
	{ label: 'All Watches', value: 'all' },
	{ label: 'Women', value: 'women' },
	{ label: 'Men', value: 'men' },
	{ label: 'Classic', value: 'classic' },
	{ label: 'Modern', value: 'modern' },
]

const sortOptions = [
	'Featured',
	'Newest',
	'Best Selling',
	'Price: Low to High',
	'Price: High to Low',
]

const mockProducts = [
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
	{
		id: 'selene-watch',
		slug: 'selene-watch',
		name: 'Selene Watch',
		material: 'Polished Steel',
		price: 29900,
		images: [
			'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1400&q=90',
		],
	},
	{
		id: 'monarch-watch',
		slug: 'monarch-watch',
		name: 'Monarch Watch',
		material: 'Brushed Steel',
		price: 34900,
		images: [
			'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1400&q=90',
		],
	},
	{
		id: 'vela-watch',
		slug: 'vela-watch',
		name: 'Vela Watch',
		material: 'Stainless Steel',
		price: 31500,
		images: [
			'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=1400&q=90',
		],
	},
	{
		id: 'nocturne-watch',
		slug: 'nocturne-watch',
		name: 'Nocturne Watch',
		material: 'Black Steel',
		price: 36500,
		images: [
			'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=1400&q=90',
		],
	},
	{
		id: 'lumen-watch',
		slug: 'lumen-watch',
		name: 'Lumen Watch',
		material: 'Polished Steel',
		price: 28900,
		images: [
			'https://images.unsplash.com/photo-1526045431048-f857369baa09?auto=format&fit=crop&w=1400&q=90',
		],
	},
	{
		id: 'atlas-watch',
		slug: 'atlas-watch',
		name: 'Atlas Watch',
		material: 'Brushed Steel',
		price: 37900,
		images: [
			'https://images.unsplash.com/photo-1594534475808-b18fc33b045e?auto=format&fit=crop&w=1400&q=90',
		],
	},
	{
		id: 'seraph-watch',
		slug: 'seraph-watch',
		name: 'Seraph Watch',
		material: 'Stainless Steel',
		price: 33900,
		images: [
			'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1400&q=90',
		],
	},
]

export function meta() {
	return [
		{
			title: 'Watches — Odyssey',
		},
		{
			name: 'description',
			content:
				'Explore Odyssey watches for women and men, designed around precision, proportion and timeless form.',
		},
	]
}

export default function Watches() {
	const [selectedCategory, setSelectedCategory] = useState('all')
	const [sortBy, setSortBy] = useState('Featured')
	const [sortOpen, setSortOpen] = useState(false)
	const [filterOpen, setFilterOpen] = useState(false)

	return (
		<>
			{/* PAGE INTRO */}
			<section className="bg-[#171715] px-6 pt-24 pb-20 sm:px-10 lg:px-16 lg:pt-32 lg:pb-28 xl:px-24">
				<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.24em] text-[#F3EEDF]/70 uppercase sm:text-[11px]">
						Odyssey
					</p>

					<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#F3EEDF] normal-case">
						Watches
					</h1>

					<p className="mt-12 max-w-[580px] text-center font-normal tracking-normal text-[#F3EEDF]/70">
						Timepieces shaped by restraint, proportion and a quiet sense of
						permanence.
					</p>

					<div className="mt-12 flex flex-wrap justify-center gap-x-7 gap-y-4">
						{categories.map((category) => (
							<button
								key={category.value}
								type="button"
								onClick={() => setSelectedCategory(category.value)}
								className={`border-b pb-1 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${
									selectedCategory === category.value
										? 'border-[#F3EEDF] text-[#F3EEDF]'
										: 'border-transparent text-[#F3EEDF]/50 hover:text-[#F3EEDF]'
								}`}
							>
								{category.label}
							</button>
						))}
					</div>
				</div>
			</section>

			{/* CONTROLS */}
			<section className="border-y border-[#171715]/10 bg-[#F8F5EC]">
				<div className="mx-auto flex max-w-[1700px] items-center justify-between gap-6 px-5 py-5 sm:px-8 lg:px-12">
					<div className="flex items-center gap-6">
						<button
							type="button"
							onClick={() => setFilterOpen(true)}
							className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
						>
							Filter
							<span className="text-sm">+</span>
						</button>

						<span className="hidden text-[11px] tracking-[0.08em] text-[#171715]/45 sm:block">
							{mockProducts.length} Watches
						</span>
					</div>

					<div className="relative">
						<button
							type="button"
							onClick={() => setSortOpen((current) => !current)}
							className="inline-flex items-center gap-3 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
						>
							Sort By: {sortBy}

							<span
								className={`transition-transform duration-300 ${
									sortOpen ? 'rotate-180' : ''
								}`}
							>
								⌄
							</span>
						</button>

						{sortOpen ? (
							<div className="absolute top-[calc(100%+20px)] right-0 z-30 min-w-[240px] border border-[#171715]/10 bg-[#F3EEDF] py-3 shadow-xl">
								{sortOptions.map((option) => (
									<button
										key={option}
										type="button"
										onClick={() => {
											setSortBy(option)
											setSortOpen(false)
										}}
										className={`block w-full px-5 py-3 text-left text-[11px] tracking-[0.08em] transition-colors ${
											sortBy === option
												? 'text-[#641E26]'
												: 'text-[#171715]/70 hover:text-[#171715]'
										}`}
									>
										{option}
									</button>
								))}
							</div>
						) : null}
					</div>
				</div>
			</section>

			{/* PRODUCTS */}
			<section className="bg-[#F3EEDF] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
				<div className="mx-auto max-w-[1700px]">
					<div className="grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
						{mockProducts.map((product) => (
							<ProductCard
								key={product.id}
								product={product}
							/>
						))}
					</div>

					<div className="mt-20 flex flex-col items-center">
						<p className="text-[11px] tracking-[0.08em] text-[#171715]/50">
							Showing {mockProducts.length} of {mockProducts.length} watches
						</p>

						<button
							type="button"
							className="mt-7 border border-[#171715] px-10 py-4 text-[10px] font-medium tracking-[0.18em] text-[#171715] uppercase transition-colors duration-300 hover:bg-[#171715] hover:text-[#F3EEDF]"
						>
							Load More
						</button>
					</div>
				</div>
			</section>

			{/* FILTER DRAWER */}
			{filterOpen ? (
				<div className="fixed inset-0 z-[100]">
					<button
						type="button"
						aria-label="Close filters"
						onClick={() => setFilterOpen(false)}
						className="absolute inset-0 bg-black/35"
					/>

					<aside className="absolute top-0 left-0 h-full w-full max-w-[430px] overflow-y-auto bg-[#F3EEDF] px-6 py-8 shadow-2xl sm:px-8">
						<div className="flex items-center justify-between border-b border-[#171715]/10 pb-6">
							<p className="text-[11px] font-medium tracking-[0.2em] text-[#171715] uppercase">
								Filter
							</p>

							<button
								type="button"
								onClick={() => setFilterOpen(false)}
								aria-label="Close filters"
								className="text-2xl leading-none text-[#171715]"
							>
								×
							</button>
						</div>

						<FilterSection
							title="For"
							options={['Women', 'Men', 'Unisex']}
						/>

						<FilterSection
							title="Style"
							options={['Classic', 'Modern', 'Minimal', 'Statement']}
						/>

						<FilterSection
							title="Material"
							options={[
								'Stainless Steel',
								'Polished Steel',
								'Brushed Steel',
								'Black Steel',
							]}
						/>

						<FilterSection
							title="Availability"
							options={['In Stock', 'Pre-order']}
						/>

						<div className="border-t border-[#171715]/10 pt-8">
							<p className="text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase">
								Price
							</p>

							<div className="mt-5 grid grid-cols-2 gap-3">
								<input
									type="text"
									placeholder="Min"
									className="border border-[#171715]/15 bg-transparent px-4 py-3 text-[12px] outline-none placeholder:text-[#171715]/35 focus:border-[#171715]"
								/>

								<input
									type="text"
									placeholder="Max"
									className="border border-[#171715]/15 bg-transparent px-4 py-3 text-[12px] outline-none placeholder:text-[#171715]/35 focus:border-[#171715]"
								/>
							</div>
						</div>

						<div className="sticky bottom-0 mt-10 flex gap-3 bg-[#F3EEDF] pt-5">
							<button
								type="button"
								className="flex-1 border border-[#171715] px-5 py-4 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
							>
								Clear All
							</button>

							<button
								type="button"
								onClick={() => setFilterOpen(false)}
								className="flex-1 bg-[#171715] px-5 py-4 text-[10px] font-medium tracking-[0.17em] text-[#F3EEDF] uppercase"
							>
								Show Watches
							</button>
						</div>
					</aside>
				</div>
			) : null}
		</>
	)
}

function FilterSection({
	title,
	options,
}: {
	title: string
	options: string[]
}) {
	return (
		<div className="border-b border-[#171715]/10 py-8">
			<p className="text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase">
				{title}
			</p>

			<div className="mt-5 flex flex-col gap-4">
				{options.map((option) => (
					<label
						key={option}
						className="flex cursor-pointer items-center justify-between gap-4"
					>
						<span className="text-[13px] text-[#171715]/70">
							{option}
						</span>

						<input
							type="checkbox"
							className="size-4 accent-[#641E26]"
						/>
					</label>
				))}
			</div>
		</div>
	)
}