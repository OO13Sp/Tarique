import { useState } from 'react'
import { Link } from 'react-router'

const product = {
	name: 'Luna Ring',
	material: 'Sterling Silver',
	price: '৳14,900',
	description:
		'A refined silver ring designed around clean proportion and everyday wear.',
	details: [
		'925 sterling silver',
		'Polished finish',
		'Designed for everyday wear',
		'Presented in Odyssey packaging',
	],
	sizes: ['6', '7', '8', '9'],
	images: [
		'https://images.unsplash.com/photo-1603561596112-db1d3147b12b?auto=format&fit=crop&w=1600&q=90',
		'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1600&q=90',
		'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1600&q=90',
		'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1600&q=90',
	],
}

export function meta() {
	return [
		{
			title: `${product.name} — Odyssey`,
		},
		{
			name: 'description',
			content: product.description,
		},
	]
}

export default function Product() {
	const [selectedSize, setSelectedSize] = useState<string | null>(null)
	const [activeAccordion, setActiveAccordion] = useState<string | null>(
		'description',
	)

	return (
		<>
			<section className="bg-[#F3EEDF]">
				<div className="mx-auto grid max-w-[1800px] lg:grid-cols-[1.15fr_0.85fr]">
					{/* =====================================================
					    PRODUCT IMAGES
					===================================================== */}

					<div className="grid grid-cols-2 gap-px bg-[#F3EEDF]">
						{product.images.map((image, index) => (
							<div
								key={image}
								className={`overflow-hidden bg-[#E9E3D4] ${
									index === 0
										? 'col-span-2 aspect-[4/5] lg:aspect-[5/4]'
										: 'aspect-[4/5]'
								}`}
							>
								<img
									src={image}
									alt={`${product.name} view ${index + 1}`}
									className="h-full w-full object-cover"
								/>
							</div>
						))}
					</div>

					{/* =====================================================
					    PRODUCT INFO
					===================================================== */}

					<div className="relative">
						<div className="sticky top-0 flex min-h-[700px] items-center px-7 py-16 sm:px-12 lg:min-h-screen lg:px-16 xl:px-20">
							<div className="w-full max-w-[560px]">
								<div className="flex items-start justify-between gap-8">
									<div>
										<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
											{product.material}
										</p>

										<h1 className="mt-5 font-normal tracking-[-0.03em] text-[#171715] normal-case">
											{product.name}
										</h1>
									</div>

									<button
										type="button"
										aria-label="Add to wishlist"
										className="mt-2 text-2xl text-[#171715]"
									>
										♡
									</button>
								</div>

								<p className="mt-7 text-[15px] font-normal tracking-normal text-[#171715]">
									{product.price}
								</p>

								<p className="mt-8 max-w-[470px] font-normal tracking-normal text-[#171715]/70">
									{product.description}
								</p>

								{/* SIZE */}

								<div className="mt-10">
									<div className="flex items-center justify-between gap-4">
										<p className="text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase">
											Select Size
										</p>

										<Link
											to="/size-guide"
											className="border-b border-[#171715]/60 pb-1 text-[10px] font-medium tracking-[0.15em] text-[#171715]/70 uppercase"
										>
											Size Guide
										</Link>
									</div>

									<div className="mt-5 grid grid-cols-4 gap-2">
										{product.sizes.map((size) => (
											<button
												key={size}
												type="button"
												onClick={() => setSelectedSize(size)}
												className={`border px-4 py-4 text-[11px] font-medium transition-colors duration-300 ${
													selectedSize === size
														? 'border-[#171715] bg-[#171715] text-[#F3EEDF]'
														: 'border-[#171715]/20 text-[#171715] hover:border-[#171715]'
												}`}
											>
												{size}
											</button>
										))}
									</div>
								</div>

								{/* ADD TO BAG */}

								<button
									type="button"
									className="mt-8 w-full bg-[#171715] px-6 py-5 text-[10px] font-medium tracking-[0.19em] text-[#F3EEDF] uppercase transition-colors duration-300 hover:bg-[#641E26]"
								>
									Add to Bag
								</button>

								<p className="mt-4 text-center text-[10px] tracking-[0.08em] text-[#171715]/50">
									Complimentary delivery on selected orders
								</p>

								{/* ACCORDIONS */}

								<div className="mt-12 border-t border-[#171715]/15">
									<ProductAccordion
										title="Description"
										open={activeAccordion === 'description'}
										onClick={() =>
											setActiveAccordion(
												activeAccordion === 'description'
													? null
													: 'description',
											)
										}
									>
										<p className="font-normal tracking-normal text-[#171715]/65">
											{product.description}
										</p>
									</ProductAccordion>

									<ProductAccordion
										title="Details"
										open={activeAccordion === 'details'}
										onClick={() =>
											setActiveAccordion(
												activeAccordion === 'details'
													? null
													: 'details',
											)
										}
									>
										<ul className="space-y-3">
											{product.details.map((detail) => (
												<li
													key={detail}
													className="text-[13px] text-[#171715]/65"
												>
													{detail}
												</li>
											))}
										</ul>
									</ProductAccordion>

									<ProductAccordion
										title="Delivery & Returns"
										open={activeAccordion === 'delivery'}
										onClick={() =>
											setActiveAccordion(
												activeAccordion === 'delivery'
													? null
													: 'delivery',
											)
										}
									>
										<p className="font-normal tracking-normal text-[#171715]/65">
											Delivery and returns information will be connected
											during the commerce implementation phase.
										</p>
									</ProductAccordion>

									<ProductAccordion
										title="Care"
										open={activeAccordion === 'care'}
										onClick={() =>
											setActiveAccordion(
												activeAccordion === 'care' ? null : 'care',
											)
										}
									>
										<p className="font-normal tracking-normal text-[#171715]/65">
											Store your silver away from moisture and polish
											gently with a soft jewelry cloth when required.
										</p>
									</ProductAccordion>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* =========================================================
			    PRODUCT STORY
			========================================================= */}

			<section className="bg-[#F8F5EC] px-6 py-28 sm:px-10 lg:px-16 lg:py-40">
				<div className="mx-auto flex max-w-[950px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
						The Piece
					</p>

					<h2 className="mt-6 max-w-[800px] font-normal tracking-[-0.025em] text-[#171715]">
						Designed to become part of your everyday.
					</h2>

					<p className="mt-10 max-w-[580px] font-normal tracking-normal text-[#171715]/70">
						Clean lines and considered proportions give the piece presence
						without demanding attention.
					</p>
				</div>
			</section>

			{/* =========================================================
			    YOU MAY ALSO LIKE
			========================================================= */}

			<section className="bg-[#F3EEDF] px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
				<div className="mx-auto max-w-[1700px]">
					<div className="mb-14 text-center">
						<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
							Discover More
						</p>

						<h2 className="mt-5 font-normal tracking-[-0.025em] text-[#171715]">
							You May Also Like
						</h2>
					</div>

					<div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
						{relatedProducts.map((item) => (
							<Link
								key={item.slug}
								to={`/products/${item.slug}`}
								className="group"
							>
								<div className="aspect-[4/5] overflow-hidden bg-[#E9E3D4]">
									<img
										src={item.image}
										alt={item.name}
										className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.025]"
									/>
								</div>

								<div className="pt-5">
									<p className="font-[var(--font-display)] text-[1.3rem] font-medium tracking-[-0.01em] text-[#171715]">
										{item.name}
									</p>

									<div className="mt-2 flex items-center justify-between">
										<span className="text-[12px] text-[#171715]/60">
											{item.material}
										</span>

										<span className="text-[13px] text-[#171715]">
											{item.price}
										</span>
									</div>
								</div>
							</Link>
						))}
					</div>
				</div>
			</section>
		</>
	)
}

const relatedProducts = [
	{
		slug: 'serein-pendant',
		name: 'Serein Pendant',
		material: 'Sterling Silver',
		price: '৳16,900',
		image:
			'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1400&q=90',
	},
	{
		slug: 'elan-bracelet',
		name: 'Élan Bracelet',
		material: 'Sterling Silver',
		price: '৳18,900',
		image:
			'https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=1400&q=90',
	},
	{
		slug: 'amara-hoops',
		name: 'Amara Hoops',
		material: 'Polished Silver',
		price: '৳12,900',
		image:
			'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1400&q=90',
	},
	{
		slug: 'noir-signet',
		name: 'Noir Signet',
		material: 'Sterling Silver',
		price: '৳21,500',
		image:
			'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1400&q=90',
	},
]

function ProductAccordion({
	title,
	open,
	onClick,
	children,
}: {
	title: string
	open: boolean
	onClick: () => void
	children: React.ReactNode
}) {
	return (
		<div className="border-b border-[#171715]/15">
			<button
				type="button"
				onClick={onClick}
				className="flex w-full items-center justify-between gap-5 py-6 text-left"
			>
				<span className="text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase">
					{title}
				</span>

				<span
					className={`text-lg transition-transform duration-300 ${
						open ? 'rotate-45' : ''
					}`}
				>
					+
				</span>
			</button>

			{open ? (
				<div className="max-w-[470px] pb-7">
					{children}
				</div>
			) : null}
		</div>
	)
}