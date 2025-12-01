import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary-600">
            MENSWEAR
          </Link>
          
          <div className="flex items-center space-x-6">
            <Link href="/products" className="text-gray-700 hover:text-primary-600">
              Shop
            </Link>
            <Link href="/cart" className="text-gray-700 hover:text-primary-600">
              Cart (0)
            </Link>
            <Link href="/admin" className="text-gray-700 hover:text-primary-600">
              Admin
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-br from-primary-900 to-primary-700 flex items-center justify-center text-white">
        <div className="text-center space-y-6 px-4">
          <h1 className="text-5xl md:text-6xl font-bold">
            Elevate Your Style
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 max-w-2xl mx-auto">
            Discover premium menswear designed for the modern gentleman
          </p>
          <div className="pt-4">
            <Link
              href="/products"
              className="inline-block bg-white text-primary-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-50 transition-colors"
            >
              Shop Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Shop by Category
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {['Shirts', 'Trousers', 'Outerwear'].map((category) => (
            <Link
              key={category}
              href={`/products?category=${category.toLowerCase()}`}
              className="group"
            >
              <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden mb-4">
                <div className="w-full h-full bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <span className="text-4xl font-bold text-white">{category[0]}</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-center group-hover:text-primary-600 transition-colors">
                {category}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">✓</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-600">
                Crafted from the finest materials
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">🚚</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Fast Shipping</h3>
              <p className="text-gray-600">
                Delivered to your door in days
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-xl">↺</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Easy Returns</h3>
              <p className="text-gray-600">
                30-day hassle-free returns
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">MENSWEAR</h3>
              <p className="text-gray-400">
                Premium menswear for the modern gentleman
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/products" className="hover:text-white">Shop</Link></li>
                <li><Link href="/about" className="hover:text-white">About</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/shipping" className="hover:text-white">Shipping Info</Link></li>
                <li><Link href="/returns" className="hover:text-white">Returns</Link></li>
                <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Menswear. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
