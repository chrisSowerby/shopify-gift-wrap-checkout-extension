# Gift Wrap Toggle - Checkout UI Extension

A Shopify checkout UI extension that allows customers to add gift wrapping to their order with a simple checkbox toggle.

## Overview

This extension displays a checkbox in the checkout that allows customers to add or remove a gift wrap service from their cart. The extension:

- Appears after the cart line items in the checkout flow
- Queries your store for a product with handle `gift-wrap-service`
- Adds/removes the gift wrap product variant based on checkbox state
- Provides optimistic UI updates for a smooth user experience
- Shows loading state while processing

## Prerequisites

Before installing this extension, ensure you have:

1. A [Shopify Partner Account](https://partners.shopify.com/signup)
2. A [development store](https://shopify.dev/docs/apps/tools/development-stores) or test store
3. A product in your store with the handle `gift-wrap-service` (this is the product that will be added to the cart when customers select gift wrapping)

## Extension Files

- `README.md` - This file
- `shopify.extension.toml` - Configuration file defining the extension's name, API version, target location, and capabilities
- `src/Checkout.jsx` - Main React component with gift wrap toggle logic
- `locales/en.default.json` and `locales/fr.json` - Translation files for [localizing the extension](https://shopify.dev/docs/apps/checkout/best-practices/localizing-ui-extensions)

## How It Works

### Extension Target

The extension targets `purchase.checkout.cart-line-list.render-after`, which renders the gift wrap toggle immediately after the cart line items in the checkout.

### Gift Wrap Product

The extension looks for a product with the handle `gift-wrap-service`. Make sure to:

1. Create a product in your Shopify store
2. Set its handle to `gift-wrap-service`
3. Price it appropriately (e.g., $5.00)
4. Mark it as a gift wrap or service product

### Features

- **Optimistic UI**: Checkbox updates immediately while the cart is being modified
- **Loading State**: Shows "Updating..." text while processing
- **Error Handling**: Gracefully handles errors and reverts to actual cart state
- **Cart Sync**: Automatically reflects the actual cart state once synced
- **Disabled State**: Prevents interaction while processing or if the gift wrap product isn't found

## Configuration

### API Version

The extension uses Shopify API version `2025-07`. You can update this in `shopify.extension.toml`.

### Capabilities

The extension requires the following capabilities (configured in `shopify.extension.toml`):

- **`api_access`**: Allows querying the Storefront API to fetch the gift wrap product
- **`network_access`**: Enables network requests using `fetch()`

### Customization

To customize the extension:

1. **Change the product handle**: Update line 41 in `src/Checkout.jsx`:
   ```javascript
   { variables: { handle: 'your-custom-handle' } }
   ```

2. **Update the displayed price**: Modify line 105 in `src/Checkout.jsx`:
   ```jsx
   Add gift wrap to your order ($5.00)
   ```

3. **Change the banner appearance**: Modify the Banner component props in `src/Checkout.jsx`:
   ```jsx
   <Banner title="🎁 Gift Options" status="info">
   ```

4. **Localization**: Update translation files in the `locales/` directory

## Development

### Running Locally

```bash
npm run dev
# or
yarn dev
```

This starts the Shopify CLI development server with hot reloading.

### Deploying

```bash
npm run deploy
# or
yarn deploy
```

This deploys the extension to your app.

## Key Technologies

- **React**: Component-based UI framework
- **@shopify/ui-extensions-react/checkout**: Shopify's checkout UI extension components and hooks
- **Storefront API**: Used to query product information

## Hooks Used

- `useCartLines()` - Access current cart line items
- `useApplyCartLinesChange()` - Add or remove items from the cart
- `useApi()` - Query the Storefront API
- `useState()` - Manage component state
- `useEffect()` - Handle side effects and lifecycle events

## Troubleshooting

### Gift wrap toggle not appearing

- Ensure the extension is properly deployed
- Check that the extension is enabled in your checkout settings
- Verify the extension target is correct in `shopify.extension.toml`

### Gift wrap not being added to cart

- Verify a product with handle `gift-wrap-service` exists in your store
- Check the product has at least one available variant
- Review browser console for error messages
- Ensure the extension has the required API capabilities

### Checkbox state not syncing

- This is typically temporary as the cart updates
- Check network requests in browser dev tools
- Verify the Storefront API is accessible

## Useful Links

- [Checkout UI Extension Documentation](https://shopify.dev/api/checkout-extensions)
- [Extension Configuration](https://shopify.dev/docs/api/checkout-ui-extensions/configuration)
- [Extension Targets](https://shopify.dev/docs/api/checkout-ui-extensions/extension-targets-overview)
- [API Reference](https://shopify.dev/docs/api/checkout-ui-extensions/apis)
- [UI Components](https://shopify.dev/docs/api/checkout-ui-extensions/components)
- [Checkout Extension Tutorials](https://shopify.dev/docs/apps/checkout)
- [Localizing Extensions](https://shopify.dev/apps/checkout/localize-ui-extensions)

## License

This extension is part of the Gift Wrap App V2 and is intended for use with Shopify stores.
