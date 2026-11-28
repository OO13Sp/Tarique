import { useState } from 'react'
import { Link } from 'react-router'

import { ProductCard } from '#app/components/products/product-card'

const popularSearches = [
	'Rings',
	'Necklaces',
	'Bracelets',
	'Earrings',
	'Watches',
	'Gifts',
]

const mockResults = [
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
		id: 'mira-necklace',
		slug: 'mira-necklace',
		name: 'Mira Necklace',
		material: '925 Silver',
		price: 22500,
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
			title: 'Search — Odyssey',
		},
		{
			name: 'description',
			content: 'Search jewelry, watches and collections from Odyssey.',
		},
	]
}

export default function Search() {
	const [query, setQuery] = useState('')
	const [submittedQuery, setSubmittedQuery] = useState('')

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault()

		const value = query.trim()

		if (!value) return

		setSubmittedQuery(value)
	}

	function handlePopularSearch(value: string) {
		setQuery(value)
		setSubmittedQuery(value)
	}

	return (
		<>
			{/* =========================================================
			    SEARCH HERO
			========================================================= */}

			<section className="bg-[#F3EEDF] px-6 pt-24 pb-20 sm:px-10 lg:px-16 lg:pt-32 lg:pb-28 xl:px-24">
				<div className="mx-auto flex max-w-[1050px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
						Odyssey
					</p>

					<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#171715] normal-case">
						Search
					</h1>

					<p className="mt-12 max-w-[560px] text-center font-normal tracking-normal text-[#171715]/70">
						Find jewelry, watches and pieces from across the Odyssey
						collection.
					</p>

					<form
						onSubmit={handleSubmit}
						className="mt-14 flex w-full max-w-[760px] items-center border-b border-[#171715]"
					>
						<input
							type="search"
							value={query}
							onChange={(event) => setQuery(event.target.value)}
							placeholder="What are you looking for?"
							autoComplete="off"
							className="min-w-0 flex-1 bg-transparent py-5 pr-5 text-[16px] tracking-normal text-[#171715] outline-none placeholder:text-[#171715]/35"
						/>

						<button
							type="submit"
							aria-label="Search"
							className="flex size-12 shrink-0 items-center justify-center text-xl text-[#171715] transition-transform duration-300 hover:translate-x-1"
						>
							→
						</button>
					</form>

					{/* POPULAR SEARCHES */}

					<div className="mt-10">
						<p className="text-[9px] font-medium tracking-[0.2em] text-[#171715]/45 uppercase">
							Popular Searches
						</p>

						<div className="mt-5 flex flex-wrap justify-center gap-x-7 gap-y-4">
							{popularSearches.map((item) => (
								<button
									key={item}
									type="button"
									onClick={() => handlePopularSearch(item)}
									className="border-b border-transparent pb-1 text-[10px] font-medium tracking-[0.14em] text-[#171715]/65 uppercase transition-colors duration-300 hover:border-[#171715] hover:text-[#171715]"
								>
									{item}
								</button>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* =========================================================
			    SEARCH RESULTS
			========================================================= */}

			{submittedQuery ? (
				<section className="bg-[#F8F5EC] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
					<div className="mx-auto max-w-[1700px]">
						<div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#171715]/10 pb-7 sm:flex-row sm:items-end">
							<div>
								<p className="text-[10px] font-medium tracking-[0.2em] text-[#641E26] uppercase">
									Search Results
								</p>

								<h2 className="mt-4 font-normal tracking-[-0.025em] text-[#171715]">
									“{submittedQuery}”
								</h2>
							</div>

							<p className="text-[11px] tracking-[0.08em] text-[#171715]/45">
								{mockResults.length} Results
							</p>
						</div>

						<div className="grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
							{mockResults.map((product) => (
								<ProductCard
									key={product.id}
									product={product}
								/>
							))}
						</div>
					</div>
				</section>
			) : (
				/* =====================================================
				    INITIAL SEARCH STATE
				===================================================== */

				<section className="bg-[#F8F5EC] px-6 py-28 sm:px-10 lg:py-40">
					<div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
						<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
							Explore
						</p>

						<h2 className="mt-6 max-w-[700px] font-normal tracking-[-0.025em] text-[#171715]">
							Discover something worth keeping.
						</h2>

						<div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-5">
							<Link
								to="/women"
								className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
							>
								Women
							</Link>

							<Link
								to="/men"
								className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
							>
								Men
							</Link>

							<Link
								to="/watches"
								className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
							>
								Watches
							</Link>

							<Link
								to="/collections"
								className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
							>
								Collections
							</Link>
						</div>
					</div>
				</section>
			)}
		</>
	)
}