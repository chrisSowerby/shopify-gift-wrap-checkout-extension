#!/bin/bash

# Gift Wrap App - Production Deployment Script
# Run this script on your Plesk server after uploading files

echo "🚀 Starting Gift Wrap App deployment..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Setup database
echo "🗄️ Setting up database..."
npm run setup

# Build the application
echo "🔨 Building application..."
npm run build

# Start the application (you may want to use PM2 for production)
echo "✅ Deployment complete!"
echo ""
echo "Next steps:"
echo "1. Update your .env file with production values"
echo "2. Update Shopify Partner Dashboard URLs"
echo "3. Start the app with: npm run start:production"
echo "4. Or use PM2: pm2 start npm --name 'gift-wrap-app' -- run start:production"