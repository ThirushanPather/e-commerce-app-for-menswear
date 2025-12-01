import { Product, Category, Order, OrderStatus, PaymentStatus } from '@prisma/client'

// Extended product type with relations
export type ProductWithDetails = Product & {
  category: Category
  sizes: { id: string; name: string; value: string }[]
  colors: { id: string; name: string; hexCode: string }[]
}

// Cart item type
export interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
  image: string
  size?: string
  color?: string
}

// Order with items
export type OrderWithItems = Order & {
  items: {
    id: string
    productId: string
    quantity: number
    price: number
    size?: string
    color?: string
    product: {
      name: string
      images: string[]
    }
  }[]
}

// Shipping address
export interface ShippingAddress {
  fullName: string
  address: string
  city: string
  province: string
  postalCode: string
  country: string
  phone: string
}

// Filter options
export interface ProductFilters {
  category?: string
  minPrice?: number
  maxPrice?: number
  sizes?: string[]
  colors?: string[]
  search?: string
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}
