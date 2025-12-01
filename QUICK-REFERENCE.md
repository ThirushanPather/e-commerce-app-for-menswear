# Quick Reference Card

## Essential Commands

### Starting the Project
```bash
docker-compose up -d                    # Start everything
docker-compose logs -f app             # View logs
docker-compose down                    # Stop everything
```

### Database Operations
```bash
docker-compose exec app npm run db:studio    # Open GUI at localhost:5555
docker-compose exec app npm run db:push      # Sync schema to database
docker-compose exec app npm run db:migrate   # Create migration
```

### Admin User Management
```bash
# Create admin user
docker-compose exec app node scripts/create-admin.js email@example.com password123

# Seed sample data
docker-compose exec app node scripts/seed.js
```

### Development
```bash
# Install package
docker-compose exec app npm install package-name

# Rebuild after changes
docker-compose down && docker-compose up --build

# Access container shell
docker-compose exec app sh
```

## Important URLs

- **Storefront**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin
- **Database GUI**: http://localhost:5555 (after running db:studio)
- **API Base**: http://localhost:3000/api

## File Locations

### Add New Pages
- Customer pages: `src/app/(storefront)/[page-name]/page.tsx`
- Admin pages: `src/app/admin/[page-name]/page.tsx`
- API routes: `src/app/api/[route-name]/route.ts`

### Add Components
- UI components: `src/components/ui/`
- Layout components: `src/components/layout/`
- Product components: `src/components/products/`

### Modify Database
- Schema: `prisma/schema.prisma`
- Then run: `npm run db:push`

## Environment Variables

Critical variables in `.env`:
```
DATABASE_URL="postgresql://..."           # Database connection
NEXTAUTH_SECRET="..."                     # Auth secret (generate new)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="..." # Stripe public key
STRIPE_SECRET_KEY="..."                   # Stripe secret key
```

## Common Tasks

### Add a New Product (Admin UI - To Be Built)
1. Login to admin panel
2. Navigate to Products
3. Click "Add New"
4. Fill in details, upload images
5. Set stock and publish

### Test Stripe Payment
Use test card: `4242 4242 4242 4242`
- Any future expiry date
- Any 3-digit CVC
- Any postal code

### Deploy to Production

**Vercel:**
1. Push code to GitHub
2. Import repository on Vercel
3. Add environment variables
4. Deploy

**Railway:**
1. Connect GitHub repository
2. Add PostgreSQL database
3. Set environment variables
4. Deploy

## Database Schema Quick Reference

```
Products
├── name, slug, description
├── price, compareAtPrice
├── images[] (URLs)
├── categoryId
├── stock, published
└── Relations: sizes[], colors[]

Orders
├── orderNumber (unique)
├── customerEmail, customerName
├── status, paymentStatus
├── total, subtotal, tax
└── shippingAddress (JSON)

Users (Admin)
├── email (unique)
├── password (hashed)
└── role (ADMIN/CUSTOMER)
```

## Troubleshooting

**Port already in use:**
```bash
lsof -i :3000                          # Find process
kill -9 <PID>                          # Kill process
# Or change port in docker-compose.yml
```

**Database connection error:**
```bash
docker-compose restart postgres        # Restart database
docker-compose logs postgres           # Check logs
```

**Changes not reflecting:**
```bash
docker-compose restart app             # Restart app
# Or rebuild: docker-compose up --build
```

**Permission denied:**
```bash
sudo chmod +x setup.sh                 # Make script executable
sudo chown -R $USER:$USER .           # Fix ownership
```

## Development Checklist

### Before Starting Feature
- [ ] Pull latest code
- [ ] Start Docker containers
- [ ] Check database is up
- [ ] Review relevant documentation

### After Completing Feature
- [ ] Test manually in browser
- [ ] Check console for errors
- [ ] Test on mobile size
- [ ] Commit code with clear message

### Before Deploying
- [ ] Test all user flows
- [ ] Check environment variables
- [ ] Review security settings
- [ ] Test with Stripe test mode
- [ ] Backup database

## Project Status

### ✅ Complete
- Project structure
- Docker environment
- Database schema
- Authentication system
- Cart state management
- Basic homepage
- Admin login placeholder

### 🚧 In Progress (Your Work)
- Product listing pages
- Product detail pages
- Shopping cart page
- Checkout flow
- Admin dashboard
- Payment integration

### 📋 Planned
- Email notifications
- Order tracking
- Customer accounts
- Search functionality
- Analytics dashboard

## Key Files to Know

```
.env                          # Environment variables (DO NOT COMMIT)
docker-compose.yml            # Docker configuration
prisma/schema.prisma          # Database schema
src/lib/prisma.ts            # Database client
src/lib/auth.ts              # Authentication config
src/lib/store.ts             # Cart state management
src/types/index.ts           # TypeScript types
```

## Helpful Snippets

### Create API Route
```typescript
// src/app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const products = await prisma.product.findMany({
    include: { category: true },
  })
  return NextResponse.json(products)
}
```

### Create Page Component
```typescript
// src/app/(storefront)/products/page.tsx
export default async function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold">Products</h1>
      {/* Your content */}
    </div>
  )
}
```

### Database Query Example
```typescript
const products = await prisma.product.findMany({
  where: { published: true },
  include: {
    category: true,
    sizes: true,
    colors: true,
  },
  orderBy: { createdAt: 'desc' },
  take: 10,
})
```

## Getting Help

1. **Documentation**: Check README.md, ARCHITECTURE.md, ROADMAP.md
2. **Logs**: `docker-compose logs -f app`
3. **Database**: Open Prisma Studio to inspect data
4. **Official Docs**:
   - Next.js: https://nextjs.org/docs
   - Prisma: https://www.prisma.io/docs
   - Stripe: https://stripe.com/docs

## Next Steps

1. Read PROJECT-SUMMARY.md
2. Follow QUICKSTART.md to set up
3. Review ROADMAP.md for development plan
4. Start building features!

---

**Remember**: The foundation is solid. Follow the roadmap, take it step by step, and you'll have a production-ready e-commerce site in 6-7 weeks. Good luck! 🚀
