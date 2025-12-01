# Quick Start Guide

Follow these steps to get your menswear e-commerce site up and running:

## Prerequisites
- Docker and Docker Compose installed
- Node.js 18+ (if running without Docker)
- Code editor (VS Code recommended)

## Setup Steps

### 1. Initial Setup (5 minutes)

```bash
# Navigate to the project
cd menswear-ecommerce

# Copy environment file
cp .env.example .env

# Edit .env and add your credentials
# You need:
# - NEXTAUTH_SECRET (generate with: openssl rand -base64 32)
# - Stripe keys (get from https://dashboard.stripe.com)
# - Cloudinary keys (optional, get from https://cloudinary.com)
```

### 2. Start with Docker (2 minutes)

```bash
# Option 1: Use the setup script
./setup.sh

# Option 2: Manual setup
docker-compose up -d
docker-compose exec app npm run db:push
```

### 3. Create Admin User (1 minute)

```bash
# Method 1: Using the script
docker-compose exec app node scripts/create-admin.js admin@example.com YourSecurePassword123

# Method 2: Manual
docker-compose exec app sh
node scripts/create-admin.js your@email.com your-password "Your Name"
```

### 4. Seed Sample Data (Optional)

```bash
# Add sample products, categories, sizes, colors
docker-compose exec app node scripts/seed.js
```

### 5. Access Your Site

- **Storefront**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
- **Database GUI**: `docker-compose exec app npm run db:studio` → http://localhost:5555

## What's Included

✅ **Database Schema**
- Products with images, sizes, colors
- Categories
- Shopping cart
- Orders and order items
- Admin users

✅ **Frontend**
- Responsive homepage
- Product catalog (to be built)
- Shopping cart (to be built)
- Checkout flow (to be built)

✅ **Backend**
- REST API routes
- Stripe payment integration
- Admin authentication
- Order management

✅ **Admin Panel**
- Product management
- Order tracking
- Inventory control
- User management

## Next Development Steps

Now that the foundation is ready, here's what to build next:

### Phase 1: Product Pages (Priority 1)
1. Products listing page with filters
2. Product detail page
3. Add to cart functionality

### Phase 2: Cart & Checkout (Priority 2)
4. Shopping cart page
5. Checkout form
6. Stripe payment integration

### Phase 3: Admin Features (Priority 3)
7. Admin product management UI
8. Order management dashboard
9. Image upload functionality

### Phase 4: Polish (Priority 4)
10. Email notifications
11. Order confirmation pages
12. Error handling
13. Loading states

## Development Commands

```bash
# View logs
docker-compose logs -f app

# Stop containers
docker-compose down

# Restart after code changes
docker-compose restart app

# Database management
docker-compose exec app npm run db:studio  # GUI
docker-compose exec app npm run db:push    # Sync schema
docker-compose exec app npm run db:migrate # Create migration

# Access container shell
docker-compose exec app sh
```

## Troubleshooting

**Container won't start?**
```bash
docker-compose down -v
docker-compose up --build
```

**Database connection error?**
- Check DATABASE_URL in .env
- Ensure PostgreSQL container is running: `docker-compose ps`

**Port 3000 in use?**
- Change port in docker-compose.yml
- Or stop the other process: `lsof -i :3000`

## Project Structure Overview

```
menswear-ecommerce/
├── src/
│   ├── app/                 # Next.js pages & routes
│   │   ├── (storefront)/   # Customer pages
│   │   ├── admin/          # Admin dashboard
│   │   └── api/            # API endpoints
│   ├── components/         # React components
│   ├── lib/               # Utilities & config
│   └── types/             # TypeScript types
├── prisma/
│   └── schema.prisma      # Database schema
├── scripts/               # Utility scripts
└── docker-compose.yml     # Docker config
```

## Support & Resources

- **Prisma Docs**: https://www.prisma.io/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Stripe Docs**: https://stripe.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs

## Ready to Continue?

Your foundation is set up! You can now:
1. Start building the product pages
2. Implement the cart functionality
3. Add the checkout flow
4. Build the admin dashboard

Would you like to start with any specific feature?
