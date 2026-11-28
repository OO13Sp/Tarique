import { useState } from 'react'

export function meta() {
	return [
		{
			title: 'Account — Odyssey',
		},
		{
			name: 'description',
			content: 'Sign in to your Odyssey account or create a new account.',
		},
	]
}

export default function Account() {
	const [mode, setMode] = useState<'login' | 'register'>('login')

	return (
		<section className="min-h-[80svh] bg-[#F3EEDF] px-6 py-24 sm:px-10 lg:px-16 lg:py-32 xl:px-24">
			<div className="mx-auto grid max-w-[1300px] gap-16 lg:grid-cols-2 lg:gap-24">
				<div className="flex items-center">
					<div className="max-w-[560px]">
						<p className="text-[10px] font-medium tracking-[0.24em] text-[#641E26] uppercase sm:text-[11px]">
							Odyssey
						</p>

						<h1 className="mt-8 font-normal tracking-[-0.03em] text-[#171715] normal-case">
							Your Account
						</h1>

						<p className="mt-10 max-w-[500px] font-normal tracking-normal text-[#171715]/70">
							Save your favorite pieces, review orders and make checkout
							faster next time.
						</p>
					</div>
				</div>

				<div className="bg-[#F8F5EC] p-7 sm:p-10 lg:p-12">
					<div className="flex border-b border-[#171715]/10">
						<button
							type="button"
							onClick={() => setMode('login')}
							className={`flex-1 border-b-2 pb-5 text-[10px] font-medium tracking-[0.18em] uppercase ${
								mode === 'login'
									? 'border-[#641E26] text-[#641E26]'
									: 'border-transparent text-[#171715]/45'
							}`}
						>
							Sign In
						</button>

						<button
							type="button"
							onClick={() => setMode('register')}
							className={`flex-1 border-b-2 pb-5 text-[10px] font-medium tracking-[0.18em] uppercase ${
								mode === 'register'
									? 'border-[#641E26] text-[#641E26]'
									: 'border-transparent text-[#171715]/45'
							}`}
						>
							Create Account
						</button>
					</div>

					{mode === 'login' ? <LoginForm /> : <RegisterForm />}
				</div>
			</div>
		</section>
	)
}

function LoginForm() {
	return (
		<form
			className="mt-10"
			onSubmit={(event) => event.preventDefault()}
		>
			<div className="space-y-7">
				<AccountInput
					type="email"
					placeholder="Email address"
				/>

				<AccountInput
					type="password"
					placeholder="Password"
				/>
			</div>

			<div className="mt-6 flex items-center justify-between gap-5">
				<label className="flex cursor-pointer items-center gap-3">
					<input
						type="checkbox"
						className="size-4 accent-[#641E26]"
					/>

					<span className="text-[11px] text-[#171715]/60">
						Remember me
					</span>
				</label>

				<button
					type="button"
					className="border-b border-[#171715]/40 pb-1 text-[9px] font-medium tracking-[0.14em] text-[#171715]/60 uppercase"
				>
					Forgot Password?
				</button>
			</div>

			<button
				type="submit"
				className="mt-10 w-full bg-[#171715] px-6 py-5 text-[10px] font-medium tracking-[0.19em] text-[#F3EEDF] uppercase transition-colors duration-300 hover:bg-[#641E26]"
			>
				Sign In
			</button>
		</form>
	)
}

function RegisterForm() {
	return (
		<form
			className="mt-10"
			onSubmit={(event) => event.preventDefault()}
		>
			<div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">
				<AccountInput
					type="text"
					placeholder="First name"
				/>

				<AccountInput
					type="text"
					placeholder="Last name"
				/>

				<div className="sm:col-span-2">
					<AccountInput
						type="email"
						placeholder="Email address"
					/>
				</div>

				<div className="sm:col-span-2">
					<AccountInput
						type="password"
						placeholder="Password"
					/>
				</div>

				<div className="sm:col-span-2">
					<AccountInput
						type="password"
						placeholder="Confirm password"
					/>
				</div>
			</div>

			<label className="mt-7 flex cursor-pointer items-start gap-3">
				<input
					type="checkbox"
					className="mt-1 size-4 accent-[#641E26]"
				/>

				<span className="text-[11px] leading-5 text-[#171715]/60">
					I would like to receive news about new collections, releases
					and updates from Odyssey.
				</span>
			</label>

			<button
				type="submit"
				className="mt-10 w-full bg-[#171715] px-6 py-5 text-[10px] font-medium tracking-[0.19em] text-[#F3EEDF] uppercase transition-colors duration-300 hover:bg-[#641E26]"
			>
				Create Account
			</button>
		</form>
	)
}

function AccountInput({
	type,
	placeholder,
}: {
	type: string
	placeholder: string
}) {
	return (
		<input
			type={type}
			placeholder={placeholder}
			className="w-full border-b border-[#171715]/20 bg-transparent py-4 text-[13px] text-[#171715] outline-none placeholder:text-[#171715]/35 focus:border-[#171715]"
		/>
	)
}