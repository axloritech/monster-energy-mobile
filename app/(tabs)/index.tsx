import React, { useMemo, useState } from 'react';
import { Pressable, TextInput, View, ScrollView, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { c, fonts } from '../../src/theme';
import {
  Screen,
  T,
  IconButton,
  Eyebrow,
  SectionTitle,
  Empty,
  FadeIn,
} from '../../src/components/ui';
import { ProductImage } from '../../src/components/ProductImage';
import { ProductCard } from '../../src/components/ProductCard';
import { categories, Category, products, searchProducts } from '../../src/data/products';
import { useCart } from '../../src/state/CartProvider';
import { itemCount } from '../../src/state/cart';
export default function ShopScreen() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('All');
  const { lines } = useCart();
  const filtered = useMemo(() => searchProducts(query, category), [query, category]);
  const narrow = useWindowDimensions().width < 360;
  return (
    <Screen>
      <View style={{ padding: 22, gap: 24 }}>
        <View
          style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <View style={{ flexDirection: 'row', gap: 9, alignItems: 'center' }}>
            <T
              kind="display"
              style={{
                color: c.green,
                fontSize: 36,
                lineHeight: 39,
                transform: [{ skewX: '-12deg' }],
              }}
            >
              ///
            </T>
            <View>
              <T kind="display" style={{ fontSize: 27, lineHeight: 28, letterSpacing: 1 }}>
                MONSTER
              </T>
              <T
                kind="bold"
                style={{ fontSize: 8, lineHeight: 13, letterSpacing: 4.4, color: c.green }}
              >
                ENERGY
              </T>
            </View>
          </View>
          <IconButton
            icon="bag-handle-outline"
            label="Open shopping bag"
            badge={itemCount(lines)}
            onPress={() => router.push('/bag')}
          />
        </View>
        <View style={{ gap: 3 }}>
          <Eyebrow>FUEL YOUR EVERYDAY</Eyebrow>
          <T kind="display" style={{ fontSize: 37, lineHeight: 41 }}>
            FIND YOUR MONSTER.
          </T>
        </View>
        <View
          style={{
            height: 50,
            borderWidth: 1,
            borderColor: c.line,
            borderRadius: 15,
            backgroundColor: c.panel,
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 15,
            gap: 11,
          }}
        >
          <Ionicons name="search-outline" color={c.muted} size={20} />
          <TextInput
            accessibilityLabel="Search products"
            value={query}
            onChangeText={setQuery}
            placeholder="Search your next favourite"
            placeholderTextColor={c.dim}
            style={{ flex: 1, color: c.text, fontFamily: fonts.body, fontSize: 12, height: '100%' }}
            returnKeyType="search"
            autoCorrect={false}
          />
          {!!query && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setQuery('')}
              hitSlop={12}
            >
              <Ionicons name="close-circle" color={c.muted} size={19} />
            </Pressable>
          )}
        </View>
        {!query && category === 'All' && (
          <FadeIn>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Discover Original Monster Energy"
              onPress={() => router.push('/product/original')}
              style={{
                borderRadius: 23,
                borderWidth: 1,
                borderColor: '#3B4929',
                overflow: 'hidden',
                backgroundColor: '#1C2417',
                flexDirection: 'row',
                minHeight: 290,
              }}
            >
              <View
                style={{
                  width: '54%',
                  padding: 20,
                  paddingRight: 0,
                  justifyContent: 'space-between',
                  zIndex: 1,
                }}
              >
                <View>
                  <Eyebrow>UNLEASH THE BEAST</Eyebrow>
                  <T
                    kind="display"
                    style={{
                      fontSize: narrow ? 42 : 51,
                      lineHeight: narrow ? 41 : 49,
                      marginTop: 13,
                    }}
                  >
                    BIG ENERGY.{'\n'}NO LIMITS.
                  </T>
                  <T style={{ color: '#BAC6AB', fontSize: 11, lineHeight: 18, marginTop: 12 }}>
                    The original. Still untamed.
                  </T>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 18 }}>
                  <T kind="bold" style={{ color: c.green, fontSize: 12 }}>
                    Shop Original
                  </T>
                  <Ionicons name="arrow-forward" color={c.green} size={17} />
                </View>
              </View>
              <ProductImage
                source={products[0]!.image}
                label="Ice-cold Original Monster Energy cans"
                style={{ width: '46%', alignSelf: 'stretch', backgroundColor: '#1C2417' }}
              />
            </Pressable>
          </FadeIn>
        )}
        <View>
          <SectionTitle title="PICK YOUR ENERGY" meta={`${filtered.length} flavours`} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8, paddingBottom: 18 }}
          >
            {categories.map((cat) => (
              <Pressable
                key={cat}
                accessibilityRole="button"
                accessibilityLabel={`${cat} products`}
                accessibilityState={{ selected: category === cat }}
                onPress={() => setCategory(cat)}
                style={{
                  paddingHorizontal: 18,
                  paddingVertical: 10,
                  borderRadius: 25,
                  backgroundColor: category === cat ? c.green : c.panel,
                  borderWidth: 1,
                  borderColor: category === cat ? c.green : c.line,
                }}
              >
                <T kind="medium" style={{ fontSize: 12, color: category === cat ? c.bg : c.muted }}>
                  {cat}
                </T>
              </Pressable>
            ))}
          </ScrollView>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              rowGap: 16,
            }}
          >
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </View>
          {!filtered.length && (
            <Empty
              icon="search-outline"
              title="NO MATCH. YET."
              description="Try a different flavour or browse the full collection."
              action="Show all flavours"
              onPress={() => {
                setQuery('');
                setCategory('All');
              }}
            />
          )}
        </View>
        <View style={{ paddingTop: 6, borderTopWidth: 1, borderColor: c.line, gap: 3 }}>
          <T style={{ fontSize: 10, color: c.dim }}>DEMO STORE · REAL ATTITUDE</T>
          <T style={{ fontSize: 10, color: c.dim, lineHeight: 17 }}>
            Sample prices in NGN. No real purchases or delivery. Energy drinks are not recommended
            for children.
          </T>
        </View>
      </View>
    </Screen>
  );
}
