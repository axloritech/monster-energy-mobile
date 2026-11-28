import React from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../state/CartProvider';
import { CartLine, lineKey, unitPrice } from '../state/cart';
import { findProduct } from '../data/products';
import { c } from '../theme';
import { money } from '../utils/money';
import { ProductImage } from './ProductImage';
import { Quantity } from './Quantity';
import { T } from './ui';
export function CartItem({ line, editable = true }: { line: CartLine; editable?: boolean }) {
  const { dispatch } = useCart();
  const product = findProduct(line.productId);
  if (!product) return null;
  const size = product.sizes.find((s) => s.id === line.sizeId)!;
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: 14,
        paddingVertical: 18,
        borderBottomWidth: 1,
        borderColor: c.line,
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`View ${product.name}`}
        disabled={!editable}
        onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}
      >
        <ProductImage
          source={product.image}
          label={product.name}
          style={{ width: 77, height: 118, borderRadius: 12 }}
        />
      </Pressable>
      <View style={{ flex: 1, gap: 4 }}>
        <View
          style={{
            flexDirection: 'row',
            gap: 8,
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <T kind="bold" style={{ flex: 1, fontSize: 16 }}>
            {product.name}
          </T>
          {editable && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove ${product.name}`}
              onPress={() => dispatch({ type: 'remove', key: lineKey(line) })}
              style={{ width: 44, height: 44, alignItems: 'flex-end', justifyContent: 'center' }}
            >
              <Ionicons name="close" size={21} color={c.muted} />
            </Pressable>
          )}
        </View>
        <T style={{ color: c.muted, fontSize: 12 }}>
          {size.label}
          {!editable ? ` × ${line.quantity}` : ''}
        </T>
        <View
          style={{
            marginTop: 9,
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 12,
            justifyContent: 'space-between',
          }}
        >
          {editable && (
            <Quantity
              value={line.quantity}
              onChange={(quantity) => dispatch({ type: 'quantity', key: lineKey(line), quantity })}
            />
          )}
          <T kind="bold" style={{ color: product.accent }}>
            {money(unitPrice(line) * line.quantity)}
          </T>
        </View>
      </View>
    </View>
  );
}
