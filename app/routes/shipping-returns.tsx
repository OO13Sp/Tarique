import { Link } from 'react-router'

export function meta() {
	return [
		{
			title: 'Shipping & Returns — Odyssey',
		},
		{
			name: 'description',
			content:
				'Learn about Odyssey shipping, delivery times, returns and exchanges.',
		},
	]
}

export default function ShippingReturns() {
	return (
		<>
			{/* PAGE INTRO */}
			<section className="bg-[#F3EEDF] px-6 pt-24 pb-20 sm:px-10 lg:px-16 lg:pt-32 lg:pb-28 xl:px-24">
				<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
						Customer Care
					</p>

					<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#171715] normal-case">
						Shipping & Returns
					</h1>

					<p className="mt-12 max-w-[620px] text-center font-normal tracking-normal text-[#171715]/70">
						Everything you need to know about receiving your order and what
						happens if something is not quite right.
					</p>
				</div>
			</section>

			{/* SHIPPING */}
			<section className="bg-[#F8F5EC] px-6 py-20 sm:px-10 lg:px-16 lg:py-28 xl:px-24">
				<div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
					<div>
						<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
							01
						</p>

						<h2 className="mt-5 max-w-[8ch] font-normal tracking-[-0.025em] text-[#171715]">
							Shipping
						</h2>
					</div>

					<div className="space-y-12">
						<InfoBlock
							title="Standard Delivery"
							body="Standard delivery is available across supported locations. Estimated delivery times will be shown during checkout before the order is placed."
						/>

						<InfoBlock
							title="Express Delivery"
							body="Express delivery may be available for selected areas and products. The applicable delivery charge and estimated arrival time will be shown at checkout."
						/>

						<InfoBlock
							title="Order Processing"
							body="Orders are prepared before dispatch. Processing times may vary during holidays, product launches or periods of high demand."
						/>

						<InfoBlock
							title="Tracking"
							body="Once an order has been dispatched, tracking information will be provided where available so you can follow its progress."
						/>
					</div>
				</div>
			</section>

			{/* RETURNS */}
			<section className="bg-[#F3EEDF] px-6 py-20 sm:px-10 lg:px-16 lg:py-28 xl:px-24">
				<div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
					<div>
						<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
							02
						</p>

						<h2 className="mt-5 max-w-[8ch] font-normal tracking-[-0.025em] text-[#171715]">
							Returns
						</h2>
					</div>

					<div className="space-y-12">
						<InfoBlock
							title="Return Eligibility"
							body="Items must be returned in their original condition with packaging and any included accessories. Final eligibility will depend on the return policy applied to the product."
						/>

						<InfoBlock
							title="Return Window"
							body="The final return period will be set when the store policy is connected. The allowed period will be clearly shown on this page and during checkout."
						/>

						<InfoBlock
							title="Exchanges"
							body="Exchanges may be offered for eligible products where stock is available. Size exchanges will depend on the type of item and product availability."
						/>

						<InfoBlock
							title="Refunds"
							body="Approved refunds will be returned through the appropriate payment method once the returned item has been received and reviewed."
						/>
					</div>
				</div>
			</section>

			{/* IMPORTANT NOTE */}
			<section className="bg-[#641E26] px-6 py-24 sm:px-10 lg:py-32">
				<div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.22em] text-white uppercase">
						Please Note
					</p>

					<h2 className="mt-6 max-w-[760px] font-normal tracking-[-0.025em] text-white">
						Some pieces may have different return conditions.
					</h2>

					<p className="mt-10 max-w-[600px] font-normal tracking-normal text-white/70">
						Personalized, altered, made-to-order or final-sale items may not
						follow the standard return policy. Any exception should always be
						clearly stated on the product page before purchase.
					</p>
				</div>
			</section>

			{/* HELP */}
			<section className="bg-[#F8F5EC] px-6 py-28 sm:px-10 lg:py-36">
				<div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
						Need Help?
					</p>

					<h2 className="mt-6 max-w-[720px] font-normal tracking-[-0.025em] text-[#171715]">
						Questions about an order or return?
					</h2>

					<p className="mt-10 max-w-[560px] font-normal tracking-normal text-[#171715]/70">
						Our customer care team can help with delivery questions, return
						eligibility and existing orders.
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

function InfoBlock({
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