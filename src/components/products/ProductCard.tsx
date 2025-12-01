'use client'

import Link from 'next/link'
import Image from 'next/image'
import { formatPrice, calculateDiscount, isOnSale } from '@/lib/utils'
import type { ProductWithDetails } from '@/types'

interface ProductCardProps {
  product: ProductWithDetails
}

export function ProductCard({ product }: ProductCardProps) {
  const onSale = isOnSale(product.price, product.compareAtPrice)
  const discount = onSale && product.compareAtPrice 
    ? calculateDiscount(product.price, product.compareAtPrice)
    : 0

  return (
    <Link 
      href={`/products/${product.slug}`}
      className="group block"
    >
      <div className="card overflow-hidden">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <Image
            src={product.images[0] || '/placeholder.png'}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Sale Badge */}
          {onSale && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
              {discount}% OFF
            </div>
          )}
          
          {/* Stock Badge */}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-white text-gray-900 px-4 py-2 rounded font-semibold">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          <p className="text-sm text-gray-500 mb-1">
            {product.category.name}
          </p>
          
          {/* Product Name */}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>
          
          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            
            {onSale && product.compareAtPrice && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
          
          {/* Available Colors */}
          {product.colors.length > 0 && (
            <div className="flex gap-1 mt-3">
              {product.colors.slice(0, 5).map((color) => (
                <div
                  key={color.id}
                  className="w-6 h-6 rounded-full border-2 border-gray-300"
                  style={{ backgroundColor: color.hexCode }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 5 && (
                <div className="w-6 h-6 rounded-full border-2 border-gray-300 bg-gray-100 flex items-center justify-center text-xs">
                  +{product.colors.length - 5}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}