import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { findProduct } from '../../src/data/products';
import { useCart } from '../../src/state/CartProvider';
import { itemCount, lineKey, MAX_QUANTITY } from '../../src/state/cart';
import { Button, Empty, Eyebrow, IconButton, T } from '../../src/components/ui';
import { ProductImage } from '../../src/components/ProductImage';
import { Quantity } from '../../src/components/Quantity';
import { c } from '../../src/theme';
import { money } from '../../src/utils/money';
export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = findProduct(id);
  const [sizeId, setSizeId] = useState('500');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { lines, dispatch, ready } = useCart();
  const insets = useSafeAreaInsets();
  const { height, width } = useWindowDimensions();
  useEffect(() => {
    setSizeId('500');
    setQuantity(1);
    setAdded(false);
  }, [id]);
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 2200);
    return () => clearTimeout(timer);
  }, [added]);
  if (!product)
    return (
      <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: insets.top }}>
        <Empty
          icon="alert-circle-outline"
          title="FLAVOUR NOT FOUND"
          description="This flavour isn’t in the collection. Let’s get you back to the good stuff."
          action="Back to shop"
          onPress={() => router.replace('/')}
        />
      </View>
    );
  const size = product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0]!;
  const key = lineKey({ productId: product.id, sizeId: size.id });
  const inBag = lines.find((l) => lineKey(l) === key)?.quantity ?? 0;
  const remaining = MAX_QUANTITY - inBag;
  const actualQuantity = Math.min(quantity, Math.max(1, remaining));
  function addToBag() {
    if (!product || !remaining || !ready) return;
    dispatch({
      type: 'add',
      line: { productId: product.id, sizeId: size.id, quantity: actualQuantity },
    });
    setAdded(true);
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  }
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 12 }}
      >
        <View
          style={{
            height: Math.max(330, Math.min(height * 0.51, 520)),
            paddingTop: insets.top,
            backgroundColor: c.panel,
          }}
        >
          <ProductImage
            source={product.image}
            label={`${product.name} product photograph`}
            style={{ flex: 1, width: '100%' }}
          />
          <View
            style={{
              position: 'absolute',
              top: insets.top + 12,
              left: 22,
              right: 22,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <IconButton
              dark
              icon="arrow-back"
              label="Go back"
              onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
            />
            <IconButton
              dark
              icon="bag-handle-outline"
              label="Open shopping bag"
              badge={itemCount(lines)}
              onPress={() => router.push('/bag')}
            />
          </View>
          <View
            style={{
              position: 'absolute',
              bottom: 28,
              left: 22,
              backgroundColor: '#0D0F0DEB',
              borderRadius: 8,
              paddingVertical: 5,
              paddingHorizontal: 10,
            }}
          >
            <Eyebrow color={product.accent}>{product.badge}</Eyebrow>
          </View>
        </View>
        <View
          style={{
            marginTop: -16,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            backgroundColor: c.bg,
            padding: 24,
            maxWidth: 780,
            alignSelf: 'center',
            width: '100%',
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <T kind="display" style={{ fontSize: 42, lineHeight: 47, flex: 1 }}>
              {product.name.toUpperCase()}
            </T>
            <View
              style={{
                borderRadius: 20,
                backgroundColor: c.panel,
                paddingHorizontal: 11,
                paddingVertical: 5,
              }}
            >
              <T style={{ color: product.accent, fontSize: 10 }}>ICE COLD</T>
            </View>
          </View>
          <T style={{ color: c.muted, fontSize: 12, marginTop: 3 }}>
            Monster Energy · {product.flavour}
          </T>
          <View style={{ marginTop: 25, gap: 11 }}>
            <T kind="bold" style={{ fontSize: 12 }}>
              CHOOSE YOUR SIZE
            </T>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {product.sizes.map((option) => (
                <Pressable
                  key={option.id}
                  accessibilityRole="button"
                  accessibilityLabel={`Select ${option.label}`}
                  accessibilityState={{ selected: size.id === option.id }}
                  onPress={() => {
                    setSizeId(option.id);
                    setQuantity(1);
                    setAdded(false);
                  }}
                  style={{
                    paddingVertical: 12,
                    paddingHorizontal: 19,
                    borderWidth: 1,
                    borderColor: size.id === option.id ? product.accent : c.line,
                    borderRadius: 13,
                    backgroundColor: size.id === option.id ? product.accent : c.panel,
                  }}
                >
                  <T
                    kind="bold"
                    style={{ color: size.id === option.id ? c.bg : c.muted, fontSize: 12 }}
                  >
                    {option.label}
                  </T>
                </Pressable>
              ))}
            </View>
          </View>
          <View
            style={{
              marginTop: 23,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <T kind="bold" style={{ fontSize: 12 }}>
              QUANTITY
            </T>
            <Quantity
              value={actualQuantity}
              max={Math.max(1, remaining)}
              onChange={(value) => {
                setQuantity(value);
                setAdded(false);
              }}
            />
          </View>
          {remaining < MAX_QUANTITY && (
            <T style={{ color: c.muted, fontSize: 10, marginTop: 7 }}>
              {inBag} already in bag · Maximum {MAX_QUANTITY} per size
            </T>
          )}
          <T style={{ color: c.muted, marginTop: 23, fontSize: 12, lineHeight: 21 }}>
            {product.description}
          </T>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 18 }}>
            <Ionicons name="information-circle-outline" size={15} color={c.dim} />
            <T style={{ color: c.dim, fontSize: 10 }}>
              Demo store. Sample sizes and prices. No fulfilment.
            </T>
          </View>
        </View>
      </ScrollView>
      <View
        style={{
          paddingHorizontal: 22,
          paddingTop: 17,
          paddingBottom: Math.max(insets.bottom, 14),
          borderTopWidth: 1,
          borderColor: c.line,
          backgroundColor: c.panel,
        }}
      >
        {added && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Added to bag. View bag"
            onPress={() => router.push('/bag')}
            style={{ paddingBottom: 13 }}
          >
            <T accessibilityLiveRegion="polite" style={{ color: c.green, fontSize: 12 }}>
              Added to your bag. View bag →
            </T>
          </Pressable>
        )}
        <View
          style={{
            flexDirection: width < 360 ? 'column' : 'row',
            gap: 12,
            alignItems: width < 360 ? 'stretch' : 'center',
            maxWidth: 736,
            width: '100%',
            alignSelf: 'center',
          }}
        >
          <View style={{ flex: 1 }}>
            <T style={{ color: c.muted, fontSize: 10 }}>TOTAL</T>
            <T testID="product-total" kind="bold" style={{ fontSize: 23, lineHeight: 29 }}>
              {money(size.price * actualQuantity)}
            </T>
          </View>
          <Button
            title={remaining === 0 ? 'Bag limit reached' : added ? 'Add another' : 'Add to bag'}
            icon="bag-handle-outline"
            disabled={!ready || remaining === 0}
            onPress={addToBag}
          />
        </View>
      </View>
    </View>
  );
}
