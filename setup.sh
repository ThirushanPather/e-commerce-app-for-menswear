#!/bin/bash

echo "=================================="
echo "Menswear E-Commerce Setup Script"
echo "=================================="
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo "✓ .env file created"
    echo ""
    echo "⚠️  IMPORTANT: Edit the .env file and add your credentials before continuing!"
    echo "   - Generate NEXTAUTH_SECRET: openssl rand -base64 32"
    echo "   - Add your Stripe API keys"
    echo "   - Add Cloudinary credentials (optional)"
    echo ""
    read -p "Press Enter after you've updated the .env file..."
fi

echo ""
echo "Starting Docker containers..."
docker-compose up -d

echo ""
echo "Waiting for database to be ready..."
sleep 5

echo ""
echo "Pushing database schema..."
docker-compose exec -T app npm run db:push

echo ""
echo "=================================="
echo "Setup Complete!"
echo "=================================="
echo ""
echo "Next steps:"
echo "1. Create an admin user (see README.md)"
echo "2. Access the application:"
echo "   - Storefront: http://localhost:3000"
echo "   - Admin: http://localhost:3000/admin"
echo "   - Database Studio: docker-compose exec app npm run db:studio"
echo ""
echo "View logs: docker-compose logs -f app"
echo "Stop containers: docker-compose down"
echo ""
