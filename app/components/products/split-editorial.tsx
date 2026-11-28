import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '#app/utils/misc'

type SplitEditorialProps = {
	eyebrow: string
	title: ReactNode
	body: string
	image: {
		src: string
		alt: string
	}
	links?: {
		label: string
		to: string
	}[]
	imagePosition?: 'left' | 'right'
	theme?: 'light' | 'soft' | 'dark'
	minHeight?: string
	layout?: 'split' | 'feature'
}

export function SplitEditorial({
	eyebrow,
	title,
	body,
	image,
	links,
	imagePosition = 'left',
	theme = 'light',
	minHeight = 'lg:min-h-[740px]',
	layout = 'split',
}: SplitEditorialProps) {
	const themeClasses = {
		light: 'bg-[#F3EEDF]',
		soft: 'bg-[#F8F5EC]',
		dark: 'bg-[#641E26]',
	}

	const isDark = theme === 'dark'

	const eyebrowClasses = isDark
		? 'text-white'
		: 'text-[#641E26]'

	const titleClasses = isDark
		? 'text-white'
		: 'text-[#171715]'

	const bodyClasses = isDark
		? 'text-white/75'
		: 'text-[#171715]/70'

	const linkClasses = isDark
		? 'border-white text-white'
		: 'border-[#171715] text-[#171715]'

	if (layout === 'feature') {
		return (
			<section
				className={cn(
					themeClasses[theme],
					'px-6 py-28 sm:px-10 lg:px-16 lg:py-40 xl:px-24',
				)}
			>
				<div className="mx-auto grid max-w-[1500px] items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
					<div className="max-w-[520px]">
						<p
							className={cn(
								'text-[10px] font-medium tracking-[0.22em] uppercase',
								eyebrowClasses,
							)}
						>
							{eyebrow}
						</p>

						<h2
							className={cn(
								'mt-5 max-w-[9ch] font-normal tracking-[-0.025em]',
								titleClasses,
							)}
						>
							{title}
						</h2>

						<p
							className={cn(
								'mt-9 max-w-[440px] font-normal tracking-normal',
								bodyClasses,
							)}
						>
							{body}
						</p>

						{links?.length ? (
							<div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
								{links.map((link) => (
									<Link
										key={link.to}
										to={link.to}
										className={cn(
											'border-b pb-1 text-[10px] font-medium tracking-[0.17em] uppercase transition-opacity duration-300 hover:opacity-50',
											linkClasses,
										)}
									>
										{link.label}
									</Link>
								))}
							</div>
						) : null}
					</div>

					<div className="aspect-[4/3] overflow-hidden">
						<img
							src={image.src}
							alt={image.alt}
							className="h-full w-full object-cover"
						/>
					</div>
				</div>
			</section>
		)
	}

	const content = (
		<div className="flex items-center px-7 py-24 sm:px-12 lg:px-20 xl:px-28">
			<div className="max-w-[520px]">
				<p
					className={cn(
						'text-[10px] font-medium tracking-[0.22em] uppercase',
						eyebrowClasses,
					)}
				>
					{eyebrow}
				</p>

				<h2
					className={cn(
						'mt-5 max-w-[9ch] font-normal tracking-[-0.025em]',
						titleClasses,
					)}
				>
					{title}
				</h2>

				<p
					className={cn(
						'mt-9 max-w-[440px] font-normal tracking-normal',
						bodyClasses,
					)}
				>
					{body}
				</p>

				{links?.length ? (
					<div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
						{links.map((link) => (
							<Link
								key={link.to}
								to={link.to}
								className={cn(
									'border-b pb-1 text-[10px] font-medium tracking-[0.17em] uppercase transition-opacity duration-300 hover:opacity-50',
									linkClasses,
								)}
							>
								{link.label}
							</Link>
						))}
					</div>
				) : null}
			</div>
		</div>
	)

	const imageBlock = (
		<div className={cn('min-h-[600px]', minHeight)}>
			<img
				src={image.src}
				alt={image.alt}
				className="h-full w-full object-cover"
			/>
		</div>
	)

	return (
		<section
			className={cn(
				'grid lg:grid-cols-2',
				themeClasses[theme],
			)}
		>
			{imagePosition === 'left' ? (
				<>
					{imageBlock}
					{content}
				</>
			) : (
				<>
					<div className="order-2 lg:order-1">
						{content}
					</div>

					<div className="order-1 lg:order-2">
						{imageBlock}
					</div>
				</>
			)}
		</section>
	)
}