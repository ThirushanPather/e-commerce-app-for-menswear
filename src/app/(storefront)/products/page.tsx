import { ProductGrid } from '@/components/products/ProductGrid'
import type { ProductWithDetails } from '@/types'

async function getProducts() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
    const res = await fetch(`${baseUrl}/api/products`, {
      cache: 'no-store',
    })

    if (!res.ok) {
      throw new Error('Failed to fetch products')
    }

    const data = await res.json()
    return data.data as ProductWithDetails[]
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

async function getCategories() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
    const res = await fetch(`${baseUrl}/api/categories`, {
      cache: 'no-store',
    })

    if (!res.ok) {
      throw new Error('Failed to fetch categories')
    }

    const data = await res.json()
    return data.data
  } catch (error) {
    console.error('Error fetching categories:', error)
    return []
  }
}

export default async function ProductsPage() {
  const products = await getProducts()
  const categories = await getCategories()

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="/" className="text-2xl font-bold text-primary-600">
            MENSWEAR
          </a>
          
          <div className="flex items-center space-x-6">
            <a href="/products" className="text-gray-900 font-medium">
              Shop
            </a>
            <a href="/cart" className="text-gray-700 hover:text-primary-600">
              Cart
            </a>
            <a href="/admin" className="text-gray-700 hover:text-primary-600">
              Admin
            </a>
          </div>
        </nav>
      </header>

      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
          <p className="mt-2 text-gray-600">Browse our collection of premium menswear</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="font-semibold text-gray-900 mb-4">Categories</h2>
              <div className="space-y-2">
                <a href="/products" className="block px-3 py-2 rounded hover:bg-gray-100 text-gray-700 font-medium">
                  All Products
                </a>
                {categories.map((category: any) => (
                  <a key={category.id} href={`/products?category=${category.slug}`} className="block px-3 py-2 rounded hover:bg-gray-100 text-gray-700">
                    {category.name}
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <main className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-600">Showing {products.length} products</p>
              
              <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm">
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <ProductGrid products={products} />
          </main>
        </div>
      </div>

      <footer className="bg-gray-900 text-white mt-16 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              &copy; 2025 Menswear. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}