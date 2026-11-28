import { Link } from 'react-router'
import type { Product } from '#app/lib/types'
import { cn } from '#app/utils/misc'
import { ProductCard } from './product-card'

type ProductGridProps = {
	products: Product[]
	eyebrow?: string
	title?: string
	viewAll?: {
		label: string
		to: string
	}
	className?: string
}

export function ProductGrid({
	products,
	eyebrow,
	title,
	viewAll,
	className,
}: ProductGridProps) {
	return (
		<section
			className={cn(
				'bg-[#F3EEDF] px-5 py-28 sm:px-8 lg:px-12 lg:py-40',
				className,
			)}
		>
			<div className="mx-auto max-w-[1700px]">
				{eyebrow || title ? (
					<div className="mb-14 text-center">
						{eyebrow ? (
							<p className="text-[10px] font-medium tracking-[0.22em] text-[#641E26] uppercase">
								{eyebrow}
							</p>
						) : null}

						{title ? (
							<h2 className="mt-5 font-normal tracking-[-0.025em] text-[#171715]">
								{title}
							</h2>
						) : null}
					</div>
				) : null}

				<div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
					{products.map((product) => (
						<ProductCard
							key={product.id}
							product={product}
						/>
					))}
				</div>

				{viewAll ? (
					<div className="mt-16 text-center">
						<Link
							to={viewAll.to}
							className="inline-flex items-center gap-3 border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase transition-opacity duration-300 hover:opacity-50"
						>
							{viewAll.label}
							<span>→</span>
						</Link>
					</div>
				) : null}
			</div>
		</section>
	)
}