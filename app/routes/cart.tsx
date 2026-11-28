import { useMemo, useState } from 'react'
import { Link } from 'react-router'

const initialItems = [
	{
		id: 'luna-ring',
		slug: 'luna-ring',
		name: 'Luna Ring',
		material: 'Sterling Silver',
		price: 14900,
		size: '7',
		quantity: 1,
		image:
			'https://images.unsplash.com/photo-1603561596112-db1d3147b12b?auto=format&fit=crop&w=1200&q=90',
	},
	{
		id: 'elan-bracelet',
		slug: 'elan-bracelet',
		name: 'Élan Bracelet',
		material: 'Sterling Silver',
		price: 18900,
		size: null,
		quantity: 1,
		image:
			'https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=1200&q=90',
	},
]

function formatPrice(value: number) {
	return `৳${value.toLocaleString()}`
}

export function meta() {
	return [
		{
			title: 'Bag — Odyssey',
		},
		{
			name: 'description',
			content: 'Review the items in your Odyssey shopping bag.',
		},
	]
}

export default function Cart() {
	const [items, setItems] = useState(initialItems)
	const [promoCode, setPromoCode] = useState('')

	const subtotal = useMemo(
		() =>
			items.reduce(
				(total, item) => total + item.price * item.quantity,
				0,
			),
		[items],
	)

	const delivery = 0
	const total = subtotal + delivery

	function updateQuantity(id: string, quantity: number) {
		if (quantity < 1) return

		setItems((current) =>
			current.map((item) =>
				item.id === id ? { ...item, quantity } : item,
			),
		)
	}

	function removeItem(id: string) {
		setItems((current) => current.filter((item) => item.id !== id))
	}

	return (
		<>
			<section className="bg-[#F3EEDF] px-6 pt-24 pb-18 sm:px-10 lg:px-16 lg:pt-32 lg:pb-24 xl:px-24">
				<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
						Odyssey
					</p>

					<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#171715] normal-case">
						Your Bag
					</h1>

					<p className="mt-10 max-w-[520px] text-center font-normal tracking-normal text-[#171715]/70">
						Review your selected pieces before continuing to checkout.
					</p>
				</div>
			</section>

			{items.length > 0 ? (
				<section className="bg-[#F8F5EC] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
					<div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[1.35fr_0.65fr]">
						<div>
							<div className="border-b border-[#171715]/10 pb-5">
								<div className="flex items-center justify-between">
									<p className="text-[10px] font-medium tracking-[0.18em] text-[#171715] uppercase">
										Items
									</p>

									<span className="text-[11px] tracking-[0.08em] text-[#171715]/45">
										{items.length} Pieces
									</span>
								</div>
							</div>

							<div>
								{items.map((item) => (
									<div
										key={item.id}
										className="grid grid-cols-[110px_1fr] gap-5 border-b border-[#171715]/10 py-7 sm:grid-cols-[150px_1fr] sm:gap-8"
									>
										<Link
											to={`/products/${item.slug}`}
											className="aspect-[4/5] overflow-hidden bg-[#E9E3D4]"
										>
											<img
												src={item.image}
												alt={item.name}
												className="h-full w-full object-cover"
											/>
										</Link>

										<div className="flex min-w-0 flex-col justify-between">
											<div>
												<div className="flex items-start justify-between gap-6">
													<div>
														<Link
															to={`/products/${item.slug}`}
															className="font-[var(--font-display)] text-[1.5rem] leading-[1.15] font-medium tracking-[-0.015em] text-[#171715]"
														>
															{item.name}
														</Link>

														<p className="mt-2 text-[12px] tracking-normal text-[#171715]/55">
															{item.material}
														</p>

														{item.size ? (
															<p className="mt-2 text-[11px] tracking-[0.06em] text-[#171715]/50">
																Size {item.size}
															</p>
														) : null}
													</div>

													<p className="shrink-0 text-[13px] text-[#171715]">
														{formatPrice(item.price * item.quantity)}
													</p>
												</div>
											</div>

											<div className="mt-6 flex flex-wrap items-center justify-between gap-5">
												<div className="flex items-center border border-[#171715]/15">
													<button
														type="button"
														onClick={() =>
															updateQuantity(
																item.id,
																item.quantity - 1,
															)
														}
														className="flex size-10 items-center justify-center text-[#171715]"
														aria-label={`Decrease ${item.name} quantity`}
													>
														−
													</button>

													<span className="min-w-10 text-center text-[12px] text-[#171715]">
														{item.quantity}
													</span>

													<button
														type="button"
														onClick={() =>
															updateQuantity(
																item.id,
																item.quantity + 1,
															)
														}
														className="flex size-10 items-center justify-center text-[#171715]"
														aria-label={`Increase ${item.name} quantity`}
													>
														+
													</button>
												</div>

												<button
													type="button"
													onClick={() => removeItem(item.id)}
													className="border-b border-[#171715]/50 pb-1 text-[9px] font-medium tracking-[0.16em] text-[#171715]/65 uppercase transition-colors hover:border-[#171715] hover:text-[#171715]"
												>
													Remove
												</button>
											</div>
										</div>
									</div>
								))}
							</div>

							<Link
								to="/shop"
								className="mt-8 inline-flex items-center gap-3 border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
							>
								← Continue Shopping
							</Link>
						</div>

						<aside>
							<div className="bg-[#F3EEDF] p-7 sm:p-9 lg:sticky lg:top-8">
								<p className="text-[10px] font-medium tracking-[0.2em] text-[#641E26] uppercase">
									Order Summary
								</p>

								<div className="mt-8 space-y-5">
									<div className="flex items-center justify-between gap-5">
										<span className="text-[12px] text-[#171715]/60">
											Subtotal
										</span>

										<span className="text-[13px] text-[#171715]">
											{formatPrice(subtotal)}
										</span>
									</div>

									<div className="flex items-center justify-between gap-5">
										<span className="text-[12px] text-[#171715]/60">
											Delivery
										</span>

										<span className="text-[12px] text-[#171715]/60">
											Calculated at checkout
										</span>
									</div>
								</div>

								<div className="mt-8 border-t border-[#171715]/15 pt-7">
									<div className="flex items-end justify-between gap-5">
										<span className="text-[11px] font-medium tracking-[0.12em] text-[#171715] uppercase">
											Total
										</span>

										<span className="font-[var(--font-display)] text-[1.8rem] leading-none text-[#171715]">
											{formatPrice(total)}
										</span>
									</div>
								</div>

								<div className="mt-9">
									<p className="text-[9px] font-medium tracking-[0.16em] text-[#171715]/60 uppercase">
										Promo Code
									</p>

									<div className="mt-4 flex border-b border-[#171715]/30">
										<input
											type="text"
											value={promoCode}
											onChange={(event) =>
												setPromoCode(event.target.value)
											}
											placeholder="Enter code"
											className="min-w-0 flex-1 bg-transparent py-3 text-[12px] text-[#171715] outline-none placeholder:text-[#171715]/30"
										/>

										<button
											type="button"
											className="px-2 text-[9px] font-medium tracking-[0.16em] text-[#171715] uppercase"
										>
											Apply
										</button>
									</div>
								</div>

								<Link
									to="/checkout"
									className="mt-10 flex w-full items-center justify-center bg-[#171715] px-6 py-5 text-[10px] font-medium tracking-[0.19em] text-[#F3EEDF] uppercase transition-colors duration-300 hover:bg-[#641E26]"
								>
									Proceed to Checkout
								</Link>

								<div className="mt-6 space-y-3 border-t border-[#171715]/10 pt-6">
									<p className="text-[10px] leading-5 text-[#171715]/50">
										Secure checkout
									</p>

									<p className="text-[10px] leading-5 text-[#171715]/50">
										Delivery options shown at checkout
									</p>

									<p className="text-[10px] leading-5 text-[#171715]/50">
										Gift presentation available on selected items
									</p>
								</div>
							</div>
						</aside>
					</div>
				</section>
			) : (
				<section className="bg-[#F8F5EC] px-6 py-32 sm:px-10 lg:py-44">
					<div className="mx-auto flex max-w-[800px] flex-col items-center text-center">
						<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
							Your Bag
						</p>

						<h2 className="mt-6 max-w-[650px] font-normal tracking-[-0.025em] text-[#171715]">
							Your bag is empty.
						</h2>

						<p className="mt-10 max-w-[520px] font-normal tracking-normal text-[#171715]/70">
							Explore the collection and add something worth keeping.
						</p>

						<Link
							to="/shop"
							className="mt-10 bg-[#171715] px-10 py-4 text-[10px] font-medium tracking-[0.18em] text-[#F3EEDF] uppercase transition-colors duration-300 hover:bg-[#641E26]"
						>
							Explore Jewelry
						</Link>
					</div>
				</section>
			)}
		</>
	)
}