import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params
    
    // Fetch product with all relations
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        sizes: true,
        colors: true,
      },
    })
    
    // Check if product exists and is published
    if (!product) {
      return NextResponse.json(
        {
          success: false,
          error: 'Product not found',
        },
        { status: 404 }
      )
    }
    
    if (!product.published) {
      return NextResponse.json(
        {
          success: false,
          error: 'Product not available',
        },
        { status: 404 }
      )
    }
    
    return NextResponse.json({
      success: true,
      data: product,
    })
    
  } catch (error) {
    console.error('Error fetching product:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch product',
      },
      { status: 500 }
    )
  }
}