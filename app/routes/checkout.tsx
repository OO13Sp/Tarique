import { useState } from 'react'
import { Link } from 'react-router'

const orderItems = [
	{
		id: 'luna-ring',
		name: 'Luna Ring',
		material: 'Sterling Silver',
		price: 14900,
		quantity: 1,
		image:
			'https://images.unsplash.com/photo-1603561596112-db1d3147b12b?auto=format&fit=crop&w=900&q=90',
	},
	{
		id: 'elan-bracelet',
		name: 'Élan Bracelet',
		material: 'Sterling Silver',
		price: 18900,
		quantity: 1,
		image:
			'https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=900&q=90',
	},
]

function formatPrice(value: number) {
	return `৳${value.toLocaleString()}`
}

export function meta() {
	return [
		{
			title: 'Checkout — Odyssey',
		},
		{
			name: 'description',
			content: 'Complete your Odyssey order.',
		},
	]
}

export default function Checkout() {
	const [deliveryMethod, setDeliveryMethod] = useState('standard')
	const [paymentMethod, setPaymentMethod] = useState('card')
	const [giftOrder, setGiftOrder] = useState(false)

	const subtotal = orderItems.reduce(
		(total, item) => total + item.price * item.quantity,
		0,
	)

	const delivery = deliveryMethod === 'express' ? 600 : 0
	const total = subtotal + delivery

	return (
		<>
			<section className="bg-[#F3EEDF] px-6 pt-24 pb-16 sm:px-10 lg:px-16 lg:pt-28 lg:pb-20 xl:px-24">
				<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
						Odyssey
					</p>

					<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#171715] normal-case">
						Checkout
					</h1>
				</div>
			</section>

			<section className="bg-[#F8F5EC] px-5 py-12 sm:px-8 lg:px-12 lg:py-20">
				<div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[1.25fr_0.75fr] xl:gap-20">
					{/* CHECKOUT FORM */}
					<div>
						{/* CONTACT */}
						<section className="border-b border-[#171715]/10 pb-10">
							<div className="flex items-end justify-between gap-6">
								<div>
									<p className="text-[10px] font-medium tracking-[0.18em] text-[#641E26] uppercase">
										01
									</p>

									<h2 className="mt-3 font-normal tracking-[-0.025em] text-[#171715]">
										Contact
									</h2>
								</div>

								<Link
									to="/account"
									className="border-b border-[#171715]/50 pb-1 text-[9px] font-medium tracking-[0.15em] text-[#171715]/65 uppercase"
								>
									Sign In
								</Link>
							</div>

							<div className="mt-8">
								<input
									type="email"
									placeholder="Email address"
									className="w-full border-b border-[#171715]/20 bg-transparent py-4 text-[13px] text-[#171715] outline-none placeholder:text-[#171715]/35 focus:border-[#171715]"
								/>
							</div>
						</section>

						{/* DELIVERY ADDRESS */}
						<section className="border-b border-[#171715]/10 py-10">
							<p className="text-[10px] font-medium tracking-[0.18em] text-[#641E26] uppercase">
								02
							</p>

							<h2 className="mt-3 font-normal tracking-[-0.025em] text-[#171715]">
								Delivery
							</h2>

							<div className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2">
								<CheckoutInput placeholder="First name" />
								<CheckoutInput placeholder="Last name" />

								<div className="sm:col-span-2">
									<CheckoutInput placeholder="Address" />
								</div>

								<div className="sm:col-span-2">
									<CheckoutInput placeholder="Apartment, suite, etc. (optional)" />
								</div>

								<CheckoutInput placeholder="City" />

								<select className="w-full border-b border-[#171715]/20 bg-transparent py-4 text-[13px] text-[#171715] outline-none focus:border-[#171715]">
									<option>Dhaka</option>
									<option>Chattogram</option>
									<option>Sylhet</option>
									<option>Khulna</option>
									<option>Rajshahi</option>
									<option>Barishal</option>
									<option>Rangpur</option>
									<option>Mymensingh</option>
								</select>

								<CheckoutInput placeholder="Postal code" />
								<CheckoutInput placeholder="Phone number" />
							</div>

							{/* DELIVERY METHOD */}
							<div className="mt-10">
								<p className="text-[10px] font-medium tracking-[0.16em] text-[#171715] uppercase">
									Delivery Method
								</p>

								<div className="mt-5 space-y-3">
									<button
										type="button"
										onClick={() => setDeliveryMethod('standard')}
										className={`flex w-full items-center justify-between border px-5 py-5 text-left transition-colors ${
											deliveryMethod === 'standard'
												? 'border-[#171715]'
												: 'border-[#171715]/15'
										}`}
									>
										<div>
											<p className="text-[12px] font-medium text-[#171715]">
												Standard Delivery
											</p>

											<p className="mt-1 text-[10px] text-[#171715]/50">
												3–5 business days
											</p>
										</div>

										<span className="text-[12px] text-[#171715]">
											Complimentary
										</span>
									</button>

									<button
										type="button"
										onClick={() => setDeliveryMethod('express')}
										className={`flex w-full items-center justify-between border px-5 py-5 text-left transition-colors ${
											deliveryMethod === 'express'
												? 'border-[#171715]'
												: 'border-[#171715]/15'
										}`}
									>
										<div>
											<p className="text-[12px] font-medium text-[#171715]">
												Express Delivery
											</p>

											<p className="mt-1 text-[10px] text-[#171715]/50">
												1–2 business days
											</p>
										</div>

										<span className="text-[12px] text-[#171715]">
											৳600
										</span>
									</button>
								</div>
							</div>
						</section>

						{/* PAYMENT */}
						<section className="border-b border-[#171715]/10 py-10">
							<p className="text-[10px] font-medium tracking-[0.18em] text-[#641E26] uppercase">
								03
							</p>

							<h2 className="mt-3 font-normal tracking-[-0.025em] text-[#171715]">
								Payment
							</h2>

							<p className="mt-5 max-w-[540px] text-[12px] leading-6 text-[#171715]/55">
								Payment options are represented here for the template. Real
								payment gateways will be connected later.
							</p>

							<div className="mt-8 space-y-3">
								<PaymentOption
									label="Credit / Debit Card"
									value="card"
									selected={paymentMethod === 'card'}
									onSelect={() => setPaymentMethod('card')}
								/>

								<PaymentOption
									label="Mobile Payment"
									value="mobile"
									selected={paymentMethod === 'mobile'}
									onSelect={() => setPaymentMethod('mobile')}
								/>

								<PaymentOption
									label="Cash on Delivery"
									value="cod"
									selected={paymentMethod === 'cod'}
									onSelect={() => setPaymentMethod('cod')}
								/>
							</div>

							{paymentMethod === 'card' ? (
								<div className="mt-7 grid gap-x-5 gap-y-6 sm:grid-cols-2">
									<div className="sm:col-span-2">
										<CheckoutInput placeholder="Card number" />
									</div>

									<CheckoutInput placeholder="Expiry date" />
									<CheckoutInput placeholder="Security code" />

									<div className="sm:col-span-2">
										<CheckoutInput placeholder="Name on card" />
									</div>
								</div>
							) : null}

							{paymentMethod === 'mobile' ? (
								<div className="mt-7">
									<CheckoutInput placeholder="Mobile payment number" />

									<p className="mt-4 text-[10px] leading-5 text-[#171715]/45">
										The actual provider and payment flow will be connected
										later.
									</p>
								</div>
							) : null}

							{paymentMethod === 'cod' ? (
								<p className="mt-7 text-[12px] leading-6 text-[#171715]/55">
									Pay when your order is delivered.
								</p>
							) : null}
						</section>

						{/* GIFT OPTION */}
						<section className="py-10">
							<p className="text-[10px] font-medium tracking-[0.18em] text-[#641E26] uppercase">
								04
							</p>

							<h2 className="mt-3 font-normal tracking-[-0.025em] text-[#171715]">
								Gifting
							</h2>

							<label className="mt-8 flex cursor-pointer items-center justify-between gap-6 border border-[#171715]/15 px-5 py-5">
								<div>
									<p className="text-[12px] font-medium text-[#171715]">
										This order is a gift
									</p>

									<p className="mt-1 text-[10px] text-[#171715]/50">
										Add gift presentation and a personal message
									</p>
								</div>

								<input
									type="checkbox"
									checked={giftOrder}
									onChange={(event) =>
										setGiftOrder(event.target.checked)
									}
									className="size-4 accent-[#641E26]"
								/>
							</label>

							{giftOrder ? (
								<div className="mt-6">
									<textarea
										placeholder="Gift message"
										rows={4}
										className="w-full resize-none border border-[#171715]/15 bg-transparent p-4 text-[13px] text-[#171715] outline-none placeholder:text-[#171715]/35 focus:border-[#171715]"
									/>
								</div>
							) : null}
						</section>
					</div>

					{/* ORDER SUMMARY */}
					<aside>
						<div className="bg-[#F3EEDF] p-7 sm:p-9 lg:sticky lg:top-8">
							<p className="text-[10px] font-medium tracking-[0.2em] text-[#641E26] uppercase">
								Your Order
							</p>

							<div className="mt-8 space-y-6">
								{orderItems.map((item) => (
									<div
										key={item.id}
										className="grid grid-cols-[72px_1fr] gap-4"
									>
										<div className="relative aspect-[4/5] overflow-hidden bg-[#E9E3D4]">
											<img
												src={item.image}
												alt={item.name}
												className="h-full w-full object-cover"
											/>

											<span className="absolute top-1 right-1 flex size-5 items-center justify-center rounded-full bg-[#171715] text-[9px] text-white">
												{item.quantity}
											</span>
										</div>

										<div className="flex items-start justify-between gap-4">
											<div>
												<p className="font-[var(--font-display)] text-[1.2rem] leading-[1.15] font-medium text-[#171715]">
													{item.name}
												</p>

												<p className="mt-2 text-[10px] text-[#171715]/50">
													{item.material}
												</p>
											</div>

											<p className="shrink-0 text-[12px] text-[#171715]">
												{formatPrice(item.price * item.quantity)}
											</p>
										</div>
									</div>
								))}
							</div>

							<div className="mt-9 border-t border-[#171715]/10 pt-7">
								<div className="space-y-4">
									<div className="flex justify-between gap-5">
										<span className="text-[11px] text-[#171715]/55">
											Subtotal
										</span>

										<span className="text-[12px] text-[#171715]">
											{formatPrice(subtotal)}
										</span>
									</div>

									<div className="flex justify-between gap-5">
										<span className="text-[11px] text-[#171715]/55">
											Delivery
										</span>

										<span className="text-[12px] text-[#171715]">
											{delivery === 0
												? 'Complimentary'
												: formatPrice(delivery)}
										</span>
									</div>
								</div>

								<div className="mt-7 border-t border-[#171715]/10 pt-7">
									<div className="flex items-end justify-between gap-5">
										<span className="text-[10px] font-medium tracking-[0.14em] text-[#171715] uppercase">
											Total
										</span>

										<span className="font-[var(--font-display)] text-[2rem] leading-none text-[#171715]">
											{formatPrice(total)}
										</span>
									</div>
								</div>

								<button
									type="button"
									className="mt-9 w-full bg-[#171715] px-6 py-5 text-[10px] font-medium tracking-[0.19em] text-[#F3EEDF] uppercase transition-colors duration-300 hover:bg-[#641E26]"
								>
									Place Order
								</button>

								<p className="mt-5 text-center text-[9px] leading-5 tracking-[0.05em] text-[#171715]/45">
									By placing your order, you agree to our terms and policies.
								</p>

								<Link
									to="/cart"
									className="mt-6 flex justify-center text-[9px] font-medium tracking-[0.15em] text-[#171715]/65 uppercase"
								>
									← Return to Bag
								</Link>
							</div>
						</div>
					</aside>
				</div>
			</section>
		</>
	)
}

function CheckoutInput({ placeholder }: { placeholder: string }) {
	return (
		<input
			type="text"
			placeholder={placeholder}
			className="w-full border-b border-[#171715]/20 bg-transparent py-4 text-[13px] text-[#171715] outline-none placeholder:text-[#171715]/35 focus:border-[#171715]"
		/>
	)
}

function PaymentOption({
	label,
	value,
	selected,
	onSelect,
}: {
	label: string
	value: string
	selected: boolean
	onSelect: () => void
}) {
	return (
		<button
			type="button"
			onClick={onSelect}
			className={`flex w-full items-center justify-between border px-5 py-5 text-left transition-colors ${
				selected ? 'border-[#171715]' : 'border-[#171715]/15'
			}`}
		>
			<span className="text-[12px] font-medium text-[#171715]">
				{label}
			</span>

			<span
				className={`flex size-4 items-center justify-center rounded-full border ${
					selected ? 'border-[#641E26]' : 'border-[#171715]/25'
				}`}
			>
				{selected ? (
					<span className="size-2 rounded-full bg-[#641E26]" />
				) : null}
			</span>

			<span className="sr-only">{value}</span>
		</button>
	)
}