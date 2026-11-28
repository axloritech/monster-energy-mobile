import React from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../data/products';
import { c } from '../theme';
import { money } from '../utils/money';
import { ProductImage } from './ProductImage';
import { T } from './ui';
export function ProductCard({ product }: { product: Product }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View ${product.name}, from ${money(product.sizes[0]!.price)}`}
      onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}
      style={({ pressed }) => ({
        width: '48%',
        borderRadius: 20,
        backgroundColor: c.panel,
        borderWidth: 1,
        borderColor: c.line,
        overflow: 'hidden',
        opacity: pressed ? 0.75 : 1,
      })}
    >
      <View style={{ position: 'relative' }}>
        <ProductImage
          source={product.image}
          label={`${product.name} can`}
          style={{ width: '100%', aspectRatio: 0.76 }}
        />
        <View
          style={{
            position: 'absolute',
            bottom: 10,
            left: 10,
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 6,
            backgroundColor: '#0D0F0DEB',
          }}
        >
          <T kind="bold" style={{ color: product.accent, fontSize: 8, letterSpacing: 1 }}>
            {product.badge}
          </T>
        </View>
      </View>
      <View style={{ padding: 13, gap: 3 }}>
        <T kind="bold" style={{ fontSize: 16 }}>
          {product.name}
        </T>
        <T style={{ color: c.muted, fontSize: 10 }}>500 ml · {product.category}</T>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 9,
          }}
        >
          <T kind="bold" style={{ fontSize: 15 }}>
            {money(product.sizes[0]!.price)}
          </T>
          <View
            style={{
              width: 30,
              height: 30,
              borderRadius: 15,
              backgroundColor: product.accent,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="arrow-forward" size={17} color={c.bg} />
          </View>
        </View>
      </View>
    </Pressable>
  );
}
