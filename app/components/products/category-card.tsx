import { Link } from 'react-router'
import type { Category } from '#app/lib/types'

type CategoryCardProps = {
	category: Category
}

export function CategoryCard({ category }: CategoryCardProps) {
	return (
		<Link to={category.href} className="group block">
			<div className="aspect-[4/5] overflow-hidden bg-[#E9E3D4]">
				<img
					src={category.image}
					alt={category.name}
					className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
				/>
			</div>

			<div className="mt-5 flex items-center justify-between gap-4">
				<h4 className="font-normal tracking-[-0.015em] text-[#171715]">
					{category.name}
				</h4>

				<span className="text-[#171715] transition-transform duration-300 group-hover:translate-x-1">
					→
				</span>
			</div>
		</Link>
	)
}