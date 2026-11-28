import { Link } from 'react-router'
import type { Product } from '#app/lib/types'
import { productHref } from '#app/utils/links'
import { formatBDT } from '#app/utils/money'

export function ProductCard({ product }: { product: Product }) {
	return (
		<Link
			to={productHref(product.slug)}
			className="group block"
		>
			<div className="relative aspect-[4/5] overflow-hidden bg-[#E9E3D4]">
				<img
					src={product.images[0]}
					alt={product.name}
					className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.025]"
				/>

				<span
					aria-hidden="true"
					className="absolute top-4 right-4 flex size-9 items-center justify-center text-xl text-[#171715] transition-transform duration-300 group-hover:scale-105"
				>
					♡
				</span>
			</div>

			<div className="pt-5">
				<p className="font-[var(--font-display)] text-[1.3rem] leading-[1.2] font-medium tracking-[-0.01em] text-[#171715]">
					{product.name}
				</p>

				<div className="mt-2 flex items-center justify-between gap-4">
					{product.material ? (
						<span className="text-[12px] leading-[1.5] font-normal tracking-normal text-[#171715]/60">
							{product.material}
						</span>
					) : null}

					<span className="text-[13px] leading-[1.4] font-normal tracking-normal text-[#171715]">
						{formatBDT(product.price)}
					</span>
				</div>
			</div>
		</Link>
	)
}