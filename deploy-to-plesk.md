# Deploying Gift Wrap App to Plesk Hosting

## Prerequisites on Plesk

1. **Node.js Support**: Ensure your Plesk hosting supports Node.js (version 18+)
2. **PostgreSQL Database**: Create a PostgreSQL database for the app
3. **Domain/Subdomain**: Set up a domain or subdomain for your app

## Step 1: Prepare Your Domain

1. **Choose your domain**: `https://your-domain.com` or `https://gift-wrap.your-domain.com`
2. **Update the configuration files** with your actual domain

## Step 2: Database Setup

1. In Plesk, create a new PostgreSQL database:
   - Database name: `gift_wrap_app`
   - Username: `gift_wrap_user`
   - Password: (choose a secure password)

## Step 3: Environment Variables

Create a `.env` file on your server with:

```bash
# Production Environment
NODE_ENV=production

# Your production domain
SHOPIFY_APP_URL=https://apps.chrissowerby.uk

# Database connection
DATABASE_URL=postgresql://gift_wrap_user:your_password@localhost:5432/gift_wrap_app

# Shopify App Configuration
SHOPIFY_API_KEY=3737e4a4fbda43bd55994033ca639b4a
SHOPIFY_API_SECRET=your_app_secret_here
SHOPIFY_API_SCOPES=read_checkouts,write_cart_transforms,write_checkouts,write_products

# Session encryption (generate a random 32+ character string)
SHOPIFY_API_SESSION_SECRET=your_random_session_secret_here
```

## Step 4: Files to Upload

Upload these files/directories to your Plesk hosting:

```
gift-wrap-app-v2/
├── app/                    # Remix app code
├── prisma/                 # Database schema
├── public/                 # Static assets
├── extensions/             # Shopify extensions
├── package.json
├── package-lock.json
├── shopify.app.toml       # Updated with your domain
├── shopify.web.toml
├── remix.config.js
├── vite.config.js
├── tsconfig.json
├── .env                   # Your production environment variables
└── ... (other config files)
```

## Step 5: Build Commands

Run these commands on your server:

```bash
# Install dependencies
npm install

# Setup database
npm run setup

# Build the application
npm run build

# Start the application (use PM2 or similar for production)
npm start
```

## Step 6: Update Shopify App URLs

Once deployed, update your Shopify Partner Dashboard:

1. Go to: https://partners.shopify.com/4522351/apps/284091809793/overview
2. Update App URL to: `https://apps.chrissowerby.uk`
3. Update redirect URLs to: `https://apps.chrissowerby.uk/api/auth`
4. Save changes

## Step 7: Process Manager (Recommended)

Use PM2 to keep your app running:

```bash
# Install PM2
npm install -g pm2

# Start your app with PM2
pm2 start npm --name "gift-wrap-app" -- start

# Save PM2 configuration
pm2 save
pm2 startup
```

## Troubleshooting

- **Port Configuration**: Ensure your app runs on the port Plesk expects
- **Database Connection**: Verify PostgreSQL is accessible from your app
- **SSL Certificate**: Ensure your domain has a valid SSL certificate
- **Firewall**: Make sure your app's port is accessible

## Testing

After deployment:
1. Access your app at `https://apps.chrissowerby.uk`
2. Test the installation in a Shopify store
3. Verify the checkout extension appears and functions correctly