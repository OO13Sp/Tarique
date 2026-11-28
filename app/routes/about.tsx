import { Link } from 'react-router'

export function meta() {
	return [
		{
			title: 'About — Odyssey',
		},
		{
			name: 'description',
			content:
				'Discover the story, philosophy and design approach behind Odyssey.',
		},
	]
}

export default function About() {
	return (
		<>
			{/* HERO */}
			<section className="bg-[#F3EEDF] px-6 pt-24 pb-24 sm:px-10 lg:px-16 lg:pt-32 lg:pb-36 xl:px-24">
				<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
						Our House
					</p>

					<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#171715] normal-case">
						About Odyssey
					</h1>

					<p className="mt-12 max-w-[650px] text-center font-normal tracking-normal text-[#171715]/70">
						Odyssey is built around silver, proportion and the belief that the
						pieces we wear should become part of how we remember our lives.
					</p>
				</div>
			</section>

			{/* IMAGE / STORY */}
			<section className="grid bg-[#F8F5EC] lg:grid-cols-2">
				<div className="min-h-[580px] lg:min-h-[760px]">
					<img
						src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1800&q=90"
						alt="Odyssey silver jewelry"
						className="h-full w-full object-cover"
					/>
				</div>

				<div className="flex items-center px-7 py-24 sm:px-12 lg:px-20 xl:px-28">
					<div className="max-w-[540px]">
						<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
							Our Beginning
						</p>

						<h2 className="mt-5 max-w-[10ch] font-normal tracking-[-0.025em] text-[#171715]">
							Designed to stay with you.
						</h2>

						<p className="mt-9 max-w-[460px] font-normal tracking-normal text-[#171715]/70">
							Odyssey began with a simple idea: jewelry should feel personal
							without needing to feel excessive. Every piece is shaped around
							clarity, proportion and the character that comes from being worn
							again and again.
						</p>

						<p className="mt-6 max-w-[460px] font-normal tracking-normal text-[#171715]/70">
							We focus on silver because of its honesty. It changes with time,
							reflects the life around it and becomes more individual the longer
							it is worn.
						</p>
					</div>
				</div>
			</section>

			{/* PHILOSOPHY */}
			<section className="bg-[#F3EEDF] px-6 py-28 sm:px-10 lg:px-16 lg:py-40">
				<div className="mx-auto flex max-w-[980px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
						Our Point of View
					</p>

					<h2 className="mt-6 max-w-[850px] font-normal tracking-[-0.025em] text-[#171715]">
						We design for permanence, not noise.
					</h2>

					<p className="mt-10 max-w-[620px] font-normal tracking-normal text-[#171715]/70">
						The strongest pieces do not need to demand attention. They earn it
						through proportion, material and the way they become part of your
						everyday.
					</p>
				</div>
			</section>

			{/* THREE PRINCIPLES */}
			<section className="bg-[#F8F5EC] px-6 py-24 sm:px-10 lg:px-16 lg:py-32 xl:px-24">
				<div className="mx-auto grid max-w-[1500px] gap-12 md:grid-cols-3 md:gap-8">
					<Principle
						number="01"
						title="Material"
						body="Silver is at the center of the collection for its strength, adaptability and ability to develop character over time."
					/>

					<Principle
						number="02"
						title="Proportion"
						body="Each design begins with balance. The relationship between scale, weight and form matters more than decoration."
					/>

					<Principle
						number="03"
						title="Wear"
						body="Jewelry only becomes complete when it is worn. Our pieces are designed to live with you, not sit apart from you."
					/>
				</div>
			</section>

			{/* MEN / WOMEN VISUAL */}
			<section className="bg-[#F3EEDF] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
				<div className="mx-auto grid max-w-[1700px] gap-5 lg:grid-cols-2">
					<Link
						to="/women"
						className="group relative min-h-[580px] overflow-hidden lg:min-h-[720px]"
					>
						<img
							src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1800&q=90"
							alt="Odyssey women's jewelry"
							className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.025]"
						/>

						<div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

						<div className="absolute right-0 bottom-0 left-0 p-7 sm:p-10 lg:p-12">
							<p className="text-[10px] font-medium tracking-[0.22em] text-white uppercase">
								For Her
							</p>

							<h2 className="mt-4 font-normal tracking-[-0.025em] text-white">
								Quietly Unforgettable.
							</h2>

							<span className="mt-7 inline-flex items-center gap-3 border-b border-white pb-1 text-[10px] font-medium tracking-[0.17em] text-white uppercase">
								Discover Women
								<span>→</span>
							</span>
						</div>
					</Link>

					<Link
						to="/men"
						className="group relative min-h-[580px] overflow-hidden lg:min-h-[720px]"
					>
						<img
							src="https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=1800&q=90"
							alt="Odyssey men's jewelry"
							className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.025]"
						/>

						<div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

						<div className="absolute right-0 bottom-0 left-0 p-7 sm:p-10 lg:p-12">
							<p className="text-[10px] font-medium tracking-[0.22em] text-white uppercase">
								For Him
							</p>

							<h2 className="mt-4 font-normal tracking-[-0.025em] text-white">
								Form & Character.
							</h2>

							<span className="mt-7 inline-flex items-center gap-3 border-b border-white pb-1 text-[10px] font-medium tracking-[0.17em] text-white uppercase">
								Discover Men
								<span>→</span>
							</span>
						</div>
					</Link>
				</div>
			</section>

			{/* FINAL CTA */}
			<section className="bg-[#641E26] px-6 py-28 sm:px-10 lg:py-40">
				<div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.22em] text-white uppercase">
						Odyssey
					</p>

					<h2 className="mt-6 max-w-[760px] font-normal tracking-[-0.025em] text-white">
						Made to be worn. Made to be remembered.
					</h2>

					<p className="mt-10 max-w-[560px] font-normal tracking-normal text-white/70">
						Discover the collection and find the pieces that feel like they
						already belong to you.
					</p>

					<Link
						to="/shop"
						className="mt-10 inline-flex items-center gap-3 border-b border-white pb-1 text-[10px] font-medium tracking-[0.17em] text-white uppercase"
					>
						Shop the Collection
						<span>→</span>
					</Link>
				</div>
			</section>
		</>
	)
}

function Principle({
	number,
	title,
	body,
}: {
	number: string
	title: string
	body: string
}) {
	return (
		<div className="border-t border-[#171715]/15 pt-7">
			<p className="text-[9px] font-medium tracking-[0.2em] text-[#641E26] uppercase">
				{number}
			</p>

			<h3 className="mt-5 font-normal tracking-[-0.02em] text-[#171715]">
				{title}
			</h3>

			<p className="mt-6 max-w-[380px] font-normal tracking-normal text-[#171715]/65">
				{body}
			</p>
		</div>
	)
}