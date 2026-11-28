import { Link } from 'react-router'

export function meta() {
	return [
		{
			title: 'Jewelry Care — Odyssey',
		},
		{
			name: 'description',
			content:
				'Learn how to care for your Odyssey silver jewelry and keep each piece looking its best.',
		},
	]
}

export default function JewelryCare() {
	return (
		<>
			{/* PAGE INTRO */}
			<section className="bg-[#F3EEDF] px-6 pt-24 pb-20 sm:px-10 lg:px-16 lg:pt-32 lg:pb-28 xl:px-24">
				<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
						Customer Care
					</p>

					<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#171715] normal-case">
						Jewelry Care
					</h1>

					<p className="mt-12 max-w-[620px] text-center font-normal tracking-normal text-[#171715]/70">
						Silver changes with time. With simple care, your pieces can retain
						their finish while developing a character that becomes uniquely
						yours.
					</p>
				</div>
			</section>

			{/* HERO IMAGE */}
			<section className="bg-[#F8F5EC] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
				<div className="mx-auto max-w-[1500px]">
					<div className="aspect-[16/8] min-h-[420px] overflow-hidden">
						<img
							src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=2200&q=90"
							alt="Silver jewelry care"
							className="h-full w-full object-cover"
						/>
					</div>
				</div>
			</section>

			{/* CORE CARE */}
			<section className="bg-[#F3EEDF] px-6 py-24 sm:px-10 lg:px-16 lg:py-32 xl:px-24">
				<div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
					<div>
						<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
							01
						</p>

						<h2 className="mt-5 max-w-[9ch] font-normal tracking-[-0.025em] text-[#171715]">
							Everyday Care
						</h2>
					</div>

					<div className="space-y-12">
						<CareBlock
							title="Wear"
							body="Silver is made to be worn, but repeated contact with chemicals, perfumes, lotions and excessive moisture can affect its surface over time."
						/>

						<CareBlock
							title="After Wearing"
							body="Wipe your jewelry gently with a clean, soft cloth before storing it. This helps remove oils, moisture and residue from everyday wear."
						/>

						<CareBlock
							title="Water"
							body="Remove jewelry before swimming, showering or prolonged exposure to water. Chlorine, salt and other chemicals may affect the finish."
						/>
					</div>
				</div>
			</section>

			{/* CLEANING */}
			<section className="bg-[#F8F5EC] px-6 py-24 sm:px-10 lg:px-16 lg:py-32 xl:px-24">
				<div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
					<div>
						<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
							02
						</p>

						<h2 className="mt-5 max-w-[9ch] font-normal tracking-[-0.025em] text-[#171715]">
							Cleaning Silver
						</h2>
					</div>

					<div className="space-y-12">
						<CareBlock
							title="Light Cleaning"
							body="For regular maintenance, use a soft jewelry cloth and gently polish the surface without applying excessive pressure."
						/>

						<CareBlock
							title="Tarnish"
							body="Silver may naturally tarnish over time. This is a normal reaction with air and moisture and does not mean the piece is damaged."
						/>

						<CareBlock
							title="Avoid Abrasives"
							body="Do not use harsh household cleaners, rough cloths or abrasive materials unless specifically recommended for the finish of your piece."
						/>
					</div>
				</div>
			</section>

			{/* STORAGE */}
			<section className="grid bg-[#641E26] lg:grid-cols-2">
				<div className="flex min-h-[560px] items-center px-7 py-24 sm:px-12 lg:min-h-[680px] lg:px-20 xl:px-28">
					<div className="max-w-[520px]">
						<p className="text-[10px] font-medium tracking-[0.22em] text-white uppercase">
							03
						</p>

						<h2 className="mt-5 max-w-[8ch] font-normal tracking-[-0.025em] text-white">
							Store with care.
						</h2>

						<p className="mt-9 max-w-[440px] font-normal tracking-normal text-white/75">
							Keep jewelry in a dry place away from direct sunlight and
							excessive humidity. Store pieces separately when possible to
							reduce scratching and contact between surfaces.
						</p>

						<p className="mt-6 max-w-[440px] font-normal tracking-normal text-white/75">
							Odyssey packaging can also be used to help protect pieces when
							they are not being worn.
						</p>
					</div>
				</div>

				<div className="min-h-[560px] lg:min-h-[680px]">
					<img
						src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1800&q=90"
						alt="Jewelry stored carefully"
						className="h-full w-full object-cover"
					/>
				</div>
			</section>

			{/* SIMPLE RULES */}
			<section className="bg-[#F3EEDF] px-6 py-28 sm:px-10 lg:px-16 lg:py-40 xl:px-24">
				<div className="mx-auto max-w-[1300px]">
					<div className="flex flex-col items-center text-center">
						<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
							A Few Simple Rules
						</p>

						<h2 className="mt-6 max-w-[800px] font-normal tracking-[-0.025em] text-[#171715]">
							The easier it is to care for, the easier it is to keep wearing.
						</h2>
					</div>

					<div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
						<Rule
							number="01"
							title="Keep Dry"
							body="Limit prolonged exposure to water and moisture."
						/>

						<Rule
							number="02"
							title="Avoid Chemicals"
							body="Apply perfume, lotions and cosmetics before putting jewelry on."
						/>

						<Rule
							number="03"
							title="Store Separately"
							body="Reduce scratching by keeping pieces apart when stored."
						/>

						<Rule
							number="04"
							title="Polish Gently"
							body="Use a clean soft cloth when your silver needs refreshing."
						/>
					</div>
				</div>
			</section>

			{/* HELP */}
			<section className="bg-[#F8F5EC] px-6 py-28 sm:px-10 lg:py-36">
				<div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
						Product Care
					</p>

					<h2 className="mt-6 max-w-[730px] font-normal tracking-[-0.025em] text-[#171715]">
						Not sure how to care for a specific piece?
					</h2>

					<p className="mt-10 max-w-[560px] font-normal tracking-normal text-[#171715]/70">
						Product-specific care instructions can be shown directly on each
						product page. Contact us if you need advice for a particular finish
						or piece.
					</p>

					<div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4">
						<Link
							to="/contact"
							className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
						>
							Contact Us
						</Link>

						<Link
							to="/faq"
							className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
						>
							Read FAQ
						</Link>
					</div>
				</div>
			</section>
		</>
	)
}

function CareBlock({
	title,
	body,
}: {
	title: string
	body: string
}) {
	return (
		<div className="border-t border-[#171715]/15 pt-7">
			<h3 className="font-normal tracking-[-0.02em] text-[#171715]">
				{title}
			</h3>

			<p className="mt-6 max-w-[700px] font-normal tracking-normal text-[#171715]/65">
				{body}
			</p>
		</div>
	)
}

function Rule({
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

			<p className="mt-5 font-normal tracking-normal text-[#171715]/65">
				{body}
			</p>
		</div>
	)
}