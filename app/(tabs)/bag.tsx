import React from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../src/state/CartProvider';
import { itemCount, lineKey, subtotal } from '../../src/state/cart';
import { Button, Empty, Header, Loading, Screen, T, s } from '../../src/components/ui';
import { CartItem } from '../../src/components/CartItem';
import { c } from '../../src/theme';
import { money } from '../../src/utils/money';
export default function BagScreen() {
  const { lines, ready, storageError } = useCart();
  if (!ready) return <Loading label="Opening your bag…" />;
  const total = subtotal(lines);
  return (
    <Screen>
      <Header
        title="YOUR BAG"
        subtitle={`${itemCount(lines)} ${itemCount(lines) === 1 ? 'item' : 'items'} · Good energy, great choices.`}
      />
      {!lines.length ? (
        <Empty
          title="RUNNING ON EMPTY?"
          description="Your next favourite is waiting. Add a little Monster to your bag."
          action="Explore the shop"
          onPress={() => router.navigate('/')}
        />
      ) : (
        <View style={{ paddingHorizontal: 22, gap: 22 }}>
          {storageError && (
            <T accessibilityRole="alert" style={{ color: c.danger }}>
              Your bag works for this session, but could not be saved on this device.
            </T>
          )}
          <View>
            {lines.map((line) => (
              <CartItem key={lineKey(line)} line={line} />
            ))}
          </View>
          <View style={s.panel}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <T style={{ color: c.muted }}>Subtotal</T>
              <T>{money(total)}</T>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
              <T style={{ color: c.muted }}>Demo delivery</T>
              <T style={{ color: c.green }}>Free</T>
            </View>
            <View style={s.divider} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <T kind="bold" style={{ fontSize: 17 }}>
                Total
              </T>
              <T kind="bold" style={{ fontSize: 23, lineHeight: 28 }}>
                {money(total)}
              </T>
            </View>
          </View>
          <Button
            title="Continue to checkout"
            icon="arrow-forward"
            onPress={() => router.push('/checkout')}
          />
          <View
            style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 7 }}
          >
            <Ionicons name="shield-checkmark-outline" color={c.muted} size={15} />
            <T style={{ color: c.muted, fontSize: 10 }}>Demo checkout. No payment. No delivery.</T>
          </View>
        </View>
      )}
    </Screen>
  );
}
