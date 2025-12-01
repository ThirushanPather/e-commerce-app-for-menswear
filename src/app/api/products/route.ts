import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    
    // Get query parameters
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const sort = searchParams.get('sort') || 'newest'
    const limit = parseInt(searchParams.get('limit') || '50')
    
    // Build where clause for filtering
    const where: any = {
      published: true, // Only show published products
    }
    
    // Category filter
    if (category) {
      where.category = {
        slug: category,
      }
    }
    
    // Search filter (searches in name and description)
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ]
    }
    
    // Price range filter
    if (minPrice || maxPrice) {
      where.price = {}
      if (minPrice) where.price.gte = parseFloat(minPrice)
      if (maxPrice) where.price.lte = parseFloat(maxPrice)
    }
    
    // Determine sort order
    let orderBy: any = { createdAt: 'desc' } // Default: newest first
    
    switch (sort) {
      case 'price-asc':
        orderBy = { price: 'asc' }
        break
      case 'price-desc':
        orderBy = { price: 'desc' }
        break
      case 'name-asc':
        orderBy = { name: 'asc' }
        break
      case 'oldest':
        orderBy = { createdAt: 'asc' }
        break
    }
    
    // Fetch products with relations
    const products = await prisma.product.findMany({
      where,
      include: {
        category: true,
        sizes: true,
        colors: true,
      },
      orderBy,
      take: limit,
    })
    
    // Get total count for pagination
    const totalCount = await prisma.product.count({ where })
    
    return NextResponse.json({
      success: true,
      data: products,
      meta: {
        total: totalCount,
        count: products.length,
      },
    })
    
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch products',
      },
      { status: 500 }
    )
  }
}