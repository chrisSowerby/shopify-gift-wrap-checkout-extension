# Gift Wrap App V2

A Shopify app that adds gift wrapping functionality to the checkout process using Checkout UI Extensions.

## Overview

This app allows customers to add gift wrap to their entire order during checkout. It uses a Checkout UI Extension to display a toggle option and manages gift wrap as a hidden product line item.

## Features

- ✅ **Checkout UI Extension** - Toggle to add/remove gift wrap during checkout
- ✅ **Admin Dashboard** - View setup status and configuration instructions
- ✅ **Product-Based Pricing** - Gift wrap managed as a hidden product for easy price updates
- ✅ **Order Summary Display** - Gift wrap appears as a line item in checkout and order details
- ✅ **Multi-Currency Support** - Automatically handles currency conversion through Shopify markets

## Important: Shopify Plus Requirement

⚠️ **This app requires a Shopify Plus plan for production use.**

Checkout UI Extensions at the information, shipping, and payment steps are **only available on Shopify Plus stores**. This is a Shopify platform limitation.

### What This Means:

- ✅ **Development Mode** (`shopify app dev`) - Works on all stores (including development stores)
- ❌ **Production Mode** - Only works on Shopify Plus stores
- 💡 **Alternative** - For non-Plus stores, consider using post-purchase extensions or cart-level solutions

## Prerequisites

Before you begin, you'll need:

1. **Node.js** (v18.20 or higher)
2. **Shopify Partner Account** - [Create an account](https://partners.shopify.com/signup)
3. **Shopify Plus Store** (for production) or Development Store (for testing)
4. **Gift Wrap Service Product** - A hidden product to represent the gift wrap service

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file (or use the existing one) with:

```bash
SHOPIFY_API_KEY=your_api_key
SHOPIFY_API_SECRET=your_api_secret
SHOPIFY_API_SCOPES=read_checkouts,write_cart_transforms,write_checkouts,write_products
SHOPIFY_APP_URL=https://your-domain.com
DATABASE_URL=file:./data/production.sqlite
SHOPIFY_API_SESSION_SECRET=your_random_32_character_string
```

### 3. Setup Database

```bash
npm run setup
```

### 4. Create Gift Wrap Service Product

**Critical Step:** The app requires a product with handle `gift-wrap-service`:

1. Go to Shopify Admin → Products → Add product
2. Set **Title**: "Gift Wrap Service"
3. Set **Handle**: `gift-wrap-service` (Important!)
4. Set **Price**: Your desired gift wrap fee (e.g., $5.00)
5. Set visibility to **Hidden** (don't show in online store)
6. Save the product

### 5. Local Development

```bash
npm run dev
```

Press P to open the URL to your app. Once you click install, the checkout extension will be available in development mode.

### 6. Deploy to Production

```bash
npm run deploy
```

This deploys the app and checkout extension to your Shopify Partners account.

### 7. Update App URLs

After deployment, update your app configuration in Shopify Partners Dashboard:

1. Go to your app in Partners Dashboard
2. Navigate to **Configuration**
3. Update:
   - **App URL**: `https://your-domain.com`
   - **Allowed redirect URLs**: `https://your-domain.com/api/auth`
4. Save changes

### 8. Enable Checkout Extension (Shopify Plus Only)

⚠️ **Critical Step:** The extension must be manually added to checkout for it to appear.

**For Shopify Plus stores:**

1. Go to Shopify Admin → **Settings → Checkout**
2. Click the **"Customize checkout"** button (top right)
3. In the **Checkout Editor**, look at the left sidebar
4. Find **"Gift Wrap App V2"** in the apps section
5. Click the **+ (plus icon)** next to it to add the extension
6. The extension will appear in your checkout preview
7. Position it where you want (usually after cart items)
8. Click **"Save"** in the top right to apply changes

**Alternative path:**
- URL: `https://admin.shopify.com/store/YOUR-STORE/settings/checkout/editor`
- Replace `YOUR-STORE` with your actual store name

**Troubleshooting:**
- If the extension doesn't appear in the sidebar, verify the app is installed
- Check Partners Dashboard → Apps → Your App → Extensions → Enable preview
- Ensure you've deployed the app with `npm run deploy`

**Note:** If the extension doesn't appear, you may need to enable it in Partners Dashboard → Apps → Your App → Extensions → Enable.

## Implementation Details

### Architecture

- **Checkout UI Extension** (`extensions/gift-wrap-toggle`) - React component that renders in checkout
- **Product-Based Approach** - Uses a hidden Shopify product to represent gift wrap
- **Admin Dashboard** (`app/routes/app._index.jsx`) - Shows setup status and instructions
- **Remix Framework** - Server-side rendering for the embedded app
- **Prisma + SQLite** - Session storage and database

### How It Works

1. Customer sees gift wrap toggle in checkout (Checkout UI Extension)
2. When toggled on, the extension adds the "Gift Wrap Service" product to the cart
3. Checkout updates to show gift wrap as a line item with price
4. Order confirmation and admin view show gift wrap as a product in the order

### Currency Handling

The app automatically handles multiple currencies through Shopify's market settings:
- The gift wrap product price converts based on the store's configured markets
- No additional code needed for multi-currency support
- Prices adjust automatically based on customer's location/currency

## User Stories Implemented

✅ **Story 1: Customer Adds Gift Wrap at Checkout**
- Checkbox/toggle appears in checkout UI
- Gift wrap product added when selected
- Price updates immediately
- Removable by unchecking

✅ **Story 2: Store Admin Configures Gift Wrap Pricing**
- Admin can set flat fee via product price
- Changes apply immediately without code changes

✅ **Story 3: Display Gift Wrap in Order Summary**
- Gift wrap appears as line item in checkout summary
- Included in order confirmation email

✅ **Story 4: Fulfillment Team Sees Gift Wrap Requirement**
- Gift wrap appears in Shopify Admin order details
- Shows as a product line item in orders

❌ **Story 5: Dynamic Pricing per Quantity** (Optional - Not Implemented)
- Could be implemented via Cart Transform Function in future

## Project Structure

```
gift-wrap-app-v2/
├── app/
│   ├── routes/
│   │   ├── app._index.jsx          # Admin dashboard
│   │   ├── app.jsx                 # App layout
│   │   └── ...                     # Other routes
│   ├── shopify.server.js           # Shopify API configuration
│   └── ...
├── extensions/
│   └── gift-wrap-toggle/           # Checkout UI Extension
│       ├── src/
│       │   └── Checkout.jsx        # Main extension component
│       ├── shopify.extension.toml  # Extension configuration
│       └── README.md               # Extension documentation
├── prisma/
│   └── schema.prisma               # Database schema
├── shopify.app.toml                # App configuration
└── package.json
```

## Deployment Options

### Docker Deployment (Recommended)

See [deploy-plesk-docker.md](deploy-plesk-docker.md) for detailed Docker deployment instructions.

Quick start:

```bash
# Build Docker image
docker build -t gift-wrap-app-v2:latest .

# Save and compress
docker save gift-wrap-app-v2:latest -o gift-wrap-app-v2.tar
gzip gift-wrap-app-v2.tar

# Upload to your hosting platform
```

### Environment Variables for Production

```
NODE_ENV=production
SHOPIFY_APP_URL=https://your-domain.com
DATABASE_URL=file:./data/production.sqlite
SHOPIFY_API_KEY=your_api_key
SHOPIFY_API_SECRET=your_api_secret
SHOPIFY_API_SCOPES=read_checkouts,write_cart_transforms,write_checkouts,write_products
SHOPIFY_API_SESSION_SECRET=your_random_32_character_string
```

## Troubleshooting

### Gift Wrap Not Showing in Checkout (Production)

**Problem:** Extension works in `app dev` but not in production.

**Solution:**
1. Verify your store is on **Shopify Plus** (required for checkout UI extensions)
2. Check that the extension is enabled in **Settings → Checkout → Customize**
3. Ensure the app is properly deployed (`npm run deploy`)
4. Verify app URLs are correct in Partners Dashboard

### Gift Wrap Product Not Found

**Problem:** Admin dashboard shows "Gift Wrap Service product not found"

**Solution:**
1. Create a product with handle `gift-wrap-service`
2. Set a price for the product
3. Make sure the product is saved and active
4. Refresh the admin dashboard

### Extension Not Appearing in Checkout Editor

**Solution:**
1. Go to Partners Dashboard → Apps → Your App
2. Click **Extensions**
3. Click on **gift-wrap-toggle**
4. Click **Enable** or **Enable preview**
5. Go back to checkout editor and try adding the app block

### Database Tables Don't Exist

```bash
npm run setup
```

This runs Prisma migrations to create the necessary database tables.

### OAuth Goes Into a Loop

After changing app scopes, run:

```bash
npm run deploy
```

This updates your app configuration with Shopify.

## API Scopes Required

- `read_checkouts` - Read checkout data
- `write_cart_transforms` - Modify cart/checkout
- `write_checkouts` - Write checkout data
- `write_products` - Access gift wrap product details

## Testing

### Development Testing

```bash
npm run dev
```

- Test the checkout extension in development mode
- All stores (including dev stores) can test in development mode
- Changes appear immediately

### Production Testing (Shopify Plus Only)

1. Deploy the app
2. Install on a Shopify Plus store
3. Enable extension in checkout editor
4. Place a test order to verify functionality

## Questions Answered

### Q1: Is there a better way to do this which doesn't use a product?

**Answer:** The product-based approach is actually the **recommended method** because:
- ✅ Easy to manage pricing in admin (no code changes needed)
- ✅ Works with existing tax/shipping rules
- ✅ Appears cleanly in order details
- ✅ Merchants can update pricing anytime

**Alternative:** Cart Transform Function to add dynamic fees - more complex and less maintainable.

### Q2: How do we cater for different currencies?

**Answer:** Shopify automatically handles currency conversion:
- Set the base price in your primary currency
- Enable international markets in Shopify settings
- Shopify converts prices based on market configuration
- No additional code required

## Tech Stack

- **Remix** - React framework with server-side rendering
- **Shopify App Bridge** - Seamless integration with Shopify Admin
- **Polaris React** - Shopify's design system and components
- **Prisma + SQLite** - Database and ORM
- **Shopify Checkout UI Extensions** - Frontend checkout customization
- **Docker** - Containerized deployment

## Resources

- [Checkout UI Extensions Documentation](https://shopify.dev/docs/api/checkout-ui-extensions)
- [Shopify App Remix Documentation](https://shopify.dev/docs/api/shopify-app-remix)
- [Shopify CLI Documentation](https://shopify.dev/docs/apps/tools/cli)
- [Shopify Plus Plans](https://www.shopify.com/plus)
- [App Extensions Overview](https://shopify.dev/docs/apps/app-extensions/list)

## Support

For issues or questions:
1. Check [Troubleshooting](#troubleshooting) section above
2. Review [Shopify Community Forums](https://community.shopify.com/)
3. Consult [Shopify Developer Documentation](https://shopify.dev/)

## License

This project is based on the Shopify App Template for Remix.
