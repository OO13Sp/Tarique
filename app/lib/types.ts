export type Product = {
	id: number
	slug: string
	name: string
	price: number
	material: string | null
	gender: 'men' | 'women' | 'unisex'
	brand: { name: string; slug: string }
	images: string[]
	categories: string[]
}

export type Category = {
	name: string
	href: string
	image: string
}

