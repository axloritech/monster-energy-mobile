import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Category, products } from '../../src/data/products';
import { c } from '../../src/theme';
import { Eyebrow, Header, Screen, SectionTitle, T } from '../../src/components/ui';
import { ProductImage } from '../../src/components/ProductImage';
import { ProductCard } from '../../src/components/ProductCard';
const collections: {
  category: Exclude<Category, 'All'>;
  title: string;
  description: string;
  accent: string;
  productId: string;
}[] = [
  {
    category: 'Original',
    title: 'THE ORIGINALS',
    description: 'The icon. The attitude. The energy.',
    accent: c.green,
    productId: 'original',
  },
  {
    category: 'Ultra',
    title: 'ZERO COMPROMISE',
    description: 'All the flavour. Zero sugar.',
    accent: '#F4A4C6',
    productId: 'ultra-rosa',
  },
  {
    category: 'Juiced',
    title: 'GO A LITTLE LOCO',
    description: 'A whole world of tropical flavour.',
    accent: '#FFC45C',
    productId: 'mango-loco',
  },
];
export default function CategoriesScreen() {
  const [selected, setSelected] = useState<Category>('All');
  return (
    <Screen>
      <Header title="THE COLLECTIONS" subtitle="Different flavours. Same untamed spirit." />
      <View style={{ paddingHorizontal: 22, gap: 18 }}>
        {collections.map((collection) => (
          <Pressable
            key={collection.category}
            accessibilityRole="button"
            accessibilityLabel={`Browse ${collection.category}`}
            accessibilityState={{ selected: selected === collection.category }}
            onPress={() =>
              setSelected(selected === collection.category ? 'All' : collection.category)
            }
            style={{
              borderRadius: 20,
              borderWidth: 1,
              borderColor: selected === collection.category ? collection.accent : c.line,
              backgroundColor: c.panel,
              flexDirection: 'row',
              overflow: 'hidden',
              minHeight: 154,
            }}
          >
            <View style={{ flex: 1, padding: 18, gap: 5, justifyContent: 'center' }}>
              <Eyebrow color={collection.accent}>{collection.category.toUpperCase()}</Eyebrow>
              <T kind="display" style={{ fontSize: 28, lineHeight: 30 }}>
                {collection.title}
              </T>
              <T style={{ color: c.muted, fontSize: 10, lineHeight: 17 }}>
                {collection.description}
              </T>
              <Ionicons
                name={selected === collection.category ? 'checkmark-circle' : 'arrow-forward'}
                size={22}
                color={collection.accent}
                style={{ marginTop: 7 }}
              />
            </View>
            <ProductImage
              source={products.find((p) => p.id === collection.productId)!.image}
              label={collection.category}
              style={{ width: '31%', backgroundColor: c.panel }}
            />
          </Pressable>
        ))}
        <View style={{ marginTop: 12 }}>
          <SectionTitle
            title={selected === 'All' ? 'ALL FLAVOURS' : `${selected.toUpperCase()} FLAVOURS`}
            meta={selected === 'All' ? '04 / 04' : undefined}
          />
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              rowGap: 16,
            }}
          >
            {products
              .filter((p) => selected === 'All' || p.category === selected)
              .map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
          </View>
        </View>
      </View>
    </Screen>
  );
}
