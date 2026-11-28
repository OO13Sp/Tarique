export function meta() {
	return [
		{
			title: 'Contact — Odyssey',
		},
		{
			name: 'description',
			content:
				'Contact Odyssey for product questions, gifting support, orders and general enquiries.',
		},
	]
}

export default function Contact() {
	return (
		<>
			<section className="bg-[#F3EEDF] px-6 pt-24 pb-20 sm:px-10 lg:px-16 lg:pt-32 lg:pb-28 xl:px-24">
				<div className="mx-auto flex max-w-[1100px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
						Odyssey
					</p>

					<h1 className="mt-8 pb-3 font-normal tracking-[-0.03em] text-[#171715] normal-case">
						Contact
					</h1>

					<p className="mt-12 max-w-[600px] text-center font-normal tracking-normal text-[#171715]/70">
						Questions about a piece, an order or finding the right gift?
						We are here to help.
					</p>
				</div>
			</section>

			<section className="bg-[#F8F5EC] px-6 py-20 sm:px-10 lg:px-16 lg:py-28 xl:px-24">
				<div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
					{/* CONTACT DETAILS */}
					<div>
						<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
							Get in Touch
						</p>

						<h2 className="mt-5 max-w-[9ch] font-normal tracking-[-0.025em] text-[#171715]">
							We would love to hear from you.
						</h2>

						<p className="mt-9 max-w-[430px] font-normal tracking-normal text-[#171715]/70">
							Send us a message and our team will get back to you as soon as
							possible.
						</p>

						<div className="mt-12 space-y-9 border-t border-[#171715]/10 pt-9">
							<ContactDetail
								label="Customer Care"
								value="support@odyssey.com"
							/>

							<ContactDetail
								label="General Enquiries"
								value="hello@odyssey.com"
							/>

							<ContactDetail
								label="Hours"
								value="Saturday — Thursday, 10:00 AM — 7:00 PM"
							/>

							<ContactDetail
								label="Location"
								value="Dhaka, Bangladesh"
							/>
						</div>
					</div>

					{/* CONTACT FORM */}
					<form
						onSubmit={(event) => event.preventDefault()}
						className="bg-[#F3EEDF] p-7 sm:p-10 lg:p-12"
					>
						<div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
							<ContactInput
								label="First Name"
								placeholder="First name"
							/>

							<ContactInput
								label="Last Name"
								placeholder="Last name"
							/>

							<div className="sm:col-span-2">
								<ContactInput
									label="Email"
									type="email"
									placeholder="Email address"
								/>
							</div>

							<div className="sm:col-span-2">
								<label className="block">
									<span className="text-[9px] font-medium tracking-[0.16em] text-[#171715]/60 uppercase">
										What can we help with?
									</span>

									<select className="mt-3 w-full border-b border-[#171715]/20 bg-transparent py-4 text-[13px] text-[#171715] outline-none focus:border-[#171715]">
										<option>Product question</option>
										<option>Order enquiry</option>
										<option>Gifting</option>
										<option>Delivery & returns</option>
										<option>Jewelry care</option>
										<option>Other</option>
									</select>
								</label>
							</div>

							<div className="sm:col-span-2">
								<label className="block">
									<span className="text-[9px] font-medium tracking-[0.16em] text-[#171715]/60 uppercase">
										Message
									</span>

									<textarea
										rows={6}
										placeholder="How can we help?"
										className="mt-3 w-full resize-none border border-[#171715]/15 bg-transparent p-4 text-[13px] text-[#171715] outline-none placeholder:text-[#171715]/35 focus:border-[#171715]"
									/>
								</label>
							</div>
						</div>

						<button
							type="submit"
							className="mt-10 w-full bg-[#171715] px-6 py-5 text-[10px] font-medium tracking-[0.19em] text-[#F3EEDF] uppercase transition-colors duration-300 hover:bg-[#641E26]"
						>
							Send Message
						</button>
					</form>
				</div>
			</section>

			<section className="bg-[#641E26] px-6 py-28 sm:px-10 lg:py-36">
				<div className="mx-auto flex max-w-[950px] flex-col items-center text-center">
					<p className="text-[10px] font-medium tracking-[0.22em] text-white uppercase">
						Customer Care
					</p>

					<h2 className="mt-6 max-w-[760px] font-normal tracking-[-0.025em] text-white">
						Some questions are better answered before you need to ask.
					</h2>

					<p className="mt-10 max-w-[560px] font-normal tracking-normal text-white/70">
						Visit our information pages for guidance on delivery, sizing,
						returns and caring for your jewelry.
					</p>

					<div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4">
						<a
							href="/faq"
							className="border-b border-white pb-1 text-[10px] font-medium tracking-[0.17em] text-white uppercase"
						>
							FAQ
						</a>

						<a
							href="/shipping-returns"
							className="border-b border-white pb-1 text-[10px] font-medium tracking-[0.17em] text-white uppercase"
						>
							Shipping & Returns
						</a>

						<a
							href="/size-guide"
							className="border-b border-white pb-1 text-[10px] font-medium tracking-[0.17em] text-white uppercase"
						>
							Size Guide
						</a>
					</div>
				</div>
			</section>
		</>
	)
}

function ContactDetail({
	label,
	value,
}: {
	label: string
	value: string
}) {
	return (
		<div>
			<p className="text-[9px] font-medium tracking-[0.17em] text-[#641E26] uppercase">
				{label}
			</p>

			<p className="mt-3 max-w-[360px] text-[13px] leading-6 tracking-normal text-[#171715]/70">
				{value}
			</p>
		</div>
	)
}

function ContactInput({
	label,
	placeholder,
	type = 'text',
}: {
	label: string
	placeholder: string
	type?: string
}) {
	return (
		<label className="block">
			<span className="text-[9px] font-medium tracking-[0.16em] text-[#171715]/60 uppercase">
				{label}
			</span>

			<input
				type={type}
				placeholder={placeholder}
				className="mt-3 w-full border-b border-[#171715]/20 bg-transparent py-4 text-[13px] text-[#171715] outline-none placeholder:text-[#171715]/35 focus:border-[#171715]"
			/>
		</label>
	)
}