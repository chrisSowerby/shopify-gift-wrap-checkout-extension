#!/bin/bash

echo "🐳 Building Gift Wrap App Docker image..."

# Build the Docker image
docker build -t gift-wrap-app-v2 .

if [ $? -eq 0 ]; then
    echo "✅ Docker image built successfully!"
    echo ""
    echo "To run locally:"
    echo "  cp .env.docker .env.docker.local"
    echo "  # Edit .env.docker.local with your secrets"
    echo "  docker-compose --env-file .env.docker.local up -d"
    echo ""
    echo "To deploy to Plesk:"
    echo "  1. Upload all files to your Plesk domain"
    echo "  2. Configure nginx reverse proxy"
    echo "  3. Run the Docker commands on your server"
    echo "  4. Update Shopify Partner Dashboard URLs"
else
    echo "❌ Docker build failed!"
    exit 1
fi