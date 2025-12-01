const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function seed() {
  console.log('🌱 Seeding database...')

  // Create categories
  console.log('Creating categories...')
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Shirts',
        slug: 'shirts',
        description: 'Formal and casual shirts for every occasion',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Trousers',
        slug: 'trousers',
        description: 'Premium trousers and chinos',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Outerwear',
        slug: 'outerwear',
        description: 'Jackets, coats, and blazers',
      },
    }),
  ])
  console.log('✓ Categories created')

  // Create sizes
  console.log('Creating sizes...')
  const sizes = await Promise.all([
    prisma.size.create({ data: { name: 'Small', value: 'S' } }),
    prisma.size.create({ data: { name: 'Medium', value: 'M' } }),
    prisma.size.create({ data: { name: 'Large', value: 'L' } }),
    prisma.size.create({ data: { name: 'Extra Large', value: 'XL' } }),
    prisma.size.create({ data: { name: 'XXL', value: 'XXL' } }),
  ])
  console.log('✓ Sizes created')

  // Create colors
  console.log('Creating colors...')
  const colors = await Promise.all([
    prisma.color.create({ data: { name: 'Black', hexCode: '#000000' } }),
    prisma.color.create({ data: { name: 'White', hexCode: '#FFFFFF' } }),
    prisma.color.create({ data: { name: 'Navy', hexCode: '#001F3F' } }),
    prisma.color.create({ data: { name: 'Grey', hexCode: '#808080' } }),
    prisma.color.create({ data: { name: 'Blue', hexCode: '#0074D9' } }),
  ])
  console.log('✓ Colors created')

  // Create sample products
  console.log('Creating sample products...')
  await prisma.product.create({
    data: {
      name: 'Classic Oxford Shirt',
      slug: 'classic-oxford-shirt',
      description: 'Timeless oxford shirt crafted from premium cotton. Perfect for both formal and casual occasions.',
      price: 899.99,
      compareAtPrice: 1299.99,
      images: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800'],
      categoryId: categories[0].id,
      stock: 50,
      featured: true,
      published: true,
      sizes: {
        connect: sizes.slice(0, 5).map(s => ({ id: s.id })),
      },
      colors: {
        connect: [colors[1], colors[2], colors[4]].map(c => ({ id: c.id })),
      },
    },
  })

  await prisma.product.create({
    data: {
      name: 'Slim Fit Chinos',
      slug: 'slim-fit-chinos',
      description: 'Modern slim-fit chinos with a comfortable stretch. Essential wardrobe staple.',
      price: 1299.99,
      images: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800'],
      categoryId: categories[1].id,
      stock: 40,
      featured: true,
      published: true,
      sizes: {
        connect: sizes.map(s => ({ id: s.id })),
      },
      colors: {
        connect: [colors[0], colors[2], colors[3]].map(c => ({ id: c.id })),
      },
    },
  })

  await prisma.product.create({
    data: {
      name: 'Wool Blend Blazer',
      slug: 'wool-blend-blazer',
      description: 'Sophisticated blazer in premium wool blend. Tailored fit for a sharp silhouette.',
      price: 3499.99,
      compareAtPrice: 4999.99,
      images: ['https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800'],
      categoryId: categories[2].id,
      stock: 25,
      featured: true,
      published: true,
      sizes: {
        connect: sizes.slice(0, 4).map(s => ({ id: s.id })),
      },
      colors: {
        connect: [colors[0], colors[2]].map(c => ({ id: c.id })),
      },
    },
  })

  console.log('✓ Sample products created')

  console.log('\n✅ Database seeded successfully!')
  console.log('\nYou can now:')
  console.log('- Visit http://localhost:3000 to see the storefront')
  console.log('- Visit http://localhost:3000/admin to manage products')
  console.log('- Run "npm run db:studio" to view data in Prisma Studio')
}

seed()
  .catch((error) => {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
