import { useState } from 'react'
import { Link } from 'react-router'

const faqs = [
	{
		question: 'What materials do you use?',
		answer:
			'Odyssey focuses primarily on silver jewelry, including sterling silver and other silver finishes depending on the piece. Exact material details will be listed on each product page.',
	},
	{
		question: 'How do I find my size?',
		answer:
			'Use our size guide for ring sizing and general fit guidance. Product pages will also include sizing information where relevant.',
	},
	{
		question: 'Do you offer gift packaging?',
		answer:
			'Yes. Selected orders can be prepared with Odyssey gift presentation and a personal message.',
	},
	{
		question: 'How long does delivery take?',
		answer:
			'Delivery times vary depending on the destination and delivery method selected at checkout. Estimated delivery information will be shown before you place your order.',
	},
	{
		question: 'Can I return or exchange an item?',
		answer:
			'Returns and exchanges will follow the store policy shown on our Shipping & Returns page. Some personalized or final-sale items may have different conditions.',
	},
	{
		question: 'How should I care for silver jewelry?',
		answer:
			'Keep silver jewelry away from excessive moisture and chemicals, store it carefully when not being worn, and clean it gently with a suitable soft jewelry cloth.',
	},
	{
		question: 'Will silver change over time?',
		answer:
			'Silver can naturally develop tarnish or subtle changes in appearance over time. Proper storage and occasional cleaning can help maintain its finish.',
	},
	{
		question: 'Can I change or cancel an order?',
		answer:
			'Contact us as quickly as possible after placing your order. Whether an order can be changed or cancelled depends on whether processing has already begun.',
	},
	{
		question: 'How can I contact Odyssey?',
		answer:
			'Use the Contact page to send us a message about products, orders, gifting, sizing or general enquiries.',
	},
]

export function meta() {
	return [
		{
			title: 'FAQ — Odyssey',
		},
		{
			name: 'description',
			content:
				'Answers to common questions about Odyssey jewelry, orders, delivery, sizing, returns and care.',
		},
	]
}

export default function FAQ() {
	const [openIndex, setOpenIndex] = useState<number | null>(0)

	return (
		<>
			{/* PAGE INTRO */}
			<section className="bg-[#F3EEDF] px-6 pt-24 pb-20 sm:px-10 lg:px-16 lg:pt-32 lg:pb-28 xl:px-24">
				<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
						Customer Care
					</p>

					<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#171715] normal-case">
						Frequently Asked Questions
					</h1>

					<p className="mt-12 max-w-[600px] text-center font-normal tracking-normal text-[#171715]/70">
						Everything you may need to know about our pieces, orders, delivery
						and care.
					</p>
				</div>
			</section>

			{/* FAQ LIST */}
			<section className="bg-[#F8F5EC] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
				<div className="mx-auto max-w-[1000px]">
					<div className="border-t border-[#171715]/15">
						{faqs.map((item, index) => {
							const open = openIndex === index

							return (
								<div
									key={item.question}
									className="border-b border-[#171715]/15"
								>
									<button
										type="button"
										onClick={() =>
											setOpenIndex(open ? null : index)
										}
										className="flex w-full items-center justify-between gap-8 py-7 text-left sm:py-8"
									>
										<span className="font-[var(--font-display)] text-[1.35rem] leading-[1.2] font-medium tracking-[-0.01em] text-[#171715] sm:text-[1.5rem]">
											{item.question}
										</span>

										<span
											className={`shrink-0 text-xl text-[#171715] transition-transform duration-300 ${
												open ? 'rotate-45' : ''
											}`}
										>
											+
										</span>
									</button>

									{open ? (
										<div className="max-w-[760px] pb-8">
											<p className="font-normal tracking-normal text-[#171715]/65">
												{item.answer}
											</p>
										</div>
									) : null}
								</div>
							)
						})}
					</div>
				</div>
			</section>

			{/* SUPPORT LINKS */}
			<section className="bg-[#F3EEDF] px-6 py-28 sm:px-10 lg:py-36">
				<div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
						Need More Help?
					</p>

					<h2 className="mt-6 max-w-[760px] font-normal tracking-[-0.025em] text-[#171715]">
						We are here when the answer is not.
					</h2>

					<p className="mt-10 max-w-[560px] font-normal tracking-normal text-[#171715]/70">
						Explore our guides or contact us directly for help with a specific
						product or order.
					</p>

					<div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4">
						<Link
							to="/shipping-returns"
							className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
						>
							Shipping & Returns
						</Link>

						<Link
							to="/size-guide"
							className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
						>
							Size Guide
						</Link>

						<Link
							to="/jewelry-care"
							className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
						>
							Jewelry Care
						</Link>

						<Link
							to="/contact"
							className="border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase"
						>
							Contact Us
						</Link>
					</div>
				</div>
			</section>
		</>
	)
}