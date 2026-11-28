import { Link } from 'react-router'
import type { Category } from '#app/lib/types'
import { CategoryCard } from './category-card'

type CategoryGridProps = {
	categories: Category[]
	eyebrow?: string
	title?: string
	viewAll?: {
		label: string
		to: string
	}
}

export function CategoryGrid({
	categories,
	eyebrow,
	title,
	viewAll,
}: CategoryGridProps) {
	return (
		<section className="bg-[#F8F5EC] px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
			<div className="mx-auto max-w-[1700px]">
				<div className="mb-14 flex items-end justify-between gap-8 lg:mb-16">
					<div>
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

					{viewAll ? (
						<Link
							to={viewAll.to}
							className="hidden border-b border-[#171715] pb-1 text-[10px] font-medium tracking-[0.17em] text-[#171715] uppercase transition-opacity duration-300 hover:opacity-50 sm:block"
						>
							{viewAll.label}
						</Link>
					) : null}
				</div>

				<div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
					{categories.map((category) => (
						<CategoryCard
							key={category.href}
							category={category}
						/>
					))}
				</div>
			</div>
		</section>
	)
}