import { type RouteConfig, index, route } from '@react-router/dev/routes'

export default [
	
	index('routes/home.tsx'),
	route('shop', 'routes/shop.tsx'),
	route('art', 'routes/art.tsx'),
	route('decor', 'routes/decor.tsx'),
	route('women', 'routes/women.tsx'),
	route('men', 'routes/men.tsx'),
	route('watches', 'routes/watches.tsx'),
	route('products/:slug', 'routes/product.tsx'),
	route('collections', 'routes/collections.tsx'),
	route('gifts', 'routes/gifts.tsx'),
	route('search', 'routes/search.tsx'),
	route('wishlist', 'routes/wishlist.tsx'),
	route('cart', 'routes/cart.tsx'),
	route('checkout', 'routes/checkout.tsx'),
	route('account', 'routes/account.tsx'),
	route('about', 'routes/about.tsx'),
	route('contact', 'routes/contact.tsx'),
	route('faq', 'routes/faq.tsx'),
	 
	route('jewelry-care', 'routes/jewelry-care.tsx'),
	 

	
] satisfies RouteConfig
