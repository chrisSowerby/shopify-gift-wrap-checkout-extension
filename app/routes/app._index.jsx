import { useEffect, useState } from "react";
import { useLoaderData } from "@remix-run/react";
import {
  Page,
  Layout,
  Text,
  Card,
  BlockStack,
  Box,
  List,
  Link,
  InlineStack,
  Badge,
  Banner,
  Icon,
} from "@shopify/polaris";
import {
  CheckCircleIcon,
  AlertCircleIcon,
  GiftCardIcon,
} from "@shopify/polaris-icons";
import { TitleBar } from "@shopify/app-bridge-react";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }) => {
  const { admin } = await authenticate.admin(request);

  // Check if the gift-wrap-service product exists
  const response = await admin.graphql(
    `#graphql
      query getGiftWrapProduct {
        products(first: 1, query: "handle:gift-wrap-service") {
          edges {
            node {
              id
              title
              handle
              status
              priceRangeV2 {
                minVariantPrice {
                  amount
                  currencyCode
                }
              }
              variants(first: 1) {
                edges {
                  node {
                    id
                    price
                    inventoryQuantity
                  }
                }
              }
            }
          }
        }
      }`,
  );

  const responseJson = await response.json();
  const product = responseJson.data?.products?.edges?.[0]?.node || null;

  return {
    giftWrapProduct: product,
  };
};

export default function Index() {
  const { giftWrapProduct } = useLoaderData();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const productExists = Boolean(giftWrapProduct);
  const productId = giftWrapProduct?.id?.replace("gid://shopify/Product/", "");
  const variantPrice = giftWrapProduct?.variants?.edges?.[0]?.node?.price || "0.00";

  return (
    <Page>
      <TitleBar title="Gift Wrap App" />
      <BlockStack gap="500">
        <Layout>
          <Layout.Section>
            {/* Status Banner */}
            <Banner
              title="Shopify Plus Required"
              tone="info"
            >
              <p>
                This app uses <strong>Checkout UI Extensions</strong> which are only available on
                <strong> Shopify Plus plans</strong>. The extension will work in development mode
                (<code>shopify app dev</code>) on all stores, but requires Shopify Plus for
                production use.
              </p>
            </Banner>

            {productExists ? (
              <Banner
                title="Gift wrap is ready!"
                tone="success"
                icon={CheckCircleIcon}
              >
                <p>
                  Your gift wrap product is configured and the checkout extension is ready to use.
                </p>
              </Banner>
            ) : (
              <Banner
                title="Setup required"
                tone="warning"
                icon={AlertCircleIcon}
              >
                <p>
                  You need to create a product with the handle <code>gift-wrap-service</code> for the extension to work.
                </p>
              </Banner>
            )}
          </Layout.Section>

          <Layout.Section>
            <Card>
              <BlockStack gap="500">
                <BlockStack gap="200">
                  <InlineStack gap="200" blockAlign="center">
                    <Icon source={GiftCardIcon} tone="base" />
                    <Text as="h2" variant="headingLg">
                      Gift Wrap Checkout Extension
                    </Text>
                  </InlineStack>
                  <Text variant="bodyMd" as="p">
                    This app adds a gift wrap toggle to your checkout page, allowing customers
                    to add gift wrapping to their order with a simple checkbox. The extension
                    appears after the cart line items in the checkout flow.
                  </Text>
                </BlockStack>

                {/* Gift Wrap Product Status */}
                <Card>
                  <BlockStack gap="400">
                    <InlineStack align="space-between" blockAlign="center">
                      <Text as="h3" variant="headingMd">
                        Gift Wrap Product Status
                      </Text>
                      {productExists ? (
                        <Badge tone="success">Active</Badge>
                      ) : (
                        <Badge tone="warning">Not Found</Badge>
                      )}
                    </InlineStack>

                    {productExists ? (
                      <BlockStack gap="300">
                        <InlineStack align="space-between">
                          <Text as="span" variant="bodyMd" tone="subdued">
                            Product Title
                          </Text>
                          <Text as="span" variant="bodyMd" fontWeight="semibold">
                            {giftWrapProduct.title}
                          </Text>
                        </InlineStack>
                        <InlineStack align="space-between">
                          <Text as="span" variant="bodyMd" tone="subdued">
                            Handle
                          </Text>
                          <Text as="span" variant="bodyMd" fontWeight="semibold">
                            {giftWrapProduct.handle}
                          </Text>
                        </InlineStack>
                        <InlineStack align="space-between">
                          <Text as="span" variant="bodyMd" tone="subdued">
                            Price
                          </Text>
                          <Text as="span" variant="bodyMd" fontWeight="semibold">
                            ${variantPrice} {giftWrapProduct.priceRangeV2.minVariantPrice.currencyCode}
                          </Text>
                        </InlineStack>
                        <InlineStack align="space-between">
                          <Text as="span" variant="bodyMd" tone="subdued">
                            Status
                          </Text>
                          <Badge tone={giftWrapProduct.status === "ACTIVE" ? "success" : "info"}>
                            {giftWrapProduct.status}
                          </Badge>
                        </InlineStack>
                        {mounted && (
                          <Box paddingBlockStart="200">
                            <Link
                              url={`shopify:admin/products/${productId}`}
                              target="_blank"
                            >
                              View product in admin
                            </Link>
                          </Box>
                        )}
                      </BlockStack>
                    ) : (
                      <Text as="p" variant="bodyMd" tone="subdued">
                        No product found with handle <code>gift-wrap-service</code>.
                        Please create one to enable the checkout extension.
                      </Text>
                    )}
                  </BlockStack>
                </Card>

                {/* How It Works */}
                <BlockStack gap="300">
                  <Text as="h3" variant="headingMd">
                    How it works
                  </Text>
                  <List type="number">
                    <List.Item>
                      Customer proceeds to checkout with items in their cart
                    </List.Item>
                    <List.Item>
                      A checkbox appears after the cart items: "Add gift wrap to your order"
                    </List.Item>
                    <List.Item>
                      When checked, the gift wrap product is automatically added to their cart
                    </List.Item>
                    <List.Item>
                      When unchecked, the gift wrap product is removed from the cart
                    </List.Item>
                    <List.Item>
                      The change reflects immediately with optimistic UI updates
                    </List.Item>
                  </List>
                </BlockStack>

                {/* Features */}
                <BlockStack gap="300">
                  <Text as="h3" variant="headingMd">
                    Features
                  </Text>
                  <List>
                    <List.Item>
                      <strong>Seamless integration</strong> - Works directly in the checkout flow
                    </List.Item>
                    <List.Item>
                      <strong>Optimistic UI</strong> - Instant feedback when toggling gift wrap
                    </List.Item>
                    <List.Item>
                      <strong>Error handling</strong> - Gracefully handles errors and cart sync issues
                    </List.Item>
                    <List.Item>
                      <strong>Loading states</strong> - Shows "Updating..." while processing
                    </List.Item>
                    <List.Item>
                      <strong>Customizable</strong> - Easy to modify the product handle or styling
                    </List.Item>
                  </List>
                </BlockStack>
              </BlockStack>
            </Card>
          </Layout.Section>

          <Layout.Section variant="oneThird">
            <BlockStack gap="500">
              {/* Setup Instructions */}
              <Card>
                <BlockStack gap="300">
                  <Text as="h3" variant="headingMd">
                    {productExists ? "✓ Setup Complete" : "Setup Instructions"}
                  </Text>

                  {!productExists && (
                    <>
                      <Text as="p" variant="bodyMd" fontWeight="semibold">
                        Step 1: Create Gift Wrap Product
                      </Text>
                      <List type="number">
                        <List.Item>
                          Create a new product in your store
                        </List.Item>
                        <List.Item>
                          Set the product handle to: <code>gift-wrap-service</code>
                        </List.Item>
                        <List.Item>
                          Set the price (e.g., $5.00)
                        </List.Item>
                        <List.Item>
                          Mark it as active
                        </List.Item>
                      </List>
                      {mounted && (
                        <Box paddingBlockStart="200">
                          <Link
                            url="shopify:admin/products/new"
                            target="_blank"
                          >
                            Create gift wrap product
                          </Link>
                        </Box>
                      )}
                    </>
                  )}

                  <Box paddingBlockStart="300">
                    <Text as="p" variant="bodyMd" fontWeight="semibold">
                      {productExists ? "Step 2:" : "Next:"} Enable Extension in Checkout
                    </Text>
                  </Box>
                  <List type="number">
                    <List.Item>
                      Go to Settings → Checkout in your Shopify admin
                    </List.Item>
                    <List.Item>
                      Click "Customize checkout" button
                    </List.Item>
                    <List.Item>
                      In the left sidebar, find "Gift Wrap App V2"
                    </List.Item>
                    <List.Item>
                      Click the <strong>+ (plus icon)</strong> to add the extension
                    </List.Item>
                    <List.Item>
                      Position it where you want (usually after cart items)
                    </List.Item>
                    <List.Item>
                      Click "Save" to apply changes
                    </List.Item>
                  </List>
                  {mounted && (
                    <Box paddingBlockStart="200">
                      <Link
                        url="shopify:admin/settings/checkout"
                        target="_blank"
                      >
                        Go to Checkout Settings
                      </Link>
                    </Box>
                  )}

                  <Box paddingBlockStart="300">
                    <Banner tone="info">
                      <p>
                        <strong>Note:</strong> Checkout UI extensions require a Shopify Plus plan
                        for production use. Development stores can test extensions using
                        <code>shopify app dev</code> mode.
                      </p>
                    </Banner>
                  </Box>
                </BlockStack>
              </Card>

              {/* Extension Details */}
              <Card>
                <BlockStack gap="300">
                  <Text as="h2" variant="headingMd">
                    Extension Details
                  </Text>
                  <BlockStack gap="200">
                    <InlineStack align="space-between">
                      <Text as="span" variant="bodyMd" tone="subdued">
                        Extension Type
                      </Text>
                      <Text as="span" variant="bodyMd">
                        Checkout UI
                      </Text>
                    </InlineStack>
                    <InlineStack align="space-between">
                      <Text as="span" variant="bodyMd" tone="subdued">
                        Target
                      </Text>
                      <Text as="span" variant="bodyMd">
                        Cart Line List
                      </Text>
                    </InlineStack>
                    <InlineStack align="space-between">
                      <Text as="span" variant="bodyMd" tone="subdued">
                        API Version
                      </Text>
                      <Text as="span" variant="bodyMd">
                        2025-07
                      </Text>
                    </InlineStack>
                    <InlineStack align="space-between">
                      <Text as="span" variant="bodyMd" tone="subdued">
                        Framework
                      </Text>
                      <Link
                        url="https://remix.run"
                        target="_blank"
                        removeUnderline
                      >
                        Remix
                      </Link>
                    </InlineStack>
                  </BlockStack>
                </BlockStack>
              </Card>

              {/* Resources */}
              <Card>
                <BlockStack gap="300">
                  <Text as="h3" variant="headingMd">
                    Resources
                  </Text>
                  <List>
                    <List.Item>
                      <Link
                        url="https://shopify.dev/docs/api/checkout-ui-extensions"
                        target="_blank"
                        removeUnderline
                      >
                        Checkout UI Extensions
                      </Link>
                    </List.Item>
                    <List.Item>
                      <Link
                        url="https://shopify.dev/docs/apps/checkout"
                        target="_blank"
                        removeUnderline
                      >
                        Checkout App Documentation
                      </Link>
                    </List.Item>
                    <List.Item>
                      <Link
                        url="https://shopify.dev/docs/api/checkout-ui-extensions/components"
                        target="_blank"
                        removeUnderline
                      >
                        UI Components Reference
                      </Link>
                    </List.Item>
                    {mounted && (
                      <List.Item>
                        <Link
                          url={`shopify:admin/settings/checkout`}
                          target="_blank"
                        >
                          Checkout Settings
                        </Link>
                      </List.Item>
                    )}
                  </List>
                </BlockStack>
              </Card>

              {/* Testing */}
              <Card>
                <BlockStack gap="300">
                  <Text as="h3" variant="headingMd">
                    Testing
                  </Text>
                  <Text as="p" variant="bodyMd">
                    To test the extension:
                  </Text>
                  <List type="number">
                    <List.Item>Add products to your cart</List.Item>
                    <List.Item>Proceed to checkout</List.Item>
                    <List.Item>Look for the gift wrap checkbox</List.Item>
                    <List.Item>Toggle it on and off</List.Item>
                    <List.Item>Verify the cart updates correctly</List.Item>
                  </List>
                </BlockStack>
              </Card>
            </BlockStack>
          </Layout.Section>
        </Layout>
      </BlockStack>
    </Page>
  );
}
