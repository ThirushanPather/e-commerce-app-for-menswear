# Architecture Documentation

## System Overview

This is a modern, production-ready e-commerce platform built as a monolithic Next.js application with the following architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT BROWSER                        │
│  (React Components, Client-side State Management)            │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ HTTP/HTTPS
                     │
┌────────────────────▼────────────────────────────────────────┐
│                    NEXT.JS APPLICATION                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              APP ROUTER (src/app/)                    │  │
│  │  • Storefront Pages (SSR/SSG)                        │  │
│  │  • Admin Dashboard (CSR)                             │  │
│  │  • API Routes (/api/)                                │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              BUSINESS LOGIC LAYER                     │  │
│  │  • Authentication (NextAuth.js)                      │  │
│  │  • Cart Management (Zustand)                         │  │
│  │  • Payment Processing (Stripe)                       │  │
│  │  • Image Upload (Cloudinary)                         │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              DATA ACCESS LAYER                        │  │
│  │  • Prisma ORM                                        │  │
│  │  • Database Queries                                  │  │
│  │  • Data Validation (Zod)                            │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────────┘
                     │
                     │ PostgreSQL Protocol
                     │
┌────────────────────▼────────────────────────────────────────┐
│                   POSTGRESQL DATABASE                        │
│  • Products, Categories, Orders                             │
│  • Users, Cart, Inventory                                   │
│  • Relational Data with Foreign Keys                        │
└─────────────────────────────────────────────────────────────┘

EXTERNAL SERVICES:
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│    Stripe    │  │  Cloudinary  │  │    Email     │
│   Payment    │  │    Image     │  │   Service    │
│  Processing  │  │   Storage    │  │  (Optional)  │
└──────────────┘  └──────────────┘  └──────────────┘
```

## Technology Stack

### Frontend
- **Framework**: Next.js 14 with App Router
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **State Management**: Zustand (for cart)
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js 18+
- **API**: Next.js API Routes
- **Authentication**: NextAuth.js
- **Database**: PostgreSQL
- **ORM**: Prisma

### External Services
- **Payment**: Stripe
- **Image Storage**: Cloudinary (optional)
- **Email**: (To be configured)

### DevOps
- **Containerization**: Docker
- **Development**: Docker Compose
- **Database Management**: Prisma Studio

## Database Schema

```
Users (Admin Authentication)
├── id (Primary Key)
├── email (Unique)
├── password (Hashed)
├── role (ADMIN/CUSTOMER)
└── timestamps

Products
├── id (Primary Key)
├── name
├── slug (Unique, URL-friendly)
├── description
├── price
├── compareAtPrice (for sales)
├── images[] (Array of URLs)
├── categoryId (Foreign Key)
├── stock (Inventory count)
├── published (Boolean)
├── timestamps
└── Relations: Category, Sizes[], Colors[]

Categories
├── id (Primary Key)
├── name (Unique)
├── slug (Unique)
├── description
└── timestamps

Orders
├── id (Primary Key)
├── orderNumber (Unique)
├── userId (Foreign Key, optional)
├── customerEmail
├── customerName
├── status (PENDING/PROCESSING/SHIPPED/DELIVERED)
├── paymentStatus (PENDING/PAID/FAILED)
├── shippingAddress (JSON)
├── subtotal, tax, shippingCost, total
├── paymentIntentId (Stripe)
└── timestamps

Cart (Session-based)
├── id (Primary Key)
├── items[] (CartItem[])
└── timestamps
```

## Data Flow

### Customer Journey
```
1. Browse Products
   └→ GET /api/products → Prisma Query → PostgreSQL

2. Add to Cart
   └→ Client-side Zustand store (localStorage)

3. Checkout
   └→ POST /api/checkout → Create Order → Stripe Payment Intent

4. Payment
   └→ Stripe Checkout → Webhook → Update Order Status

5. Confirmation
   └→ Display Order Details → Email Notification
```

### Admin Workflow
```
1. Login
   └→ POST /api/auth/signin → NextAuth → Verify credentials

2. Add Product
   └→ Upload Images → Cloudinary → Get URLs
   └→ POST /api/admin/products → Prisma Create → PostgreSQL

3. Manage Orders
   └→ GET /api/admin/orders → Prisma Query → Display Dashboard
   └→ PATCH /api/admin/orders/:id → Update Status

4. Update Inventory
   └→ PATCH /api/admin/products/:id → Update Stock
```

## Security Architecture

### Authentication
- **Method**: Session-based with JWT tokens (NextAuth.js)
- **Storage**: HTTP-only cookies
- **Password**: Bcrypt hashing with salt rounds = 10
- **Role-based Access Control**: ADMIN vs CUSTOMER roles

### API Security
```typescript
Middleware Stack:
1. CORS Headers
2. Rate Limiting (planned)
3. Authentication Check (NextAuth)
4. Authorization (role verification)
5. Input Validation (Zod schemas)
6. Business Logic
7. Error Handling
```

### Payment Security
- **PCI Compliance**: Handled by Stripe (no card data stored)
- **Webhook Verification**: Stripe signature validation
- **HTTPS Only**: Enforced in production

## Performance Optimizations

### Frontend
- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: Next.js Image component
- **Static Generation**: For product pages (ISR)
- **Client Caching**: React Query / SWR (planned)

### Backend
- **Database Indexing**: On frequently queried fields (slug, categoryId)
- **Connection Pooling**: Prisma default pool
- **Query Optimization**: Prisma select, include

### Caching Strategy (Planned)
```
1. Static Pages: ISR with 60s revalidation
2. Product Images: CDN caching (Cloudinary)
3. API Responses: Redis cache (future)
4. Database Queries: Prisma query caching
```

## Scalability Considerations

### Current Architecture (Small Scale)
- **Expected Load**: <1,000 daily users
- **Database**: Single PostgreSQL instance
- **Hosting**: Vercel/Railway/Render
- **Cost**: $20-85/month

### Future Scaling Options

**Medium Scale (1K-10K users)**
```
- Database: Read replicas
- Caching: Redis layer
- CDN: Cloudflare for static assets
- Search: Elasticsearch/Algolia
- Cost: $100-300/month
```

**Large Scale (10K+ users)**
```
- Database: Horizontal sharding
- Services: Microservices architecture
- Queue: Bull/RabbitMQ for async tasks
- Monitoring: DataDog/New Relic
- Cost: $500+/month
```

## Deployment Architecture

### Development Environment
```
Docker Compose Setup:
├── PostgreSQL Container (Port 5432)
├── Next.js Container (Port 3000)
└── Shared Network (menswear-network)

Volumes:
├── postgres_data (Database persistence)
└── node_modules (Dependency cache)
```

### Production Environment (Recommended)

**Option 1: Vercel + Neon (Simplest)**
```
Frontend/Backend: Vercel
Database: Neon PostgreSQL
Images: Cloudinary
Monitoring: Vercel Analytics
```

**Option 2: Railway (All-in-one)**
```
Application: Railway (Docker deploy)
Database: Railway PostgreSQL
Images: Cloudinary
Backups: Automated by Railway
```

**Option 3: AWS (Most Control)**
```
Application: ECS/EC2 with Docker
Database: RDS PostgreSQL
Images: S3 + CloudFront
Load Balancer: ALB
```

## Monitoring & Logging

### Current Setup
- Development logs: Console output
- Database logs: Prisma query logs
- Error tracking: Next.js error boundaries

### Production Requirements
- **Application Monitoring**: Vercel Analytics / Sentry
- **Database Monitoring**: Connection pooling metrics
- **Performance**: Lighthouse CI
- **Uptime**: UptimeRobot / Pingdom
- **Logs**: Centralized logging (Papertrail / CloudWatch)

## Testing Strategy (Planned)

```
Testing Pyramid:
├── Unit Tests (Jest)
│   ├── Utility functions
│   ├── API handlers
│   └── Components
├── Integration Tests (Playwright)
│   ├── API routes
│   └── Database operations
└── E2E Tests (Playwright)
    ├── Customer checkout flow
    └── Admin product management
```

## API Documentation

### Public Endpoints
```
GET    /api/products              # List products
GET    /api/products/:slug        # Product details
GET    /api/categories            # List categories
POST   /api/checkout              # Create order
POST   /api/webhooks/stripe       # Stripe webhooks
```

### Admin Endpoints (Protected)
```
GET    /api/admin/products        # List all products
POST   /api/admin/products        # Create product
PATCH  /api/admin/products/:id    # Update product
DELETE /api/admin/products/:id    # Delete product
GET    /api/admin/orders          # List orders
PATCH  /api/admin/orders/:id      # Update order status
```

## Backup Strategy

### Database Backups
- **Development**: Docker volume snapshots
- **Production**: Daily automated backups (hosting provider)
- **Retention**: 30 days
- **Testing**: Monthly restore tests

### Code Backups
- **Repository**: Git (GitHub/GitLab)
- **Branches**: main, staging, feature/*
- **Tags**: Version releases

## Disaster Recovery

### RTO (Recovery Time Objective): 1 hour
### RPO (Recovery Point Objective): 24 hours

**Recovery Steps:**
1. Restore database from latest backup
2. Deploy last known good version from Git
3. Verify Stripe webhook configuration
4. Test checkout flow
5. Monitor error logs

## Future Enhancements

### Phase 1 (Months 1-3)
- [ ] Complete product catalog
- [ ] Implement full checkout
- [ ] Admin dashboard UI
- [ ] Email notifications

### Phase 2 (Months 4-6)
- [ ] Product search
- [ ] Wishlist functionality
- [ ] Customer reviews
- [ ] Inventory alerts

### Phase 3 (Months 7-12)
- [ ] Multi-currency support
- [ ] International shipping
- [ ] Advanced analytics
- [ ] Marketing automation

## Maintenance Schedule

**Daily:**
- Monitor error logs
- Check payment webhooks
- Review order status

**Weekly:**
- Database backup verification
- Security updates check
- Performance metrics review

**Monthly:**
- Dependency updates
- Security audit
- Database optimization
- Cost analysis

## Contact & Support

For architecture questions or technical issues:
1. Check documentation in /docs
2. Review README.md
3. Consult QUICKSTART.md
4. Contact development team
