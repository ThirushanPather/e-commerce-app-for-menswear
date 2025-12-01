# Menswear E-Commerce Platform

A modern, production-ready e-commerce platform for menswear built with Next.js 14, TypeScript, Prisma, and PostgreSQL.

## Features

- 🛍️ Product catalog with categories, sizes, and colors
- 🛒 Shopping cart functionality
- 💳 Stripe payment integration
- 👔 Admin dashboard for product management
- 📱 Fully responsive design
- 🔐 Secure admin authentication
- 📦 Order management system
- 🎨 Modern UI with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payment**: Stripe
- **Image Storage**: Cloudinary (optional)
- **Deployment**: Docker ready

## Prerequisites

- Node.js 18+ installed
- Docker and Docker Compose installed
- Stripe account (for payment processing)
- Cloudinary account (optional, for image uploads)

## Getting Started

### 1. Clone and Setup

```bash
# Extract the zip file and navigate to the directory
cd menswear-ecommerce

# Copy environment variables
cp .env.example .env

# Edit .env and add your credentials
# - Generate NEXTAUTH_SECRET: openssl rand -base64 32
# - Add Stripe keys from dashboard.stripe.com
# - Add Cloudinary credentials (optional)
```

### 2. Start with Docker

```bash
# Start the database and application
docker-compose up -d

# View logs
docker-compose logs -f app
```

The application will be available at: http://localhost:3000

### 3. Initialize Database

```bash
# Push database schema (first time only)
docker-compose exec app npm run db:push

# Or if you want to use migrations
docker-compose exec app npm run db:migrate
```

### 4. Create Admin User

You'll need to create an admin user to access the admin dashboard:

```bash
# Connect to the container
docker-compose exec app sh

# Run Node.js console
node

# In Node console, paste this (replace with your details):
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function createAdmin() {
  const hashedPassword = await bcrypt.hash('your-secure-password', 10);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  });
  console.log('Admin created:', admin);
}

createAdmin().then(() => process.exit(0));
```

### 5. Access the Application

- **Storefront**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin
- **Database Studio**: Run `docker-compose exec app npm run db:studio` then visit http://localhost:5555

## Project Structure

```
menswear-ecommerce/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── (storefront)/      # Customer-facing pages
│   │   │   ├── page.tsx       # Homepage
│   │   │   ├── products/      # Product pages
│   │   │   ├── cart/          # Shopping cart
│   │   │   └── checkout/      # Checkout
│   │   ├── admin/             # Admin dashboard
│   │   │   ├── products/      # Product management
│   │   │   ├── orders/        # Order management
│   │   │   └── login/         # Admin login
│   │   └── api/               # API routes
│   ├── components/            # Reusable components
│   ├── lib/                   # Utilities & configs
│   │   ├── prisma.ts         # Database client
│   │   ├── auth.ts           # Auth configuration
│   │   ├── store.ts          # Cart state management
│   │   └── utils.ts          # Helper functions
│   └── types/                 # TypeScript types
├── docker-compose.yml         # Docker configuration
├── Dockerfile                 # Docker image definition
└── package.json              # Dependencies
```

## Development Workflow

### Running Locally (without Docker)

```bash
# Install dependencies
npm install

# Start PostgreSQL separately
# Update DATABASE_URL in .env to point to your local PostgreSQL

# Push database schema
npm run db:push

# Start development server
npm run dev
```

### Database Management

```bash
# Open Prisma Studio (database GUI)
npm run db:studio

# Create a new migration
npm run db:migrate

# Reset database (caution: deletes all data)
npx prisma migrate reset
```

### Adding Products

1. Log in to admin dashboard: http://localhost:3000/admin
2. Navigate to Products section
3. Click "Add New Product"
4. Fill in product details, upload images
5. Set stock levels and publish

## Environment Variables

Required environment variables (see `.env.example`):

```env
# Database
DATABASE_URL="postgresql://..."

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generated-secret"

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Cloudinary (optional)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="..."
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."
```

## Deployment

### Production Build

```bash
# Build for production
docker build -t menswear-ecommerce .

# Run production container
docker run -p 3000:3000 --env-file .env menswear-ecommerce
```

### Recommended Hosting Options

1. **Vercel** (Easiest for Next.js)
   - Connect GitHub repository
   - Add environment variables
   - Deploy automatically
   - Cost: $0-20/month

2. **Railway** / **Render**
   - Deploy from GitHub
   - Includes database hosting
   - Cost: $20-50/month

3. **DigitalOcean** / **AWS**
   - More control, requires setup
   - Use Docker Compose
   - Cost: $20-100/month

### Database Hosting

For production, use managed PostgreSQL:
- **Neon**: Free tier available, pay as you grow
- **Supabase**: Free tier with 500MB database
- **Railway**: Integrated with app hosting
- **AWS RDS**: Enterprise-grade, higher cost

## Common Tasks

### Adding Categories

```typescript
// In Prisma Studio or via API
{
  name: "Shirts",
  slug: "shirts",
  description: "Formal and casual shirts"
}
```

### Managing Orders

Orders are automatically created when customers complete checkout. Access them via:
- Admin Dashboard → Orders
- Or query directly via Prisma Studio

### Updating Stock

Stock is automatically decremented when orders are placed. Update manually via:
- Admin Dashboard → Products → Edit Product → Stock field

## Security Notes

- Change default admin password immediately
- Use strong NEXTAUTH_SECRET in production
- Enable Stripe webhook signature verification
- Use HTTPS in production (automatic on Vercel/Railway)
- Keep dependencies updated: `npm audit`

## Troubleshooting

### Database Connection Issues
```bash
# Check if PostgreSQL is running
docker-compose ps

# Restart database
docker-compose restart postgres
```

### Port Already in Use
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process or change port in docker-compose.yml
```

### Schema Sync Issues
```bash
# Reset and recreate database
docker-compose exec app npm run db:push -- --force-reset
```

## Support

For issues or questions:
1. Check logs: `docker-compose logs -f`
2. Verify environment variables in `.env`
3. Ensure all dependencies are installed
4. Check database connection

## Next Steps

After setup, you should:
1. ✅ Create admin account
2. ✅ Add product categories
3. ✅ Add initial products with images
4. ✅ Configure Stripe webhook
5. ✅ Test checkout flow
6. ✅ Set up email notifications (optional)
7. ✅ Deploy to production

## License

Proprietary - All rights reserved
