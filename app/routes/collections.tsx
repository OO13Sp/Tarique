import { Link } from 'react-router'

const collections = [
	{
		name: 'The Silver Edit',
		description:
			'A focused selection of polished silver pieces designed for everyday wear.',
		href: '/collections/silver-edit',
		image:
			'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1800&q=90',
	},
	{
		name: 'Quiet Forms',
		description:
			'Soft lines, restrained shapes and minimal pieces made to feel effortless.',
		href: '/collections/quiet-forms',
		image:
			'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1800&q=90',
	},
	{
		name: 'For Him',
		description:
			'Sculpted rings, cuffs, chains and pendants defined by stronger proportions.',
		href: '/collections/for-him',
		image:
			'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=1800&q=90',
	},
	{
		name: 'After Dark',
		description:
			'Statement pieces with a darker, sharper and more architectural character.',
		href: '/collections/after-dark',
		image:
			'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=1800&q=90',
	},
]

export function meta() {
	return [
		{
			title: 'Collections — Odyssey',
		},
		{
			name: 'description',
			content:
				'Explore curated jewelry collections from Odyssey.',
		},
	]
}

export default function Collections() {
	return (
		<>
			{/* PAGE INTRO */}
			<section className="bg-[#F3EEDF] px-6 pt-24 pb-24 sm:px-10 lg:px-16 lg:pt-32 lg:pb-36 xl:px-24">
				<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
						Odyssey
					</p>

					<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#171715] normal-case">
						Collections
					</h1>

					<p className="mt-12 max-w-[600px] text-center font-normal tracking-normal text-[#171715]/70">
						Curated expressions of silver, each shaped around a distinct mood,
						form and way of wearing.
					</p>
				</div>
			</section>

			{/* COLLECTION GRID */}
			<section className="bg-[#F8F5EC] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
				<div className="mx-auto grid max-w-[1700px] gap-6 lg:grid-cols-2">
					{collections.map((collection) => (
						<Link
							key={collection.name}
							to={collection.href}
							className="group"
						>
							<div className="relative min-h-[620px] overflow-hidden lg:min-h-[760px]">
								<img
									src={collection.image}
									alt={collection.name}
									className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.025]"
								/>

								<div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

								<div className="absolute right-0 bottom-0 left-0 p-7 sm:p-10 lg:p-12">
									<h2 className="max-w-[9ch] font-normal tracking-[-0.025em] text-white">
										{collection.name}
									</h2>

									<p className="mt-6 max-w-[470px] font-normal tracking-normal text-white/75">
										{collection.description}
									</p>

									<span className="mt-8 inline-flex items-center gap-3 border-b border-white pb-1 text-[10px] font-medium tracking-[0.17em] text-white uppercase">
										Discover Collection
										<span>→</span>
									</span>
								</div>
							</div>
						</Link>
					))}
				</div>
			</section>

			{/* CENTERED STATEMENT */}
			<section className="bg-[#F3EEDF] px-6 py-28 sm:px-10 lg:py-40">
				<div className="mx-auto flex max-w-[950px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
						The Odyssey Edit
					</p>

					<h2 className="mt-6 max-w-[800px] font-normal tracking-[-0.025em] text-[#171715]">
						Different expressions. One point of view.
					</h2>

					<p className="mt-10 max-w-[580px] font-normal tracking-normal text-[#171715]/70">
						Each collection is built around proportion, material and a distinct
						sense of character.
					</p>

					<Link
						to="/shop"
						className="mt-10 inline-flex items-center gap-3 border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
					>
						Shop All Jewelry
						<span>→</span>
					</Link>
				</div>
			</section>
		</>
	)
}