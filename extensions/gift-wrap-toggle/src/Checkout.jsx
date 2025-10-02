import {
  reactExtension,
  Banner,
  Checkbox,
  useCartLines,
  useApplyCartLinesChange,
  useApi,
  Text
} from '@shopify/ui-extensions-react/checkout';
import { useState, useEffect } from 'react';

export default reactExtension('purchase.checkout.cart-line-list.render-after', () => (
  <Extension />
));

function Extension() {
  const lines = useCartLines();
  const applyCartLinesChange = useApplyCartLinesChange();
  const { query } = useApi();

  const [giftWrapVariantId, setGiftWrapVariantId] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [optimisticChecked, setOptimisticChecked] = useState(null);

  // Fetch gift wrap variant ID on mount
  useEffect(() => {
    async function fetchGiftWrapVariant() {
      try {
        const result = await query(
          `query GetGiftWrapProduct($handle: String!) {
            product(handle: $handle) {
              variants(first: 1) {
                edges {
                  node {
                    id
                  }
                }
              }
            }
          }`,
          { variables: { handle: 'gift-wrap-service' } }
        );

        const variantId = result?.data?.product?.variants?.edges?.[0]?.node?.id;
        if (variantId) {
          setGiftWrapVariantId(variantId);
        }
      } catch (error) {
        console.error('Error fetching gift wrap product:', error);
      }
    }

    fetchGiftWrapVariant();
  }, [query]);

  // Find gift wrap in cart by variant ID
  const giftWrapLine = lines.find(line => line.merchandise?.id === giftWrapVariantId);
  const isInCart = Boolean(giftWrapLine);

  // Use optimistic state if set, otherwise reflect actual cart state
  const isChecked = optimisticChecked !== null ? optimisticChecked : isInCart;

  // Reset optimistic state when cart syncs
  useEffect(() => {
    if (optimisticChecked !== null && optimisticChecked === isInCart) {
      setOptimisticChecked(null);
    }
  }, [isInCart, optimisticChecked]);

  const handleToggle = async (checked) => {
    if (isProcessing || !giftWrapVariantId) return;

    setOptimisticChecked(checked);
    setIsProcessing(true);

    try {
      if (checked && !isInCart) {
        await applyCartLinesChange({
          type: 'addCartLine',
          merchandiseId: giftWrapVariantId,
          quantity: 1
        });
      } else if (!checked && isInCart && giftWrapLine) {
        await applyCartLinesChange({
          type: 'removeCartLine',
          id: giftWrapLine.id,
          quantity: 1
        });
      }
    } catch (error) {
      console.error('Error toggling gift wrap:', error);
      setOptimisticChecked(null);
    } finally {
      setTimeout(() => setIsProcessing(false), 300);
    }
  };

  return (
    <Banner title="🎁 Gift Options" status="info">
      <Checkbox
        checked={isChecked}
        onChange={handleToggle}
        disabled={isProcessing || !giftWrapVariantId}
      >
        Add gift wrap to your order ($5.00)
      </Checkbox>
      {isProcessing && (
        <Text size="small" appearance="subdued">
          Updating...
        </Text>
      )}
    </Banner>
  );
}
