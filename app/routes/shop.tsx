import { useState } from 'react'
import { Link } from 'react-router'

import { ProductCard } from '#app/components//products/product-card'

const categories = [
	{ label: 'All Jewelry', value: 'all' },
	{ label: 'Rings', value: 'rings' },
	{ label: 'Necklaces', value: 'necklaces' },
	{ label: 'Bracelets', value: 'bracelets' },
	{ label: 'Earrings', value: 'earrings' },
	{ label: 'Chains', value: 'chains' },
	{ label: 'Pendants', value: 'pendants' },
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
		id: 'serein-pendant',
		slug: 'serein-pendant',
		name: 'Serein Pendant',
		material: 'Sterling Silver',
		price: 16900,
		images: [
			'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1400&q=90',
		],
	},
	{
		id: 'amara-hoops',
		slug: 'amara-hoops',
		name: 'Amara Hoops',
		material: 'Polished Silver',
		price: 12900,
		images: [
			'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1400&q=90',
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
		id: 'ligne-chain',
		slug: 'ligne-chain',
		name: 'Ligne Chain',
		material: '925 Silver',
		price: 23900,
		images: [
			'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1400&q=90',
		],
	},
	{
		id: 'form-cuff',
		slug: 'form-cuff',
		name: 'Form Cuff',
		material: 'Brushed Silver',
		price: 20500,
		images: [
			'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1400&q=90',
		],
	},
	{
		id: 'sera-earrings',
		slug: 'sera-earrings',
		name: 'Sera Earrings',
		material: 'Polished Silver',
		price: 13500,
		images: [
			'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1400&q=90',
		],
	},
]

export function meta() {
	return [
		{
			title: 'Shop Jewelry — Odyssey',
		},
		{
			name: 'description',
			content:
				'Explore rings, necklaces, bracelets, earrings and more from Odyssey.',
		},
	]
}

export default function Shop() {
	const [selectedCategory, setSelectedCategory] = useState('all')
	const [sortBy, setSortBy] = useState('Featured')
	const [filterOpen, setFilterOpen] = useState(false)
	const [sortOpen, setSortOpen] = useState(false)

	return (
		<>
			{/* =========================================================
			    SHOP HERO
			========================================================= */}

			<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
	<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
		Odyssey
	</p>

	<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#171715] normal-case">
	Jewelry  
</h1>

	<p className="mt-12 max-w-[560px] text-center font-normal tracking-normal text-[#171715]/70">
		Explore silver pieces designed around simplicity, proportion and
		everyday permanence. Jewelry
	</p>

	<div className="mt-12 flex flex-wrap justify-center gap-x-7 gap-y-4">
		{categories.map((category) => (
			<button
				key={category.value}
				type="button"
				onClick={() => setSelectedCategory(category.value)}
				className={`border-b pb-1 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${
					selectedCategory === category.value
						? 'border-[#641E26] text-[#641E26]'
						: 'border-transparent text-[#171715]/60 hover:text-[#171715]'
				}`}
			>
				{category.label}
			</button>
		))}
	</div>
</div>

			{/* =========================================================
			    SHOP CONTROLS
			========================================================= */}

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
							{mockProducts.length} Pieces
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

			{/* =========================================================
			    PRODUCT GRID
			========================================================= */}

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
							Showing {mockProducts.length} of {mockProducts.length} pieces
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

			{/* =========================================================
			    EDITORIAL BREAK
			========================================================= */}

			 

			{/* =========================================================
			    FILTER DRAWER
			========================================================= */}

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
								className="text-2xl leading-none text-[#171715]"
							>
								×
							</button>
						</div>

						<FilterSection
							title="Category"
							options={[
								'Rings',
								'Necklaces',
								'Bracelets',
								'Earrings',
								'Chains',
								'Pendants',
							]}
						/>

						<FilterSection
							title="For"
							options={['Women', 'Men', 'Unisex']}
						/>

						<FilterSection
							title="Material"
							options={[
								'Sterling Silver',
								'925 Silver',
								'Polished Silver',
								'Brushed Silver',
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
								Show Products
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