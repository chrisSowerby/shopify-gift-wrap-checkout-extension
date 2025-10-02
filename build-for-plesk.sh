#!/bin/bash

echo "🐳 Building Gift Wrap App for Plesk Docker..."

# Build the Docker image
echo "Building Docker image..."
docker build -t gift-wrap-app-v2:latest .

if [ $? -eq 0 ]; then
    echo "✅ Docker image built successfully!"
    
    # Save as tar file for Plesk upload
    echo "📦 Saving image as tar file for Plesk upload..."
    docker save gift-wrap-app-v2:latest > gift-wrap-app-v2.tar
    
    echo "✅ Image saved as gift-wrap-app-v2.tar"
    echo ""
    echo "📋 Next steps:"
    echo "1. Upload gift-wrap-app-v2.tar to Plesk Docker admin"
    echo "2. Create container with environment variables:"
    echo "   - SHOPIFY_API_SECRET=your_secret"
    echo "   - SHOPIFY_API_SESSION_SECRET=your_32_char_string"
    echo "3. Note the assigned port (e.g., 32769)"
    echo "4. Update nginx in apps.chrissowerby.uk subscription"
    echo "5. Update Shopify Partner Dashboard URLs"
    echo ""
    echo "📖 See deploy-plesk-docker.md for detailed instructions"
    
    # Show file size
    ls -lh gift-wrap-app-v2.tar
else
    echo "❌ Docker build failed!"
    exit 1
fi